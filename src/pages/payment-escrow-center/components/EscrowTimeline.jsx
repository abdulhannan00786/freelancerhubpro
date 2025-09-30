import React from 'react';
import Icon from '../../../components/AppIcon';

const EscrowTimeline = ({ milestones, currentStep }) => {
  const getStepStatus = (index) => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'current';
    return 'pending';
  };

  const getStepIcon = (milestone, status) => {
    if (status === 'completed') return 'CheckCircle';
    if (status === 'current') return 'Clock';
    
    switch (milestone?.type) {
      case 'deposit':
        return 'ArrowDown';
      case 'milestone':
        return 'Target';
      case 'review':
        return 'Eye';
      case 'release':
        return 'ArrowUp';
      default:
        return 'Circle';
    }
  };

  const getStepColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'current':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStepBgColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 border-success';
      case 'current':
        return 'bg-primary/10 border-primary';
      default:
        return 'bg-muted border-border';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Escrow Timeline</h3>
        <div className="text-sm text-muted-foreground">
          Step {currentStep + 1} of {milestones?.length}
        </div>
      </div>
      <div className="relative">
        {milestones?.map((milestone, index) => {
          const status = getStepStatus(index);
          const isLast = index === milestones?.length - 1;

          return (
            <div key={milestone?.id} className="relative flex items-start space-x-4 pb-8">
              {/* Timeline Line */}
              {!isLast && (
                <div className="absolute left-6 top-12 w-0.5 h-full bg-border" />
              )}
              {/* Step Icon */}
              <div
                className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 ${getStepBgColor(status)}`}
              >
                <Icon
                  name={getStepIcon(milestone, status)}
                  size={20}
                  className={getStepColor(status)}
                />
              </div>
              {/* Step Content */}
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-medium ${status === 'pending' ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {milestone?.title}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${getStepColor(status)}`}>
                      ${milestone?.amount?.toLocaleString()}
                    </span>
                    {status === 'completed' && milestone?.completedDate && (
                      <span className="text-xs text-muted-foreground">
                        {new Date(milestone.completedDate)?.toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>

                <p className={`text-sm mb-3 ${status === 'pending' ? 'text-muted-foreground' : 'text-foreground/80'}`}>
                  {milestone?.description}
                </p>

                {/* Status Badge */}
                <div className="flex items-center space-x-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      status === 'completed'
                        ? 'bg-success/10 text-success'
                        : status === 'current' ?'bg-primary/10 text-primary' :'bg-muted text-muted-foreground'
                    }`}
                  >
                    {status === 'completed' && 'Completed'}
                    {status === 'current' && 'In Progress'}
                    {status === 'pending' && 'Pending'}
                  </span>

                  {milestone?.dueDate && status !== 'completed' && (
                    <span className="text-xs text-muted-foreground">
                      Due: {new Date(milestone.dueDate)?.toLocaleDateString()}
                    </span>
                  )}
                </div>

                {/* Additional Info */}
                {milestone?.requirements && milestone?.requirements?.length > 0 && (
                  <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                    <h5 className="text-xs font-medium text-foreground mb-2">Requirements:</h5>
                    <ul className="space-y-1">
                      {milestone?.requirements?.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Icon name="ChevronRight" size={12} />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Progress Bar */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Overall Progress</span>
          <span className="text-sm text-muted-foreground">
            {Math.round(((currentStep) / milestones?.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-border rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep) / milestones?.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default EscrowTimeline;