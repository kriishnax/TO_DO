import React, { useState } from 'react';
import { X } from 'lucide-react';
// FIX: Use 'import type' for type-only imports to satisfy verbatimModuleSyntax
import type { Task, Priority } from '../../types';
import { CATEGORIES } from '../../utils/constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  selectedDate: string;
}

const TaskModal: React.FC<Props> = ({ isOpen, onClose, onSave, selectedDate }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('personal');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title.trim()) return;
    
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      priority,
      category,
      date: selectedDate,
      done: false,
      // FIX: Changed "2-bit" typo to "2-digit"
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onSave(newTask);
    setTitle('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card slide-up">
        <div className="modal-header">
          <h2>New Task</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <input 
          className="modal-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <div className="modal-section">
          <label>Category</label>
          <div className="chip-group">
            {/* FIX: Used CATEGORIES to resolve the 'unused-vars' error */}
            {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
              <button 
                key={cat.id} 
                className={`chip ${category === cat.id ? 'active' : ''}`}
                onClick={() => setCategory(cat.id)} // FIX: Used setCategory
                style={{ borderColor: category === cat.id ? cat.color : 'transparent' }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <label>Priority</label>
          <div className="chip-group">
            {(['low', 'medium', 'high'] as Priority[]).map(p => (
              <button 
                key={p} 
                className={`chip ${priority === p ? 'active' : ''} priority-${p}`}
                onClick={() => setPriority(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <button className="save-btn" onClick={handleSubmit}>Create Task</button>
      </div>
    </div>
  );
};

export default TaskModal;