import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DisputeResolution = () => {
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [newDisputeType, setNewDisputeType] = useState('');

  const disputeTypes = [
    { value: 'payment', label: 'Payment Issue' },
    { value: 'quality', label: 'Work Quality' },
    { value: 'communication', label: 'Communication Problem' },
    { value: 'deadline', label: 'Missed Deadline' },
    { value: 'scope', label: 'Scope Disagreement' },
    { value: 'other', label: 'Other' }
  ];

  const activeDisputes = [
    {
      id: 'DSP-2024-001',
      title: 'Payment delay for web development project',
      type: 'Payment Issue',
      status: 'under_review',
      priority: 'high',
      createdAt: '2024-09-25',
      lastUpdate: '2024-09-27',
      description: 'Client has not released payment despite project completion and approval. All deliverables were submitted on time and meet the agreed specifications.',
      parties: {
        complainant: 'Sarah Johnson (Freelancer)',
        respondent: 'TechCorp Solutions (Client)'
      },
      mediator: 'Michael Rodriguez',
      timeline: [
        {
          date: '2024-09-25',
          action: 'Dispute filed',
          description: 'Initial complaint submitted with supporting documentation',
          status: 'completed'
        },
        {
          date: '2024-09-26',
          action: 'Case assigned',
          description: 'Mediator Michael Rodriguez assigned to the case',
          status: 'completed'
        },
        {
          date: '2024-09-27',
          action: 'Evidence review',
          description: 'All submitted evidence under review by mediation team',
          status: 'in_progress'
        },
        {
          date: '2024-09-28',
          action: 'Client response due',
          description: 'Waiting for client response to allegations',
          status: 'pending'
        }
      ]
    },
    {
      id: 'DSP-2024-002',
      title: 'Quality concerns with logo design',
      type: 'Work Quality',
      status: 'mediation',
      priority: 'medium',
      createdAt: '2024-09-20',
      lastUpdate: '2024-09-28',
      description: 'Client claims delivered logo design does not meet the brief requirements and requests revision beyond agreed scope.',
      parties: {
        complainant: 'Creative Studios Inc (Client)',
        respondent: 'Alex Chen (Freelancer)'
      },
      mediator: 'Lisa Thompson',
      timeline: [
        {
          date: '2024-09-20',
          action: 'Dispute filed',
          description: 'Client filed complaint regarding work quality',
          status: 'completed'
        },
        {
          date: '2024-09-22',
          action: 'Freelancer response',
          description: 'Freelancer provided counter-evidence and explanation',
          status: 'completed'
        },
        {
          date: '2024-09-25',
          action: 'Mediation scheduled',
          description: 'Virtual mediation session scheduled for both parties',
          status: 'completed'
        },
        {
          date: '2024-09-28',
          action: 'Mediation in progress',
          description: 'Active mediation session with both parties',
          status: 'in_progress'
        }
      ]
    }
  ];

  const resolvedDisputes = [
    {
      id: 'DSP-2024-003',
      title: 'Scope disagreement for mobile app development',
      type: 'Scope Disagreement',
      status: 'resolved',
      resolution: 'Mutual agreement reached',
      resolvedAt: '2024-09-15',
      outcome: 'Additional payment of $500 agreed for extra features. Project scope clarified for future work.'
    },
    {
      id: 'DSP-2024-004',
      title: 'Communication issues during project',
      type: 'Communication Problem',
      status: 'resolved',
      resolution: 'Mediation successful',
      resolvedAt: '2024-09-10',
      outcome: 'Both parties agreed to improved communication protocols. Project completed successfully.'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'under_review':
        return 'text-warning';
      case 'mediation':
        return 'text-primary';
      case 'resolved':
        return 'text-success';
      case 'escalated':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'under_review':
        return 'bg-warning/10';
      case 'mediation':
        return 'bg-primary/10';
      case 'resolved':
        return 'bg-success/10';
      case 'escalated':
        return 'bg-error/10';
      default:
        return 'bg-muted';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatStatus = (status) => {
    return status?.replace('_', ' ')?.replace(/\b\w/g, l => l?.toUpperCase());
  };

  return (
    <div className="space-y-6">
      {/* Header with New Dispute Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dispute Resolution</h2>
          <p className="text-muted-foreground">Manage and track dispute cases</p>
        </div>
        <Button variant="default" iconName="Plus" iconPosition="left">
          File New Dispute
        </Button>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Icon name="AlertCircle" size={24} className="text-warning" />
            <div>
              <p className="text-2xl font-bold text-foreground">2</p>
              <p className="text-sm text-muted-foreground">Active Disputes</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={24} className="text-success" />
            <div>
              <p className="text-2xl font-bold text-foreground">15</p>
              <p className="text-sm text-muted-foreground">Resolved Cases</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={24} className="text-primary" />
            <div>
              <p className="text-2xl font-bold text-foreground">3.2</p>
              <p className="text-sm text-muted-foreground">Avg. Days to Resolve</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Icon name="TrendingUp" size={24} className="text-success" />
            <div>
              <p className="text-2xl font-bold text-foreground">94%</p>
              <p className="text-sm text-muted-foreground">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
      {/* Active Disputes */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="AlertTriangle" size={24} className="text-warning" />
          <h3 className="text-xl font-semibold text-foreground">Active Disputes</h3>
        </div>

        <div className="space-y-4">
          {activeDisputes?.map((dispute) => (
            <div key={dispute?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-smooth">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-semibold text-foreground">{dispute?.title}</h4>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBg(dispute?.status)} ${getStatusColor(dispute?.status)}`}>
                      {formatStatus(dispute?.status)}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium bg-muted ${getPriorityColor(dispute?.priority)}`}>
                      {dispute?.priority?.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{dispute?.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>Case ID: {dispute?.id}</span>
                    <span>Created: {dispute?.createdAt}</span>
                    <span>Last Update: {dispute?.lastUpdate}</span>
                    <span>Mediator: {dispute?.mediator}</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setSelectedDispute(dispute)}
                >
                  View Details
                </Button>
              </div>

              {/* Timeline Preview */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center space-x-4">
                  {dispute?.timeline?.slice(-3)?.map((event, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        event?.status === 'completed' ? 'bg-success' :
                        event?.status === 'in_progress' ? 'bg-primary' : 'bg-muted-foreground'
                      }`} />
                      <span className="text-xs text-muted-foreground">{event?.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* File New Dispute Form */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="FileText" size={24} className="text-primary" />
          <h3 className="text-xl font-semibold text-foreground">File New Dispute</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Select
              label="Dispute Type"
              placeholder="Select dispute type"
              options={disputeTypes}
              value={newDisputeType}
              onChange={setNewDisputeType}
              required
            />
            <Input
              label="Project/Contract ID"
              type="text"
              placeholder="Enter project or contract ID"
              required
            />
            <Input
              label="Other Party"
              type="text"
              placeholder="Enter client or freelancer name"
              required
            />
          </div>
          <div className="space-y-4">
            <Input
              label="Subject"
              type="text"
              placeholder="Brief description of the issue"
              required
            />
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Detailed Description *
              </label>
              <textarea
                className="w-full h-24 px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                placeholder="Provide detailed information about the dispute..."
                required
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Info" size={16} />
              <span>All disputes are handled confidentially by our mediation team</span>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">Save Draft</Button>
              <Button variant="default">Submit Dispute</Button>
            </div>
          </div>
        </div>
      </div>
      {/* Resolved Disputes */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="CheckCircle" size={24} className="text-success" />
          <h3 className="text-xl font-semibold text-foreground">Recently Resolved</h3>
        </div>

        <div className="space-y-3">
          {resolvedDisputes?.map((dispute) => (
            <div key={dispute?.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{dispute?.title}</h4>
                <p className="text-sm text-muted-foreground">{dispute?.outcome}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                  <span>Case ID: {dispute?.id}</span>
                  <span>Resolved: {dispute?.resolvedAt}</span>
                  <span>Resolution: {dispute?.resolution}</span>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBg(dispute?.status)} ${getStatusColor(dispute?.status)}`}>
                RESOLVED
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DisputeResolution;