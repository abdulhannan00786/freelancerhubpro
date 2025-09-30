import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import VerificationWizard from './components/VerificationWizard';
import SecurityDashboard from './components/SecurityDashboard';
import DisputeResolution from './components/DisputeResolution';
import TrustBadges from './components/TrustBadges';

const TrustVerificationCenter = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Trust Overview', icon: 'Shield' },
    { id: 'verification', label: 'Verification Wizard', icon: 'UserCheck' },
    { id: 'security', label: 'Security Settings', icon: 'Lock' },
    { id: 'disputes', label: 'Dispute Resolution', icon: 'Scale' },
    { id: 'badges', label: 'Trust Badges', icon: 'Award' }
  ];

  const trustMetrics = [
    {
      id: 1,
      title: 'Overall Trust Score',
      value: '85%',
      change: '+5%',
      trend: 'up',
      icon: 'Shield',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 2,
      title: 'Verification Level',
      value: 'Professional',
      change: 'Level 3/4',
      trend: 'neutral',
      icon: 'CheckCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 3,
      title: 'Active Disputes',
      value: '2',
      change: '-1 this week',
      trend: 'down',
      icon: 'AlertTriangle',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 4,
      title: 'Success Rate',
      value: '94%',
      change: '+2%',
      trend: 'up',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  const securityAlerts = [
    {
      id: 1,
      type: 'info',
      title: 'Two-Factor Authentication Recommended',
      message: 'Enable 2FA to increase your account security score by 10 points',
      timestamp: '2 hours ago',
      action: 'Enable Now'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Password Expiring Soon',
      message: 'Your password will expire in 7 days. Update it to maintain security',
      timestamp: '1 day ago',
      action: 'Update Password'
    },
    {
      id: 3,
      type: 'success',
      title: 'Identity Verification Complete',
      message: 'Your government ID has been successfully verified',
      timestamp: '3 days ago',
      action: 'View Certificate'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Skill assessment completed',
      details: 'React Developer certification - Score: 95%',
      timestamp: '2 hours ago',
      icon: 'Award',
      status: 'success'
    },
    {
      id: 2,
      action: 'Document uploaded',
      details: 'Professional certificate added to profile',
      timestamp: '1 day ago',
      icon: 'Upload',
      status: 'info'
    },
    {
      id: 3,
      action: 'Dispute resolved',
      details: 'Payment issue with TechCorp Solutions',
      timestamp: '3 days ago',
      icon: 'CheckCircle',
      status: 'success'
    },
    {
      id: 4,
      action: 'Background check initiated',
      details: 'Premium trust level verification started',
      timestamp: '1 week ago',
      icon: 'Search',
      status: 'pending'
    }
  ];

  const getAlertIcon = (type) => {
    switch (type) {
      case 'info':
        return { icon: 'Info', color: 'text-primary' };
      case 'warning':
        return { icon: 'AlertTriangle', color: 'text-warning' };
      case 'success':
        return { icon: 'CheckCircle', color: 'text-success' };
      case 'error':
        return { icon: 'XCircle', color: 'text-error' };
      default:
        return { icon: 'Info', color: 'text-muted-foreground' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      case 'info':
        return 'text-primary';
      case 'pending':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'verification':
        return <VerificationWizard />;
      case 'security':
        return <SecurityDashboard />;
      case 'disputes':
        return <DisputeResolution />;
      case 'badges':
        return <TrustBadges />;
      default:
        return (
          <div className="space-y-6">
            {/* Trust Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trustMetrics?.map((metric) => (
                <div key={metric?.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-lg ${metric?.bgColor}`}>
                      <Icon name={metric?.icon} size={20} className={metric?.color} />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">{metric?.value}</div>
                      <div className={`text-sm ${
                        metric?.trend === 'up' ? 'text-success' : 
                        metric?.trend === 'down' ? 'text-error' : 'text-muted-foreground'
                      }`}>
                        {metric?.change}
                      </div>
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground">{metric?.title}</h3>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Security Alerts */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Icon name="Bell" size={24} className="text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">Security Alerts</h3>
                  </div>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </div>

                <div className="space-y-4">
                  {securityAlerts?.map((alert) => {
                    const alertIcon = getAlertIcon(alert?.type);
                    return (
                      <div key={alert?.id} className="flex items-start space-x-3 p-3 hover:bg-muted rounded-lg transition-smooth">
                        <Icon name={alertIcon?.icon} size={20} className={alertIcon?.color} />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground">{alert?.title}</h4>
                          <p className="text-sm text-muted-foreground">{alert?.message}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-muted-foreground">{alert?.timestamp}</span>
                            <Button variant="ghost" size="sm">
                              {alert?.action}
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Icon name="Activity" size={24} className="text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">Recent Activity</h3>
                  </div>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </div>

                <div className="space-y-4">
                  {recentActivity?.map((activity) => (
                    <div key={activity?.id} className="flex items-start space-x-3 p-3 hover:bg-muted rounded-lg transition-smooth">
                      <div className="p-1.5 bg-muted rounded-lg">
                        <Icon name={activity?.icon} size={16} className={getStatusColor(activity?.status)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground">{activity?.action}</h4>
                        <p className="text-sm text-muted-foreground">{activity?.details}</p>
                        <span className="text-xs text-muted-foreground">{activity?.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2"
                  onClick={() => setActiveTab('verification')}
                >
                  <Icon name="UserCheck" size={24} />
                  <span>Complete Verification</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2"
                  onClick={() => setActiveTab('security')}
                >
                  <Icon name="Lock" size={24} />
                  <span>Security Settings</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2"
                  onClick={() => setActiveTab('disputes')}
                >
                  <Icon name="Scale" size={24} />
                  <span>File Dispute</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2"
                  onClick={() => setActiveTab('badges')}
                >
                  <Icon name="Award" size={24} />
                  <span>View Badges</span>
                </Button>
              </div>
            </div>
            {/* Trust Score Progress */}
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Increase Your Trust Score</h3>
                  <p className="text-muted-foreground">Complete these steps to reach Premium Trust level</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">85%</div>
                  <div className="text-sm text-muted-foreground">Current Score</div>
                </div>
              </div>
              
              <div className="w-full bg-muted rounded-full h-2 mb-6">
                <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-card rounded-lg border border-border">
                  <Icon name="CheckCircle" size={20} className="text-success" />
                  <div>
                    <h4 className="font-medium text-foreground">Identity Verified</h4>
                    <p className="text-sm text-muted-foreground">+25 points</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-card rounded-lg border border-border">
                  <Icon name="Clock" size={20} className="text-warning" />
                  <div>
                    <h4 className="font-medium text-foreground">Skills Assessment</h4>
                    <p className="text-sm text-muted-foreground">+15 points remaining</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-card rounded-lg border border-border">
                  <Icon name="Circle" size={20} className="text-muted-foreground" />
                  <div>
                    <h4 className="font-medium text-foreground">Background Check</h4>
                    <p className="text-sm text-muted-foreground">+20 points available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>Trust & Verification Center - FreelanceHub Pro</title>
        <meta name="description" content="Manage your trust level, complete verification steps, and access security settings on FreelanceHub Pro's comprehensive trust center." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon name="Shield" size={32} className="text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Trust & Verification Center</h1>
                  <p className="text-muted-foreground">
                    Build trust, verify your identity, and manage your security settings
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="mb-8">
              <div className="border-b border-border">
                <nav className="flex space-x-8 overflow-x-auto">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-smooth ${
                        activeTab === tab?.id
                          ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                      }`}
                    >
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            {renderTabContent()}
          </div>
        </main>
      </div>
    </>
  );
};

export default TrustVerificationCenter;