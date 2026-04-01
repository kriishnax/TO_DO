import React from 'react';

interface Props {
  total: number;
  done: number;
}

const Progress: React.FC<Props> = ({ total, done }) => {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const circ = 188; //
  const offset = circ - (circ * pct) / 100;

  return (
    <div className="progress-wrap">
      <svg className="ring-svg" viewBox="0 0 70 70">
        <circle className="ring-bg" cx="35" cy="35" r="30" />
        <circle 
          className="ring-fg" 
          cx="35" cy="35" r="30" 
          style={{ strokeDashoffset: offset }} 
        />
        <text className="ring-pct" x="35" y="35">{pct}%</text>
      </svg>
      <div className="progress-info">
        <h4>{pct === 100 ? 'All done! 🎉' : pct >= 50 ? 'Halfway there! 💪' : 'Keep going! 🚀'}</h4>
        <p>{total > 0 ? `${done} of ${total} tasks completed today.` : 'No tasks yet today.'}</p>
      </div>
    </div>
  );
};

export default Progress;