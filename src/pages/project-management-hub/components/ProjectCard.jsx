import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onViewDetails, onManageProject }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'on hold':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">{project?.title}</h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{project?.description}</p>
          
          <div className="flex items-center space-x-4 mb-3">
            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(project?.status)}`}>
              {project?.status}
            </span>
            <div className="flex items-center space-x-1">
              <Icon name="Flag" size={14} className={getPriorityColor(project?.priority)} />
              <span className={`text-xs font-medium ${getPriorityColor(project?.priority)}`}>
                {project?.priority} Priority
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          {project?.teamMembers?.slice(0, 3)?.map((member, index) => (
            <div key={index} className="relative">
              <Image
                src={member?.avatar}
                alt={member?.name}
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            </div>
          ))}
          {project?.teamMembers?.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-muted border-2 border-white flex items-center justify-center">
              <span className="text-xs font-medium text-muted-foreground">
                +{project?.teamMembers?.length - 3}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Calendar" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Due Date</span>
          </div>
          <p className="text-sm font-medium text-foreground">{project?.dueDate}</p>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="DollarSign" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Budget</span>
          </div>
          <p className="text-sm font-medium text-foreground">${project?.budget?.toLocaleString()}</p>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Progress</span>
          <span className="text-xs font-medium text-foreground">{project?.progress}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-smooth"
            style={{ width: `${project?.progress}%` }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="CheckSquare" size={14} />
            <span>{project?.completedTasks}/{project?.totalTasks} tasks</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="MessageSquare" size={14} />
            <span>{project?.messages} messages</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={() => onViewDetails(project?.id)}>
            <Icon name="Eye" size={16} />
          </Button>
          <Button variant="outline" size="sm" onClick={() => onManageProject(project?.id)}>
            Manage
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;