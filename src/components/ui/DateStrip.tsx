import React, { useEffect, useRef } from 'react';

interface Props {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const DateStrip: React.FC<Props> = ({ selectedDate, onDateChange }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const dates = Array.from({ length: 21 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 7 + i);
    return d;
  });

  // Auto-scroll to today on mount
  useEffect(() => {
    const active = scrollRef.current?.querySelector('.active');
    active?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, []);

  return (
    <div className="date-strip" ref={scrollRef}>
      {dates.map((d) => {
        const dStr = d.toDateString();
        const isToday = dStr === new Date().toDateString();
        const isActive = dStr === selectedDate;

        return (
          <div
            key={dStr}
            className={`date-item ${isActive ? 'active' : ''} ${isToday ? 'is-today' : ''}`}
            onClick={() => onDateChange(dStr)}
          >
            <span className="day-name">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
            <span className="day-num">{d.getDate()}</span>
          </div>
        );
      })}
    </div>
  );
};

export default DateStrip;