import React, { useState } from 'react';
import TopBar from './components/layout/TopBar'; // Fixed by adding 'export default'
import DateStrip from './components/ui/DateStrip';
import Progress from './components/ui/Progress';
import StatsGrid from './components/ui/StatsGrid';
import TaskList from './components/tasks/TaskList'; // Fixed by creating the file
import BottomNav from './components/layout/BottomNav';
import { useTasks } from './hooks/useTasks';

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toDateString());
  const [activeCat, setActiveCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Only destructure what you actually use to avoid ESLint warnings
  const { filteredTasks, isLoading, stats } = useTasks(selectedDate, activeCat, searchQuery);

  return (
    <div className="app-container">
      <TopBar onSearch={setSearchQuery} />
      
      <main className="content">
        <DateStrip selectedDate={selectedDate} onDateChange={setSelectedDate} />
        
        {/* Use the stats from the hook directly */}
        <Progress total={stats.total} done={stats.done} />
        
        <StatsGrid tasks={filteredTasks} />
        
        <TaskList tasks={filteredTasks} isLoading={isLoading} />
      </main>

      <BottomNav activeCat={activeCat} onCatChange={setActiveCat} />
    </div>
  );
};

export default App;