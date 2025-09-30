import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onApply, onSaveProject, onViewProject }) => {
  const getProjectTypeColor = (type) => {
    switch (type) {
      case 'fixed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'hourly':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'contract':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const posted = new Date(date);
    const diffInHours = Math.floor((now - posted) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just posted';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground hover:text-primary cursor-pointer mb-2" onClick={() => onViewProject(project?.id)}>
            {project?.title}
          </h3>
          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
            <span>{formatTimeAgo(project?.postedDate)}</span>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={14} />
              <span>{project?.location}</span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onSaveProject(project?.id)}
          className="text-muted-foreground hover:text-foreground"
        >
          <Icon name={project?.isSaved ? "Bookmark" : "Bookmark"} size={16} className={project?.isSaved ? "fill-current text-primary" : ""} />
        </Button>
      </div>
      {/* Project Type and Urgency */}
      <div className="flex items-center space-x-2 mb-3">
        <span className={`px-2 py-1 text-xs rounded-full border ${getProjectTypeColor(project?.type)}`}>
          {project?.type === 'fixed' ? 'Fixed Price' : 
           project?.type === 'hourly' ? 'Hourly Rate' : 'Long-term Contract'}
        </span>
        <span className={`px-2 py-1 text-xs rounded-full border ${getUrgencyColor(project?.urgency)}`}>
          {project?.urgency === 'urgent' ? 'Urgent' : 
           project?.urgency === 'medium' ? 'Medium Priority' : 'Low Priority'}
        </span>
      </div>
      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
        {project?.description}
      </p>
      {/* Skills Required */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {project?.skillsRequired?.slice(0, 5)?.map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
            >
              {skill}
            </span>
          ))}
          {project?.skillsRequired?.length > 5 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
              +{project?.skillsRequired?.length - 5} more
            </span>
          )}
        </div>
      </div>
      {/* Project Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4 py-3 border-t border-b border-border">
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">
            {project?.type === 'fixed' ? `$${project?.budget}` : `$${project?.hourlyRate}/hr`}
          </div>
          <div className="text-xs text-muted-foreground">
            {project?.type === 'fixed' ? 'Fixed Budget' : 'Hourly Rate'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{project?.proposalsCount}</div>
          <div className="text-xs text-muted-foreground">proposals</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{project?.duration}</div>
          <div className="text-xs text-muted-foreground">duration</div>
        </div>
      </div>
      {/* Client Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-amber-400 fill-current" />
            <span className="text-sm font-medium text-foreground">{project?.clientRating}</span>
          </div>
          <span className="text-sm text-muted-foreground">•</span>
          <span className="text-sm text-muted-foreground">{project?.clientJobsPosted} jobs posted</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="DollarSign" size={14} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">${project?.clientTotalSpent}k+ spent</span>
        </div>
      </div>
      {/* Verification Badges */}
      {project?.clientVerifications && project?.clientVerifications?.length > 0 && (
        <div className="flex items-center space-x-2 mb-4">
          {project?.clientVerifications?.map((verification, index) => (
            <div key={index} className="flex items-center space-x-1">
              <Icon name="Shield" size={12} className="text-green-600" />
              <span className="text-xs text-green-600">{verification}</span>
            </div>
          ))}
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button
          variant="default"
          size="sm"
          onClick={() => onApply(project?.id)}
          className="flex-1"
        >
          <Icon name="Send" size={14} className="mr-2" />
          Apply Now
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewProject(project?.id)}
          className="flex-1"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default ProjectCard;