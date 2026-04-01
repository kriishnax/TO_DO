import { useState, useEffect, useMemo } from 'react';
import type { Task } from '../types'; // Changed to import type
import { storageService } from '../services/storageService';
/**
 * Custom hook to manage TaskFlow business logic.
 * Handles Async Storage, Filtering, and Task CRUD operations.
 */
export const useTasks = (selectedDate: string, activeCat: string, searchQuery: string) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 1. Initial Load: Fetch data from Async Storage (localforage)
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const savedTasks = await storageService.getTasks();
        setTasks(savedTasks);
      } catch (error) {
        console.error("Failed to load tasks from async storage:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  // 2. Persistence: Save to Async Storage whenever the tasks state changes
  useEffect(() => {
    if (!isLoading) {
      storageService.saveTasks(tasks).catch(err => 
        console.error("Failed to sync to storage:", err)
      );
    }
  }, [tasks, isLoading]);

  /**
   * 3. Filtered & Sorted Tasks
   * Derived from the original getFiltered() logic.
   * Sorting: Unfinished tasks first, then sorted by time.
   */
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        const matchDate = t.date === selectedDate;
        const matchCat = activeCat === 'all' || t.category === activeCat;
        const matchSearch =
          !searchQuery ||
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (t.note || '').toLowerCase().includes(searchQuery.toLowerCase());

        return matchDate && matchCat && matchSearch;
      })
      .sort((a, b) => {
        // Move completed tasks to the bottom
        if (a.done !== b.done) return a.done ? 1 : -1;
        // Otherwise sort by time string
        return (a.time || '').localeCompare(b.time || '');
      });
  }, [tasks, selectedDate, activeCat, searchQuery]);

  // 4. Action Handlers
  const addTask = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  /**
   * 5. Stats Calculation
   * Used for the Progress Ring and Stats Grid
   */
  const stats = useMemo(() => {
    const dailyTasks = tasks.filter(t => t.date === selectedDate);
    return {
      total: dailyTasks.length,
      done: dailyTasks.filter(t => t.done).length,
      pending: dailyTasks.filter(t => !t.done).length
    };
  }, [tasks, selectedDate]);

  return {
    tasks,
    filteredTasks,
    isLoading,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    stats
  };
};