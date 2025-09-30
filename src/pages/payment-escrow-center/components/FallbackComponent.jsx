import React from 'react';
import Icon from '../../../components/AppIcon';

const FallbackComponent = ({ title, description, iconName = 'Settings' }) => {
  return (
    <div className="text-center py-12">
      <div className="mb-6">
        <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
          <Icon name={iconName} size={32} color="var(--color-muted-foreground)" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      <p className="text-sm text-muted-foreground">
        This feature is being developed and will be available soon.
      </p>
    </div>
  );
};

export default FallbackComponent;