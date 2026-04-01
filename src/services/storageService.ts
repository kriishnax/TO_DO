import localforage from 'localforage';
import type { Task } from '../types'; // Changed to import type

const STORAGE_KEY = 'tf2_tasks';

export const storageService = {
  // Asynchronously save the task array
  async saveTasks(tasks: Task[]): Promise<void> {
    await localforage.setItem(STORAGE_KEY, tasks);
  },

  // Asynchronously retrieve the task array
  async getTasks(): Promise<Task[]> {
    const tasks = await localforage.getItem<Task[]>(STORAGE_KEY);
    return tasks || [];
  }
};