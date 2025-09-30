import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import ProjectCard from './components/ProjectCard';
import KanbanBoard from './components/KanbanBoard';
import TimeTracker from './components/TimeTracker';
import ProjectAnalytics from './components/ProjectAnalytics';
import TeamCollaboration from './components/TeamCollaboration';
import MilestoneTracker from './components/MilestoneTracker';

const ProjectManagementHub = () => {
  const [activeView, setActiveView] = useState('overview');
  const [selectedProject, setSelectedProject] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform Redesign',
      description: 'Complete redesign of the existing e-commerce platform with modern UI/UX, improved performance, and mobile responsiveness.',
      status: 'Active',
      priority: 'High',
      progress: 75,
      dueDate: 'Oct 15, 2025',
      budget: 45000,
      completedTasks: 18,
      totalTasks: 24,
      messages: 127,
      teamMembers: [
        { name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150' },
        { name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
        { name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
        { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }
      ]
    },
    {
      id: 2,
      title: 'Mobile App Development',
      description: 'Native iOS and Android app development for the fitness tracking platform with real-time synchronization.',
      status: 'Active',
      priority: 'Medium',
      progress: 45,
      dueDate: 'Nov 20, 2025',
      budget: 32000,
      completedTasks: 12,
      totalTasks: 28,
      messages: 89,
      teamMembers: [
        { name: 'Alex Thompson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
        { name: 'Lisa Wang', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
        { name: 'James Wilson', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150' }
      ]
    },
    {
      id: 3,
      title: 'Corporate Website Revamp',
      description: 'Modern corporate website with CMS integration, SEO optimization, and multilingual support.',
      status: 'Completed',
      priority: 'Low',
      progress: 100,
      dueDate: 'Sep 30, 2025',
      budget: 18000,
      completedTasks: 15,
      totalTasks: 15,
      messages: 45,
      teamMembers: [
        { name: 'Maria Garcia', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150' },
        { name: 'Robert Brown', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150' }
      ]
    },
    {
      id: 4,
      title: 'SaaS Dashboard Analytics',
      description: 'Advanced analytics dashboard for SaaS platform with real-time data visualization and reporting features.',
      status: 'Pending',
      priority: 'High',
      progress: 15,
      dueDate: 'Dec 10, 2025',
      budget: 55000,
      completedTasks: 3,
      totalTasks: 32,
      messages: 23,
      teamMembers: [
        { name: 'Kevin Lee', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
        { name: 'Amanda Davis', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150' },
        { name: 'Tom Anderson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
        { name: 'Sophie Miller', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
        { name: 'Chris Taylor', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' }
      ]
    }
  ];

  const kanbanTasks = [
    {
      id: 1,
      title: 'Design user authentication flow',
      description: 'Create wireframes and mockups for login, registration, and password reset flows',
      status: 'todo',
      priority: 'high',
      assignee: { name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
      dueDate: 'Oct 5',
      hasComments: true,
      hasAttachments: false
    },
    {
      id: 2,
      title: 'Implement payment gateway',
      description: 'Integrate Stripe payment processing with error handling and webhooks',
      status: 'in-progress',
      priority: 'high',
      assignee: { name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
      dueDate: 'Oct 8',
      hasComments: true,
      hasAttachments: true
    },
    {
      id: 3,
      title: 'Database optimization',
      description: 'Optimize database queries and implement caching for better performance',
      status: 'review',
      priority: 'medium',
      assignee: { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
      dueDate: 'Oct 3',
      hasComments: false,
      hasAttachments: false
    },
    {
      id: 4,
      title: 'User dashboard UI',
      description: 'Complete user dashboard interface with responsive design',
      status: 'completed',
      priority: 'medium',
      assignee: { name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150' },
      dueDate: 'Sep 28',
      hasComments: true,
      hasAttachments: true
    }
  ];

  const projectOptions = [
    { value: 'all', label: 'All Projects' },
    ...projects?.map(project => ({ value: project?.id?.toString(), label: project?.title }))
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
    { value: 'on hold', label: 'On Hold' }
  ];

  const viewTabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'kanban', label: 'Kanban Board', icon: 'Columns' },
    { id: 'timeline', label: 'Timeline', icon: 'Calendar' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'team', label: 'Team', icon: 'Users' },
    { id: 'time', label: 'Time Tracking', icon: 'Clock' }
  ];

  const filteredProjects = projects?.filter(project => {
    if (filterStatus !== 'all' && project?.status?.toLowerCase() !== filterStatus) {
      return false;
    }
    return true;
  });

  const handleViewDetails = (projectId) => {
    console.log('View details for project:', projectId);
  };

  const handleManageProject = (projectId) => {
    console.log('Manage project:', projectId);
  };

  const handleTaskMove = (taskId, newStatus) => {
    console.log('Move task', taskId, 'to', newStatus);
  };

  const handleTaskEdit = (taskId) => {
    console.log('Edit task:', taskId);
  };

  const handleTimeLog = (timeEntry) => {
    console.log('Log time entry:', timeEntry);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-bold text-foreground mb-2">Project Management Hub</h1>
              <p className="text-muted-foreground">
                Manage your projects, track progress, and collaborate with your team
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                <Icon name="Download" size={16} />
                Export Report
              </Button>
              <Button>
                <Icon name="Plus" size={16} />
                New Project
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Projects</p>
                  <p className="text-2xl font-bold text-foreground">12</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Icon name="FolderOpen" size={24} className="text-blue-600" />
                </div>
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="TrendingUp" size={16} className="text-green-600 mr-1" />
                <span className="text-green-600">+2.5%</span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Completed Tasks</p>
                  <p className="text-2xl font-bold text-foreground">248</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Icon name="CheckSquare" size={24} className="text-green-600" />
                </div>
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="TrendingUp" size={16} className="text-green-600 mr-1" />
                <span className="text-green-600">+12.3%</span>
                <span className="text-muted-foreground ml-1">from last week</span>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Team Members</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Icon name="Users" size={24} className="text-purple-600" />
                </div>
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="TrendingUp" size={16} className="text-green-600 mr-1" />
                <span className="text-green-600">+4</span>
                <span className="text-muted-foreground ml-1">new members</span>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Revenue</p>
                  <p className="text-2xl font-bold text-foreground">$85.4K</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Icon name="DollarSign" size={24} className="text-yellow-600" />
                </div>
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="TrendingUp" size={16} className="text-green-600 mr-1" />
                <span className="text-green-600">+18.5%</span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </div>
          </div>

          {/* Filters and View Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 lg:mb-0">
              <Select
                options={projectOptions}
                value={selectedProject}
                onChange={setSelectedProject}
                placeholder="Select Project"
                className="w-48"
              />
              <Select
                options={statusOptions}
                value={filterStatus}
                onChange={setFilterStatus}
                placeholder="Filter by Status"
                className="w-40"
              />
            </div>

            <div className="flex items-center space-x-1 bg-muted p-1 rounded-lg">
              {viewTabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveView(tab?.id)}
                  className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-smooth ${
                    activeView === tab?.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span className="hidden sm:inline">{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="space-y-6">
            {activeView === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredProjects?.map((project) => (
                  <ProjectCard
                    key={project?.id}
                    project={project}
                    onViewDetails={handleViewDetails}
                    onManageProject={handleManageProject}
                  />
                ))}
              </div>
            )}

            {activeView === 'kanban' && (
              <KanbanBoard
                tasks={kanbanTasks}
                onTaskMove={handleTaskMove}
                onTaskEdit={handleTaskEdit}
              />
            )}

            {activeView === 'timeline' && (
              <MilestoneTracker projectId={selectedProject} />
            )}

            {activeView === 'analytics' && (
              <ProjectAnalytics />
            )}

            {activeView === 'team' && (
              <TeamCollaboration />
            )}

            {activeView === 'time' && (
              <TimeTracker
                activeProject={selectedProject}
                onTimeLog={handleTimeLog}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectManagementHub;