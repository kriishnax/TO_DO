import React from 'react';
import { CheckCircle, Clock, Calendar, Star } from 'lucide-react';
import type { Task } from '../../types'; // Changed to import type

interface Props {
  tasks: Task[];
}

const StatsGrid: React.FC<Props> = ({ tasks }) => {
  const completed = tasks.filter(t => t.done).length;
  const pending = tasks.filter(t => !t.done).length;
  const highPriority = tasks.filter(t => t.priority === 'high' && !t.done).length;

  const stats = [
    { label: 'Completed', value: completed, icon: <CheckCircle size={20} color="#2dca8c" />, bg: 'rgba(45, 202, 140, 0.1)' },
    { label: 'Pending', value: pending, icon: <Clock size={20} color="#4a7cff" />, bg: 'rgba(74, 124, 255, 0.1)' },
    { label: 'High Priority', value: highPriority, icon: <Star size={20} color="#ff4d8d" />, bg: 'rgba(255, 77, 141, 0.1)' },
    { label: 'Total Today', value: tasks.length, icon: <Calendar size={20} color="#9b6fff" />, bg: 'rgba(155, 111, 255, 0.1)' },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, i) => (
        <div key={i} className="stat-card glass-card" style={{ '--stat-bg': stat.bg } as React.CSSProperties}>
          <div className="stat-icon-wrap" style={{ backgroundColor: stat.bg }}>
            {stat.icon}
          </div>
          <div className="stat-info">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;