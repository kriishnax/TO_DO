import React from 'react';
import { Check, Clock, MoreVertical } from 'lucide-react';
import type { Task } from '../../types'; // Changed to import type

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<Props> = ({ task, onToggle, onDelete }) => {
  // Priority colors from your original CSS tokens
  const priorityColor = task.priority === 'high' ? '#ff4d8d' : task.priority === 'medium' ? '#ffc94a' : '#2dca8c';

  return (
    <div className={`task-item glass-card ${task.done ? 'done' : ''}`} 
         style={{ borderLeft: `4px solid ${priorityColor}` }}>
      <div 
        className={`checkbox ${task.done ? 'checked' : ''}`} 
        onClick={() => onToggle(task.id)}
      >
        {task.done && <Check size={14} color="white" strokeWidth={3} />}
      </div>

      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.note && <p className="task-note">{task.note}</p>}
        {task.time && (
          <div className="task-time">
            <Clock size={12} />
            <span>{task.time}</span>
          </div>
        )}
      </div>

      <button className="action-btn" onClick={() => onDelete(task.id)}>
        <MoreVertical size={18} />
      </button>
    </div>
  );
};

export default TaskItem;