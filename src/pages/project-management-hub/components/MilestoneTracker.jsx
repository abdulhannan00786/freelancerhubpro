import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MilestoneTracker = ({ projectId }) => {
  const milestones = [
    {
      id: 1,
      title: 'Project Kickoff & Requirements Gathering',
      description: 'Initial client meeting, requirement documentation, and project scope definition',
      dueDate: '2025-09-15',
      completedDate: '2025-09-14',
      status: 'completed',
      progress: 100,
      tasks: [
        { id: 1, title: 'Client meeting', completed: true },
        { id: 2, title: 'Requirements documentation', completed: true },
        { id: 3, title: 'Project scope definition', completed: true }
      ],
      deliverables: ['Requirements Document', 'Project Timeline', 'Resource Allocation Plan']
    },
    {
      id: 2,
      title: 'Design & Wireframing Phase',
      description: 'Create wireframes, design mockups, and establish visual identity',
      dueDate: '2025-09-30',
      completedDate: null,
      status: 'active',
      progress: 75,
      tasks: [
        { id: 4, title: 'Wireframe creation', completed: true },
        { id: 5, title: 'Design mockups', completed: true },
        { id: 6, title: 'Visual identity guide', completed: false }
      ],
      deliverables: ['Wireframes', 'Design Mockups', 'Style Guide']
    },
    {
      id: 3,
      title: 'Development Phase 1',
      description: 'Frontend development, API integration, and core functionality implementation',
      dueDate: '2025-10-15',
      completedDate: null,
      status: 'pending',
      progress: 25,
      tasks: [
        { id: 7, title: 'Frontend setup', completed: true },
        { id: 8, title: 'API integration', completed: false },
        { id: 9, title: 'Core functionality', completed: false }
      ],
      deliverables: ['Frontend Application', 'API Documentation', 'Core Features']
    },
    {
      id: 4,
      title: 'Testing & Quality Assurance',
      description: 'Comprehensive testing, bug fixes, and performance optimization',
      dueDate: '2025-10-25',
      completedDate: null,
      status: 'upcoming',
      progress: 0,
      tasks: [
        { id: 10, title: 'Unit testing', completed: false },
        { id: 11, title: 'Integration testing', completed: false },
        { id: 12, title: 'Performance testing', completed: false }
      ],
      deliverables: ['Test Reports', 'Bug Fix Documentation', 'Performance Metrics']
    },
    {
      id: 5,
      title: 'Deployment & Launch',
      description: 'Production deployment, final testing, and project handover',
      dueDate: '2025-11-05',
      completedDate: null,
      status: 'upcoming',
      progress: 0,
      tasks: [
        { id: 13, title: 'Production deployment', completed: false },
        { id: 14, title: 'Final testing', completed: false },
        { id: 15, title: 'Project handover', completed: false }
      ],
      deliverables: ['Live Application', 'Deployment Guide', 'Handover Documentation']
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'active':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'upcoming':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'active':
        return 'Clock';
      case 'pending':
        return 'AlertCircle';
      case 'upcoming':
        return 'Circle';
      default:
        return 'Circle';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const isOverdue = (dueDate, status) => {
    if (status === 'completed') return false;
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Project Milestones</h3>
        <Button variant="outline" size="sm">
          <Icon name="Plus" size={16} />
          Add Milestone
        </Button>
      </div>
      <div className="space-y-6">
        {milestones?.map((milestone, index) => (
          <div key={milestone?.id} className="relative">
            {/* Timeline Line */}
            {index < milestones?.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-full bg-border" />
            )}
            
            <div className="flex space-x-4">
              {/* Status Icon */}
              <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                milestone?.status === 'completed' ? 'bg-green-100' :
                milestone?.status === 'active' ? 'bg-blue-100' :
                milestone?.status === 'pending'? 'bg-yellow-100' : 'bg-gray-100'
              }`}>
                <Icon 
                  name={getStatusIcon(milestone?.status)} 
                  size={20} 
                  className={
                    milestone?.status === 'completed' ? 'text-green-600' :
                    milestone?.status === 'active' ? 'text-blue-600' :
                    milestone?.status === 'pending'? 'text-yellow-600' : 'text-gray-600'
                  }
                />
              </div>

              {/* Milestone Content */}
              <div className="flex-1 pb-8">
                <div className="bg-muted rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-1">{milestone?.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{milestone?.description}</p>
                      
                      <div className="flex items-center space-x-4 mb-3">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(milestone?.status)}`}>
                          {milestone?.status?.charAt(0)?.toUpperCase() + milestone?.status?.slice(1)}
                        </span>
                        
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Icon name="Calendar" size={12} />
                          <span>Due: {formatDate(milestone?.dueDate)}</span>
                          {isOverdue(milestone?.dueDate, milestone?.status) && (
                            <span className="text-red-600 font-medium">(Overdue)</span>
                          )}
                        </div>
                        
                        {milestone?.completedDate && (
                          <div className="flex items-center space-x-1 text-xs text-green-600">
                            <Icon name="CheckCircle" size={12} />
                            <span>Completed: {formatDate(milestone?.completedDate)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm">
                      <Icon name="MoreHorizontal" size={16} />
                    </Button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">Progress</span>
                      <span className="text-xs font-medium text-foreground">{milestone?.progress}%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-smooth"
                        style={{ width: `${milestone?.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Tasks */}
                  <div className="mb-4">
                    <h5 className="text-sm font-medium text-foreground mb-2">Tasks</h5>
                    <div className="space-y-2">
                      {milestone?.tasks?.map((task) => (
                        <div key={task?.id} className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                            task?.completed 
                              ? 'bg-primary border-primary' :'border-muted-foreground'
                          }`}>
                            {task?.completed && (
                              <Icon name="Check" size={10} className="text-white" />
                            )}
                          </div>
                          <span className={`text-sm ${
                            task?.completed 
                              ? 'text-muted-foreground line-through' 
                              : 'text-foreground'
                          }`}>
                            {task?.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h5 className="text-sm font-medium text-foreground mb-2">Deliverables</h5>
                    <div className="flex flex-wrap gap-2">
                      {milestone?.deliverables?.map((deliverable, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 text-xs bg-background border border-border rounded-md text-muted-foreground"
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">1</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">1</div>
            <div className="text-xs text-muted-foreground">Active</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">1</div>
            <div className="text-xs text-muted-foreground">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">2</div>
            <div className="text-xs text-muted-foreground">Upcoming</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilestoneTracker;