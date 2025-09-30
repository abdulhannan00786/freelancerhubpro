import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileCard = ({ profile, onViewProfile, onContactFreelancer }) => {
  const {
    id,
    name,
    title,
    avatar,
    location,
    rating,
    reviewCount,
    hourlyRate,
    skills,
    availability,
    isVerified,
    responseTime,
    completionRate,
    totalProjects,
    description
  } = profile;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft hover:shadow-elevated transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <Image
                src={avatar}
                alt={`${name}'s profile`}
                className="w-full h-full object-cover"
              />
            </div>
            {isVerified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} color="white" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">{name}</h3>
            <p className="text-muted-foreground text-sm mb-2">{title}</p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={14} />
                <span>{location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={14} className="text-accent fill-current" />
                <span className="font-medium">{rating}</span>
                <span>({reviewCount})</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-foreground">${hourlyRate}/hr</div>
          <div className={`text-xs px-2 py-1 rounded-full ${
            availability === 'Available' ?'bg-success/10 text-success' 
              : availability === 'Busy' ?'bg-warning/10 text-warning' :'bg-error/10 text-error'
          }`}>
            {availability}
          </div>
        </div>
      </div>
      {/* Description */}
      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
        {description}
      </p>
      {/* Skills */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {skills?.slice(0, 4)?.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
          {skills?.length > 4 && (
            <span className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full">
              +{skills?.length - 4} more
            </span>
          )}
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4 py-3 border-t border-border">
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{responseTime}</div>
          <div className="text-xs text-muted-foreground">Response Time</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{completionRate}%</div>
          <div className="text-xs text-muted-foreground">Completion Rate</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{totalProjects}</div>
          <div className="text-xs text-muted-foreground">Projects Done</div>
        </div>
      </div>
      {/* Actions */}
      <div className="flex space-x-3">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={() => onViewProfile(id)}
          iconName="Eye"
          iconPosition="left"
        >
          View Profile
        </Button>
        <Button
          variant="default"
          size="sm"
          fullWidth
          onClick={() => onContactFreelancer(id)}
          iconName="MessageCircle"
          iconPosition="left"
        >
          Contact
        </Button>
      </div>
    </div>
  );
};

export default ProfileCard;