import React from 'react';
import { CATEGORIES } from '../../utils/constants';

interface Props {
  activeCat: string;
  onCatChange: (id: string) => void;
}

const BottomNav: React.FC<Props> = ({ activeCat, onCatChange }) => {
  return (
    <nav className="bottom-nav glass-card">
      <div className="nav-container">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`nav-item ${activeCat === cat.id ? 'active' : ''}`}
            onClick={() => onCatChange(cat.id)}
            style={{ '--active-color': cat.color } as React.CSSProperties}
          >
            <div className="nav-dot" style={{ backgroundColor: cat.color }} />
            <span className="nav-label">{cat.label}</span>
          </button>
        ))}
      </div>
      
      {/* Floating Action Button for adding tasks */}
      <button className="fab-btn">
        <span>+</span>
      </button>
    </nav>
  );
};

export default BottomNav;