import React from 'react';
import Icon from '../../../components/AppIcon';

const ProfileStats = ({ stats }) => {
  const {
    totalFreelancers,
    activeProjects,
    averageRating,
    successRate,
    totalEarnings,
    newThisWeek
  } = stats;

  const statItems = [
    {
      label: 'Total Freelancers',
      value: totalFreelancers?.toLocaleString(),
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: `+${newThisWeek} this week`,
      changeType: 'positive'
    },
    {
      label: 'Active Projects',
      value: activeProjects?.toLocaleString(),
      icon: 'Briefcase',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      change: '+12% from last month',
      changeType: 'positive'
    },
    {
      label: 'Average Rating',
      value: averageRating?.toFixed(1),
      icon: 'Star',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      change: 'Across all freelancers',
      changeType: 'neutral'
    },
    {
      label: 'Success Rate',
      value: `${successRate}%`,
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: 'Project completion rate',
      changeType: 'neutral'
    },
    {
      label: 'Total Earnings',
      value: `$${(totalEarnings / 1000000)?.toFixed(1)}M`,
      icon: 'DollarSign',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      change: '+8% from last quarter',
      changeType: 'positive'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground mb-2">Platform Statistics</h2>
        <p className="text-muted-foreground text-sm">
          Real-time insights into our freelancer community
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {statItems?.map((item, index) => (
          <div
            key={index}
            className="relative group hover:scale-105 transition-smooth"
          >
            <div className="bg-gradient-to-br from-background to-muted/30 border border-border rounded-lg p-4 h-full">
              {/* Icon */}
              <div className={`w-12 h-12 ${item?.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                <Icon name={item?.icon} size={24} className={item?.color} />
              </div>

              {/* Value */}
              <div className="mb-2">
                <div className="text-2xl font-bold text-foreground mb-1">
                  {item?.value}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  {item?.label}
                </div>
              </div>

              {/* Change Indicator */}
              <div className="flex items-center space-x-1">
                {item?.changeType === 'positive' && (
                  <Icon name="TrendingUp" size={12} className="text-success" />
                )}
                {item?.changeType === 'negative' && (
                  <Icon name="TrendingDown" size={12} className="text-error" />
                )}
                {item?.changeType === 'neutral' && (
                  <Icon name="Minus" size={12} className="text-muted-foreground" />
                )}
                <span className={`text-xs ${
                  item?.changeType === 'positive' ?'text-success' 
                    : item?.changeType === 'negative' ?'text-error' :'text-muted-foreground'
                }`}>
                  {item?.change}
                </span>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none" />
            </div>
          </div>
        ))}
      </div>
      {/* Additional Insights */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <Icon name="Award" size={20} className="text-primary" />
            </div>
            <div>
              <div className="text-lg font-semibold text-foreground">2,847</div>
              <div className="text-sm text-muted-foreground">Verified Professionals</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-success/5 to-success/10 border border-success/20 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} className="text-success" />
            </div>
            <div>
              <div className="text-lg font-semibold text-foreground">2.4 hrs</div>
              <div className="text-sm text-muted-foreground">Avg Response Time</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
              <Icon name="Globe" size={20} className="text-secondary" />
            </div>
            <div>
              <div className="text-lg font-semibold text-foreground">127</div>
              <div className="text-sm text-muted-foreground">Countries Represented</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileStats;