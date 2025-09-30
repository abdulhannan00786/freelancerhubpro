import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const TimeTracker = ({ activeProject, onTimeLog }) => {
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedTask, setSelectedTask] = useState('');
  const [description, setDescription] = useState('');

  const taskOptions = [
    { value: 'design', label: 'UI/UX Design' },
    { value: 'development', label: 'Development' },
    { value: 'testing', label: 'Testing & QA' },
    { value: 'meeting', label: 'Client Meeting' },
    { value: 'research', label: 'Research' },
    { value: 'documentation', label: 'Documentation' }
  ];

  const recentEntries = [
    {
      id: 1,
      task: 'UI/UX Design',
      description: 'Designing user dashboard interface',
      duration: '2h 30m',
      date: '2025-09-29',
      project: 'E-commerce Platform'
    },
    {
      id: 2,
      task: 'Development',
      description: 'Implementing payment gateway integration',
      duration: '4h 15m',
      date: '2025-09-28',
      project: 'E-commerce Platform'
    },
    {
      id: 3,
      task: 'Client Meeting',
      description: 'Project requirements discussion',
      duration: '1h 00m',
      date: '2025-09-28',
      project: 'Mobile App Redesign'
    }
  ];

  useEffect(() => {
    let interval;
    if (isTracking) {
      interval = setInterval(() => {
        setCurrentTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours?.toString()?.padStart(2, '0')}:${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    if (isTracking) {
      // Stop tracking and log time
      if (currentTime > 0 && selectedTask) {
        onTimeLog({
          task: selectedTask,
          description,
          duration: currentTime,
          project: activeProject
        });
      }
      setCurrentTime(0);
      setDescription('');
    }
    setIsTracking(!isTracking);
  };

  const handleReset = () => {
    setIsTracking(false);
    setCurrentTime(0);
    setDescription('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Time Tracker</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={20} className="text-primary" />
          <span className="text-sm text-muted-foreground">Track your work time</span>
        </div>
      </div>
      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className="text-4xl font-mono font-bold text-foreground mb-2">
          {formatTime(currentTime)}
        </div>
        <div className="flex items-center justify-center space-x-3">
          <Button
            variant={isTracking ? "destructive" : "default"}
            onClick={handleStartStop}
            disabled={!selectedTask && !isTracking}
          >
            <Icon name={isTracking ? "Pause" : "Play"} size={16} />
            {isTracking ? 'Stop' : 'Start'}
          </Button>
          <Button variant="outline" onClick={handleReset} disabled={currentTime === 0}>
            <Icon name="RotateCcw" size={16} />
            Reset
          </Button>
        </div>
      </div>
      {/* Task Selection */}
      <div className="space-y-4 mb-6">
        <Select
          label="Select Task"
          placeholder="Choose a task to track"
          options={taskOptions}
          value={selectedTask}
          onChange={setSelectedTask}
          disabled={isTracking}
        />
        
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Description (Optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e?.target?.value)}
            placeholder="What are you working on?"
            disabled={isTracking}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            rows={3}
          />
        </div>
      </div>
      {/* Recent Time Entries */}
      <div>
        <h4 className="font-medium text-foreground mb-4">Recent Entries</h4>
        <div className="space-y-3">
          {recentEntries?.map((entry) => (
            <div key={entry?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{entry?.task}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{entry?.project}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">{entry?.description}</p>
                <span className="text-xs text-muted-foreground">{entry?.date}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-foreground">{entry?.duration}</span>
                <Button variant="ghost" size="sm">
                  <Icon name="Edit2" size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Weekly Summary */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-medium text-foreground mb-3">This Week</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">32h 45m</div>
            <div className="text-xs text-muted-foreground">Total Time</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">$1,638</div>
            <div className="text-xs text-muted-foreground">Earnings</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">4</div>
            <div className="text-xs text-muted-foreground">Projects</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeTracker;