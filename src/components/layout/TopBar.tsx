import React from 'react';
import { Search, Bell } from 'lucide-react';

interface Props {
  onSearch: (query: string) => void;
}

const TopBar: React.FC<Props> = ({ onSearch }) => {
  return (
    <div className="top-bar">
      <div className="greeting">
        <h1>TaskFlow</h1>
        <p>Stay productive</p>
      </div>
      <div className="actions">
        <div className="search-wrap">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            onChange={(e) => onSearch(e.target.value)} 
          />
        </div>
        <button className="icon-btn"><Bell size={20} /></button>
      </div>
    </div>
  );
};

// Add this line at the bottom
export default TopBar;