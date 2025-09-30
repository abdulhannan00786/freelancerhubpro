import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FreelancerCard = ({ freelancer, onContact, onSaveProfile, onViewProfile }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={14}
        className={index < Math.floor(rating) ? 'text-amber-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'busy':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'unavailable':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src={freelancer?.avatar}
              alt={freelancer?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            {freelancer?.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-foreground hover:text-primary cursor-pointer" onClick={() => onViewProfile(freelancer?.id)}>
              {freelancer?.name}
            </h3>
            <p className="text-sm text-muted-foreground">{freelancer?.title}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onSaveProfile(freelancer?.id)}
          className="text-muted-foreground hover:text-foreground"
        >
          <Icon name={freelancer?.isSaved ? "Heart" : "Heart"} size={16} className={freelancer?.isSaved ? "fill-current text-red-500" : ""} />
        </Button>
      </div>
      {/* Rating and Reviews */}
      <div className="flex items-center space-x-2 mb-3">
        <div className="flex items-center space-x-1">
          {renderStars(freelancer?.rating)}
        </div>
        <span className="text-sm font-medium text-foreground">{freelancer?.rating}</span>
        <span className="text-sm text-muted-foreground">({freelancer?.reviewCount} reviews)</span>
      </div>
      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
        {freelancer?.description}
      </p>
      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {freelancer?.skills?.slice(0, 4)?.map((skill, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
          >
            {skill}
          </span>
        ))}
        {freelancer?.skills?.length > 4 && (
          <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
            +{freelancer?.skills?.length - 4} more
          </span>
        )}
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4 py-3 border-t border-b border-border">
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">${freelancer?.hourlyRate}</div>
          <div className="text-xs text-muted-foreground">per hour</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{freelancer?.completedJobs}</div>
          <div className="text-xs text-muted-foreground">jobs done</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{freelancer?.successRate}%</div>
          <div className="text-xs text-muted-foreground">success rate</div>
        </div>
      </div>
      {/* Availability and Location */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={14} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{freelancer?.location}</span>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full border ${getAvailabilityColor(freelancer?.availability)}`}>
          {freelancer?.availability === 'available' ? 'Available Now' : 
           freelancer?.availability === 'busy' ? 'Busy' : 'Unavailable'}
        </span>
      </div>
      {/* Verification Badges */}
      {freelancer?.verifications && freelancer?.verifications?.length > 0 && (
        <div className="flex items-center space-x-2 mb-4">
          {freelancer?.verifications?.map((verification, index) => (
            <div key={index} className="flex items-center space-x-1">
              <Icon name="Shield" size={12} className="text-green-600" />
              <span className="text-xs text-green-600">{verification}</span>
            </div>
          ))}
        </div>
      )}
      {/* Portfolio Preview */}
      {freelancer?.portfolioImages && freelancer?.portfolioImages?.length > 0 && (
        <div className="mb-4">
          <div className="flex space-x-2 overflow-x-auto">
            {freelancer?.portfolioImages?.slice(0, 3)?.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <Image
                  src={image}
                  alt={`Portfolio ${index + 1}`}
                  className="w-16 h-16 rounded-md object-cover cursor-pointer hover:opacity-80 transition-smooth"
                  onClick={() => onViewProfile(freelancer?.id)}
                />
              </div>
            ))}
            {freelancer?.portfolioImages?.length > 3 && (
              <div className="flex-shrink-0 w-16 h-16 bg-muted rounded-md flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-smooth"
                   onClick={() => onViewProfile(freelancer?.id)}>
                <span className="text-xs text-muted-foreground">+{freelancer?.portfolioImages?.length - 3}</span>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button
          variant="default"
          size="sm"
          onClick={() => onContact(freelancer?.id)}
          className="flex-1"
        >
          <Icon name="MessageCircle" size={14} className="mr-2" />
          Contact
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewProfile(freelancer?.id)}
          className="flex-1"
        >
          View Profile
        </Button>
      </div>
    </div>
  );
};

export default FreelancerCard;