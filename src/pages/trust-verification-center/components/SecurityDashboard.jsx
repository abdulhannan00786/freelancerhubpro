import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecurityDashboard = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);

  const securityMetrics = [
    {
      id: 1,
      title: "Account Security Score",
      value: "85%",
      status: "good",
      icon: "Shield",
      description: "Your account security is strong"
    },
    {
      id: 2,
      title: "Last Security Scan",
      value: "2 hours ago",
      status: "success",
      icon: "Search",
      description: "No threats detected"
    },
    {
      id: 3,
      title: "Active Sessions",
      value: "3",
      status: "warning",
      icon: "Monitor",
      description: "Multiple devices logged in"
    },
    {
      id: 4,
      title: "Password Strength",
      value: "Strong",
      status: "success",
      icon: "Key",
      description: "Last updated 30 days ago"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Login from new device",
      location: "New York, NY",
      timestamp: "2 hours ago",
      status: "success",
      icon: "LogIn"
    },
    {
      id: 2,
      action: "Password changed",
      location: "Account Settings",
      timestamp: "1 day ago",
      status: "info",
      icon: "Key"
    },
    {
      id: 3,
      action: "Two-factor authentication disabled",
      location: "Security Settings",
      timestamp: "3 days ago",
      status: "warning",
      icon: "Shield"
    },
    {
      id: 4,
      action: "Profile verification completed",
      location: "Trust Center",
      timestamp: "1 week ago",
      status: "success",
      icon: "CheckCircle"
    }
  ];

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
      case 'good':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'success':
        return 'bg-success/10';
      case 'warning':
        return 'bg-warning/10';
      case 'error':
        return 'bg-error/10';
      case 'info':
        return 'bg-primary/10';
      case 'good':
        return 'bg-success/10';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityMetrics?.map((metric) => (
          <div key={metric?.id} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${getStatusBg(metric?.status)}`}>
                <Icon name={metric?.icon} size={20} className={getStatusColor(metric?.status)} />
              </div>
              <span className={`text-2xl font-bold ${getStatusColor(metric?.status)}`}>
                {metric?.value}
              </span>
            </div>
            <h3 className="font-semibold text-foreground mb-1">{metric?.title}</h3>
            <p className="text-sm text-muted-foreground">{metric?.description}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Settings */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="Settings" size={24} className="text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Security Settings</h2>
          </div>

          <div className="space-y-6">
            {/* Two-Factor Authentication */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Smartphone" size={20} className="text-primary" />
                <div>
                  <h4 className="font-medium text-foreground">Two-Factor Authentication</h4>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                </div>
              </div>
              <Checkbox
                checked={twoFactorEnabled}
                onChange={(e) => setTwoFactorEnabled(e?.target?.checked)}
              />
            </div>

            {/* Password Update */}
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Change Password</h4>
              <div className="space-y-3">
                <Input
                  label="Current Password"
                  type="password"
                  placeholder="Enter current password"
                />
                <Input
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="Confirm new password"
                />
                <Button variant="outline" size="sm">
                  Update Password
                </Button>
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Security Notifications</h4>
              <div className="space-y-3">
                <Checkbox
                  label="Email notifications for security events"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e?.target?.checked)}
                />
                <Checkbox
                  label="SMS alerts for suspicious activity"
                  checked={smsNotifications}
                  onChange={(e) => setSmsNotifications(e?.target?.checked)}
                />
                <Checkbox
                  label="Login alerts from new devices"
                  checked={loginAlerts}
                  onChange={(e) => setLoginAlerts(e?.target?.checked)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Icon name="Activity" size={24} className="text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
            </div>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {recentActivity?.map((activity) => (
              <div key={activity?.id} className="flex items-start space-x-3 p-3 hover:bg-muted rounded-lg transition-smooth">
                <div className={`p-2 rounded-lg ${getStatusBg(activity?.status)}`}>
                  <Icon name={activity?.icon} size={16} className={getStatusColor(activity?.status)} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground">{activity?.action}</h4>
                  <p className="text-sm text-muted-foreground">{activity?.location}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity?.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Active Sessions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Monitor" size={24} className="text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Active Sessions</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Monitor" size={20} className="text-success" />
              <div>
                <h4 className="font-medium text-foreground">Current Session</h4>
                <p className="text-sm text-muted-foreground">
                  Chrome on Windows • New York, NY • Active now
                </p>
              </div>
            </div>
            <span className="text-xs text-success bg-success/10 px-2 py-1 rounded">Current</span>
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Smartphone" size={20} className="text-muted-foreground" />
              <div>
                <h4 className="font-medium text-foreground">Mobile App</h4>
                <p className="text-sm text-muted-foreground">
                  iOS App • Los Angeles, CA • 2 hours ago
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              End Session
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Laptop" size={20} className="text-muted-foreground" />
              <div>
                <h4 className="font-medium text-foreground">MacBook Pro</h4>
                <p className="text-sm text-muted-foreground">
                  Safari on macOS • San Francisco, CA • 1 day ago
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              End Session
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityDashboard;