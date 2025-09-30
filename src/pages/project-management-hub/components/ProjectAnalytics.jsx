import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const ProjectAnalytics = () => {
  const monthlyData = [
    { month: 'Jan', completed: 12, active: 8, revenue: 45000 },
    { month: 'Feb', completed: 15, active: 10, revenue: 52000 },
    { month: 'Mar', completed: 18, active: 12, revenue: 61000 },
    { month: 'Apr', completed: 22, active: 15, revenue: 68000 },
    { month: 'May', completed: 20, active: 18, revenue: 72000 },
    { month: 'Jun', completed: 25, active: 20, revenue: 85000 }
  ];

  const projectTypeData = [
    { name: 'Web Development', value: 35, color: '#1E40AF' },
    { name: 'Mobile Apps', value: 25, color: '#6366F1' },
    { name: 'UI/UX Design', value: 20, color: '#F59E0B' },
    { name: 'Consulting', value: 12, color: '#10B981' },
    { name: 'Other', value: 8, color: '#EF4444' }
  ];

  const performanceMetrics = [
    {
      title: 'Project Success Rate',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: 'TrendingUp',
      color: 'text-green-600'
    },
    {
      title: 'Average Delivery Time',
      value: '12.5 days',
      change: '-1.2 days',
      trend: 'down',
      icon: 'Clock',
      color: 'text-blue-600'
    },
    {
      title: 'Client Satisfaction',
      value: '4.8/5.0',
      change: '+0.2',
      trend: 'up',
      icon: 'Star',
      color: 'text-yellow-600'
    },
    {
      title: 'Revenue Growth',
      value: '$85,420',
      change: '+18.5%',
      trend: 'up',
      icon: 'DollarSign',
      color: 'text-green-600'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'project_completed',
      message: 'E-commerce Platform project completed successfully',
      time: '2 hours ago',
      icon: 'CheckCircle',
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'milestone_reached',
      message: 'Mobile App Redesign reached 75% completion',
      time: '4 hours ago',
      icon: 'Flag',
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'payment_received',
      message: 'Payment received for Corporate Website project',
      time: '6 hours ago',
      icon: 'CreditCard',
      color: 'text-green-600'
    },
    {
      id: 4,
      type: 'new_project',
      message: 'New project "SaaS Dashboard" has been started',
      time: '1 day ago',
      icon: 'Plus',
      color: 'text-primary'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics?.map((metric, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-muted ${metric?.color}`}>
                <Icon name={metric?.icon} size={20} />
              </div>
              <div className={`flex items-center space-x-1 text-xs ${
                metric?.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
                <span>{metric?.change}</span>
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground mb-1">{metric?.value}</div>
              <div className="text-sm text-muted-foreground">{metric?.title}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Projects Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Project Overview</h3>
          <div className="w-full h-64" aria-label="Monthly Projects Bar Chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="completed" fill="#1E40AF" name="Completed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="active" fill="#6366F1" name="Active" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Types Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Project Types Distribution</h3>
          <div className="w-full h-64" aria-label="Project Types Pie Chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {projectTypeData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {projectTypeData?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                />
                <span className="text-xs text-muted-foreground">{item?.name}</span>
                <span className="text-xs font-medium text-foreground">{item?.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Revenue Trend */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Trend</h3>
        <div className="w-full h-64" aria-label="Revenue Trend Line Chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }} 
                formatter={(value) => [`$${value?.toLocaleString()}`, 'Revenue']}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Recent Activities */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activities</h3>
        <div className="space-y-4">
          {recentActivities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
              <div className={`p-2 rounded-full bg-background ${activity?.color}`}>
                <Icon name={activity?.icon} size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground">{activity?.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity?.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectAnalytics;