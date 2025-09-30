import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TeamCollaboration = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [newMessage, setNewMessage] = useState('');

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Project Manager',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      status: 'online',
      lastSeen: 'Active now'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Lead Developer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      status: 'online',
      lastSeen: 'Active now'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'UI/UX Designer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      status: 'away',
      lastSeen: '2 hours ago'
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'QA Engineer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      status: 'offline',
      lastSeen: '1 day ago'
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      content: 'Great progress on the dashboard design! The new color scheme looks much more professional.',
      timestamp: new Date(Date.now() - 300000),
      type: 'text'
    },
    {
      id: 2,
      sender: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      content: 'I\'ve completed the API integration for the user authentication. Ready for testing.',
      timestamp: new Date(Date.now() - 600000),
      type: 'text'
    },
    {
      id: 3,
      sender: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      content: 'Updated wireframes are ready for review. I\'ve addressed all the feedback from yesterday\'s meeting.',
      timestamp: new Date(Date.now() - 900000),
      type: 'text',
      attachment: {
        type: 'file',
        name: 'wireframes_v2.fig',
        size: '2.4 MB'
      }
    },
    {
      id: 4,
      sender: 'You',
      content: 'Thanks everyone! Let\'s schedule a review meeting for tomorrow at 2 PM to go over everything.',
      timestamp: new Date(Date.now() - 1200000),
      type: 'text'
    }
  ];

  const files = [
    {
      id: 1,
      name: 'Project_Requirements.pdf',
      type: 'pdf',
      size: '1.2 MB',
      uploadedBy: 'Sarah Johnson',
      uploadedAt: '2025-09-28',
      version: 'v2.1'
    },
    {
      id: 2,
      name: 'UI_Mockups.fig',
      type: 'figma',
      size: '3.8 MB',
      uploadedBy: 'Emily Rodriguez',
      uploadedAt: '2025-09-29',
      version: 'v1.5'
    },
    {
      id: 3,
      name: 'API_Documentation.md',
      type: 'markdown',
      size: '156 KB',
      uploadedBy: 'Michael Chen',
      uploadedAt: '2025-09-29',
      version: 'v1.0'
    },
    {
      id: 4,
      name: 'Test_Cases.xlsx',
      type: 'excel',
      size: '892 KB',
      uploadedBy: 'David Kim',
      uploadedAt: '2025-09-27',
      version: 'v1.3'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'away':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return 'FileText';
      case 'figma':
        return 'Figma';
      case 'markdown':
        return 'FileCode';
      case 'excel':
        return 'FileSpreadsheet';
      default:
        return 'File';
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return date?.toLocaleDateString();
    }
  };

  const handleSendMessage = () => {
    if (newMessage?.trim()) {
      // Handle message sending logic here
      setNewMessage('');
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Team Collaboration</h3>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Icon name="Video" size={16} />
            Start Call
          </Button>
          <Button variant="outline" size="sm">
            <Icon name="UserPlus" size={16} />
            Invite
          </Button>
        </div>
      </div>
      <div className="flex space-x-6">
        {/* Team Members Sidebar */}
        <div className="w-64 flex-shrink-0">
          <h4 className="font-medium text-foreground mb-4">Team Members</h4>
          <div className="space-y-3">
            {teamMembers?.map((member) => (
              <div key={member?.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-smooth">
                <div className="relative">
                  <Image
                    src={member?.avatar}
                    alt={member?.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member?.status)}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{member?.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{member?.role}</p>
                  <p className="text-xs text-muted-foreground">{member?.lastSeen}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-smooth ${
                activeTab === 'messages' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="MessageSquare" size={16} className="inline mr-2" />
              Messages
            </button>
            <button
              onClick={() => setActiveTab('files')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-smooth ${
                activeTab === 'files' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="Folder" size={16} className="inline mr-2" />
              Files
            </button>
          </div>

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <div>
              <div className="h-96 overflow-y-auto mb-4 space-y-4 p-4 bg-muted rounded-lg">
                {messages?.map((message) => (
                  <div key={message?.id} className={`flex space-x-3 ${message?.sender === 'You' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <Image
                      src={message?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                      alt={message?.sender}
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                    <div className={`flex-1 ${message?.sender === 'You' ? 'text-right' : ''}`}>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{message?.sender}</span>
                        <span className="text-xs text-muted-foreground">{formatTime(message?.timestamp)}</span>
                      </div>
                      <div className={`inline-block p-3 rounded-lg max-w-md ${
                        message?.sender === 'You' ?'bg-primary text-primary-foreground' :'bg-background border border-border'
                      }`}>
                        <p className="text-sm">{message?.content}</p>
                        {message?.attachment && (
                          <div className="mt-2 p-2 bg-muted rounded border flex items-center space-x-2">
                            <Icon name="Paperclip" size={14} />
                            <span className="text-xs">{message?.attachment?.name}</span>
                            <span className="text-xs text-muted-foreground">({message?.attachment?.size})</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex items-center space-x-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e?.target?.value)}
                    placeholder="Type your message..."
                    className="w-full px-4 py-2 pr-12 border border-border rounded-lg text-sm text-foreground bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2"
                  >
                    <Icon name="Paperclip" size={16} />
                  </Button>
                </div>
                <Button onClick={handleSendMessage} disabled={!newMessage?.trim()}>
                  <Icon name="Send" size={16} />
                </Button>
              </div>
            </div>
          )}

          {/* Files Tab */}
          {activeTab === 'files' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">{files?.length} files</span>
                <Button variant="outline" size="sm">
                  <Icon name="Upload" size={16} />
                  Upload File
                </Button>
              </div>
              
              <div className="space-y-3">
                {files?.map((file) => (
                  <div key={file?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-smooth">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-background rounded-lg">
                        <Icon name={getFileIcon(file?.type)} size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{file?.name}</p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <span>{file?.size}</span>
                          <span>•</span>
                          <span>by {file?.uploadedBy}</span>
                          <span>•</span>
                          <span>{file?.uploadedAt}</span>
                          <span>•</span>
                          <span>{file?.version}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Icon name="Download" size={16} />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Icon name="MoreHorizontal" size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamCollaboration;