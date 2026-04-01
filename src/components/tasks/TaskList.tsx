import React from 'react';
import type { Task } from '../../types'; // Changed to import type
import TaskItem from './TaskItem';

interface Props {
  tasks: Task[];
  isLoading: boolean;
}

const TaskList: React.FC<Props> = ({ tasks, isLoading }) => {
  if (isLoading) return <div className="loader">Loading tasks...</div>;

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found for this day.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggle={() => {}} // We will wire these up next
          onDelete={() => {}} 
        />
      ))}
    </div>
  );
};

export default TaskList;