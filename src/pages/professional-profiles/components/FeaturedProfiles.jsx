import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedProfiles = ({ profiles, onViewProfile, onContactFreelancer }) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-foreground">Featured Professionals</h2>
          <p className="text-muted-foreground text-sm">Top-rated freelancers recommended for you</p>
        </div>
        <Button variant="outline" size="sm" iconName="ArrowRight">
          View All
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {profiles?.map((profile) => (
          <div
            key={profile?.id}
            className="group relative bg-gradient-to-br from-primary/5 to-secondary/5 border border-border rounded-lg p-6 hover:shadow-elevated transition-smooth cursor-pointer"
            onClick={() => onViewProfile(profile?.id)}
          >
            {/* Featured Badge */}
            <div className="absolute top-4 right-4">
              <div className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
                Featured
              </div>
            </div>

            {/* Profile Header */}
            <div className="text-center mb-4">
              <div className="relative inline-block">
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3">
                  <Image
                    src={profile?.avatar}
                    alt={`${profile?.name}'s profile`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {profile?.isVerified && (
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Check" size={12} color="white" />
                  </div>
                )}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{profile?.name}</h3>
              <p className="text-muted-foreground text-sm mb-2">{profile?.title}</p>
              <div className="flex items-center justify-center space-x-1 text-sm">
                <Icon name="Star" size={14} className="text-accent fill-current" />
                <span className="font-medium">{profile?.rating}</span>
                <span className="text-muted-foreground">({profile?.reviewCount})</span>
              </div>
            </div>

            {/* Skills Preview */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-1 justify-center">
                {profile?.skills?.slice(0, 3)?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {profile?.skills?.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                    +{profile?.skills?.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4 text-center">
              <div>
                <div className="text-sm font-semibold text-foreground">{profile?.totalProjects}</div>
                <div className="text-xs text-muted-foreground">Projects</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">{profile?.completionRate}%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
            </div>

            {/* Rate */}
            <div className="text-center mb-4">
              <div className="text-lg font-bold text-foreground">${profile?.hourlyRate}/hr</div>
              <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                profile?.availability === 'Available' ?'bg-success/10 text-success' 
                  : profile?.availability === 'Busy' ?'bg-warning/10 text-warning' :'bg-error/10 text-error'
              }`}>
                {profile?.availability}
              </div>
            </div>

            {/* Action Button */}
            <div className="opacity-0 group-hover:opacity-100 transition-smooth">
              <Button
                variant="default"
                size="sm"
                fullWidth
                onClick={(e) => {
                  e?.stopPropagation();
                  onContactFreelancer(profile?.id);
                }}
                iconName="MessageCircle"
                iconPosition="left"
              >
                Contact
              </Button>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth rounded-lg pointer-events-none" />
          </div>
        ))}
      </div>
      {/* Call to Action */}
      <div className="mt-8 text-center">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Looking for something specific?
          </h3>
          <p className="text-muted-foreground mb-4">
            Use our advanced search to find the perfect freelancer for your project
          </p>
          <Button variant="default" iconName="Search" iconPosition="left">
            Advanced Search
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProfiles;