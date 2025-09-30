import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DisputeResolution = ({ disputes, onFileDispute, onSubmitEvidence }) => {
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [showFileForm, setShowFileForm] = useState(false);
  const [evidenceForm, setEvidenceForm] = useState({
    type: '',
    description: '',
    files: []
  });

  const disputeReasons = [
    { value: 'work_quality', label: 'Work Quality Issues' },
    { value: 'missed_deadline', label: 'Missed Deadline' },
    { value: 'scope_change', label: 'Scope Changes' },
    { value: 'communication', label: 'Communication Issues' },
    { value: 'payment_delay', label: 'Payment Delay' },
    { value: 'other', label: 'Other' }
  ];

  const evidenceTypes = [
    { value: 'document', label: 'Document' },
    { value: 'screenshot', label: 'Screenshot' },
    { value: 'communication', label: 'Communication Log' },
    { value: 'work_sample', label: 'Work Sample' }
  ];

  const getDisputeStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-warning/10 text-warning';
      case 'under_review':
        return 'bg-primary/10 text-primary';
      case 'resolved':
        return 'bg-success/10 text-success';
      case 'closed':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-error/10 text-error';
      case 'medium':
        return 'bg-warning/10 text-warning';
      case 'low':
        return 'bg-success/10 text-success';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Dispute Resolution</h3>
          <p className="text-sm text-muted-foreground">
            Manage payment disputes and resolution processes
          </p>
        </div>
        <Button
          variant="default"
          iconName="AlertTriangle"
          iconPosition="left"
          onClick={() => setShowFileForm(true)}
        >
          File New Dispute
        </Button>
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Disputes</p>
              <p className="text-lg font-semibold text-foreground">3</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolved</p>
              <p className="text-lg font-semibold text-foreground">12</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="Clock" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Resolution</p>
              <p className="text-lg font-semibold text-foreground">4.2 days</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-muted rounded-lg">
              <Icon name="Percent" size={20} color="var(--color-muted-foreground)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Success Rate</p>
              <p className="text-lg font-semibold text-foreground">94%</p>
            </div>
          </div>
        </div>
      </div>
      {/* Disputes List */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h4 className="font-medium text-foreground">Recent Disputes</h4>
        </div>

        <div className="divide-y divide-border">
          {disputes?.map((dispute) => (
            <div key={dispute?.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h5 className="font-medium text-foreground">{dispute?.title}</h5>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDisputeStatusColor(dispute?.status)}`}>
                      {dispute?.status?.replace('_', ' ')?.charAt(0)?.toUpperCase() + dispute?.status?.replace('_', ' ')?.slice(1)}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(dispute?.priority)}`}>
                      {dispute?.priority?.charAt(0)?.toUpperCase() + dispute?.priority?.slice(1)} Priority
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{dispute?.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>Project: {dispute?.project}</span>
                    <span>Amount: ${dispute?.amount?.toLocaleString()}</span>
                    <span>Filed: {new Date(dispute.createdAt)?.toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="MessageSquare"
                    iconSize={14}
                    onClick={() => setSelectedDispute(dispute?.id)}
                  >
                    View Details
                  </Button>
                </div>
              </div>

              {/* Timeline */}
              <div className="ml-4 border-l-2 border-border pl-4 space-y-3">
                {dispute?.timeline?.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="p-1 bg-muted rounded-full">
                      <Icon name="Circle" size={8} color="var(--color-muted-foreground)" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{event?.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {event?.actor} • {new Date(event.timestamp)?.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Evidence Section */}
              {dispute?.evidence && dispute?.evidence?.length > 0 && (
                <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                  <h6 className="text-sm font-medium text-foreground mb-2">Evidence Submitted</h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {dispute?.evidence?.map((evidence, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Icon name="Paperclip" size={14} />
                        <span>{evidence?.name}</span>
                        <span className="text-xs">({evidence?.type})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              {dispute?.status === 'open' && (
                <div className="mt-4 flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Upload"
                    iconSize={14}
                    onClick={() => onSubmitEvidence(dispute?.id)}
                  >
                    Submit Evidence
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MessageCircle"
                    iconSize={14}
                  >
                    Contact Mediator
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* File New Dispute Modal */}
      {showFileForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg shadow-elevated max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">File New Dispute</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={16}
                  onClick={() => setShowFileForm(false)}
                />
              </div>
            </div>

            <div className="p-6 space-y-4">
              <Select
                label="Dispute Reason"
                options={disputeReasons}
                value={evidenceForm?.type}
                onChange={(value) => setEvidenceForm(prev => ({ ...prev, type: value }))}
                required
              />

              <Input
                label="Project Name"
                type="text"
                placeholder="Enter project name"
                required
              />

              <Input
                label="Disputed Amount"
                type="number"
                placeholder="0.00"
                required
              />

              <Input
                label="Description"
                type="text"
                placeholder="Describe the issue in detail"
                description="Provide a clear explanation of the dispute"
                required
              />

              <div className="flex items-center justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFileForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={() => {
                    onFileDispute(evidenceForm);
                    setShowFileForm(false);
                  }}
                >
                  File Dispute
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisputeResolution;