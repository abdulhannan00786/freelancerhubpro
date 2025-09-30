import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrustBadges = () => {
  const verificationLevels = [
    {
      id: 'basic',
      title: 'Basic Verification',
      description: 'Essential identity verification for platform access',
      status: 'completed',
      completedAt: '2024-09-15',
      requirements: [
        { name: 'Email Verification', status: 'completed', icon: 'Mail' },
        { name: 'Phone Verification', status: 'completed', icon: 'Phone' },
        { name: 'Profile Information', status: 'completed', icon: 'User' }
      ],
      badge: {
        icon: 'CheckCircle',
        color: 'text-success',
        bgColor: 'bg-success/10'
      }
    },
    {
      id: 'identity',
      title: 'Identity Verified',
      description: 'Government-issued ID verification for enhanced trust',
      status: 'completed',
      completedAt: '2024-09-20',
      requirements: [
        { name: 'Government ID Upload', status: 'completed', icon: 'CreditCard' },
        { name: 'Address Verification', status: 'completed', icon: 'MapPin' },
        { name: 'Facial Recognition', status: 'completed', icon: 'Camera' }
      ],
      badge: {
        icon: 'Shield',
        color: 'text-primary',
        bgColor: 'bg-primary/10'
      }
    },
    {
      id: 'professional',
      title: 'Professional Certified',
      description: 'Skills and experience verification through testing',
      status: 'in_progress',
      progress: 75,
      requirements: [
        { name: 'Skill Assessment', status: 'completed', icon: 'Award' },
        { name: 'Portfolio Review', status: 'completed', icon: 'Briefcase' },
        { name: 'Reference Check', status: 'in_progress', icon: 'Users' },
        { name: 'Industry Certification', status: 'pending', icon: 'Certificate' }
      ],
      badge: {
        icon: 'Award',
        color: 'text-warning',
        bgColor: 'bg-warning/10'
      }
    },
    {
      id: 'premium',
      title: 'Premium Trust',
      description: 'Comprehensive background check and premium verification',
      status: 'pending',
      requirements: [
        { name: 'Background Check', status: 'pending', icon: 'Search' },
        { name: 'Financial Verification', status: 'pending', icon: 'DollarSign' },
        { name: 'Employment History', status: 'pending', icon: 'Building' },
        { name: 'Criminal Record Check', status: 'pending', icon: 'AlertTriangle' }
      ],
      badge: {
        icon: 'Crown',
        color: 'text-accent',
        bgColor: 'bg-accent/10'
      }
    }
  ];

  const skillBadges = [
    {
      id: 1,
      name: 'React Developer',
      level: 'Expert',
      score: 95,
      earnedAt: '2024-09-18',
      icon: 'Code',
      color: 'text-primary'
    },
    {
      id: 2,
      name: 'UI/UX Design',
      level: 'Advanced',
      score: 88,
      earnedAt: '2024-09-16',
      icon: 'Palette',
      color: 'text-secondary'
    },
    {
      id: 3,
      name: 'Project Management',
      level: 'Intermediate',
      score: 82,
      earnedAt: '2024-09-14',
      icon: 'Target',
      color: 'text-success'
    },
    {
      id: 4,
      name: 'Communication',
      level: 'Expert',
      score: 92,
      earnedAt: '2024-09-12',
      icon: 'MessageCircle',
      color: 'text-accent'
    }
  ];

  const industryRecognitions = [
    {
      id: 1,
      title: 'Top Rated Freelancer 2024',
      issuer: 'FreelanceHub Pro',
      issuedAt: '2024-09-01',
      description: 'Awarded to freelancers with exceptional client satisfaction and project success rates',
      icon: 'Star',
      color: 'text-accent'
    },
    {
      id: 2,
      title: 'Security Compliance Certified',
      issuer: 'CyberSafe Institute',
      issuedAt: '2024-08-15',
      description: 'Certified for following industry-standard security practices and data protection',
      icon: 'Shield',
      color: 'text-primary'
    },
    {
      id: 3,
      title: 'Quality Assurance Expert',
      issuer: 'TechQuality Board',
      issuedAt: '2024-07-20',
      description: 'Recognition for maintaining high-quality deliverables and testing standards',
      icon: 'CheckCircle',
      color: 'text-success'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return { icon: 'CheckCircle', color: 'text-success' };
      case 'in_progress':
        return { icon: 'Clock', color: 'text-warning' };
      case 'pending':
        return { icon: 'Circle', color: 'text-muted-foreground' };
      default:
        return { icon: 'Circle', color: 'text-muted-foreground' };
    }
  };

  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'expert':
        return 'text-error bg-error/10';
      case 'advanced':
        return 'text-warning bg-warning/10';
      case 'intermediate':
        return 'text-primary bg-primary/10';
      case 'beginner':
        return 'text-muted-foreground bg-muted';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Trust Level Overview */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Trust Level: Professional</h2>
            <p className="text-muted-foreground">You've completed 3 out of 4 verification levels</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">85%</div>
            <div className="text-sm text-muted-foreground">Trust Score</div>
          </div>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }} />
        </div>
      </div>
      {/* Verification Levels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {verificationLevels?.map((level) => (
          <div key={level?.id} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${level?.badge?.bgColor}`}>
                  <Icon name={level?.badge?.icon} size={20} className={level?.badge?.color} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{level?.title}</h3>
                  <p className="text-sm text-muted-foreground">{level?.description}</p>
                </div>
              </div>
              {level?.status === 'completed' && (
                <span className="text-xs text-success bg-success/10 px-2 py-1 rounded">
                  Completed {level?.completedAt}
                </span>
              )}
              {level?.status === 'in_progress' && (
                <span className="text-xs text-warning bg-warning/10 px-2 py-1 rounded">
                  {level?.progress}% Complete
                </span>
              )}
            </div>

            <div className="space-y-3">
              {level?.requirements?.map((req, index) => {
                const statusIcon = getStatusIcon(req?.status);
                return (
                  <div key={index} className="flex items-center space-x-3">
                    <Icon name={statusIcon?.icon} size={16} className={statusIcon?.color} />
                    <Icon name={req?.icon} size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{req?.name}</span>
                  </div>
                );
              })}
            </div>

            {level?.status === 'pending' && (
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" fullWidth>
                  Start Verification
                </Button>
              </div>
            )}

            {level?.status === 'in_progress' && (
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="default" size="sm" fullWidth>
                  Continue Verification
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Skill Badges */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Icon name="Award" size={24} className="text-primary" />
            <h3 className="text-xl font-semibold text-foreground">Skill Badges</h3>
          </div>
          <Button variant="outline" size="sm">
            Take New Assessment
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillBadges?.map((badge) => (
            <div key={badge?.id} className="bg-muted rounded-lg p-4 text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-card rounded-full">
                  <Icon name={badge?.icon} size={24} className={badge?.color} />
                </div>
              </div>
              <h4 className="font-semibold text-foreground mb-1">{badge?.name}</h4>
              <span className={`text-xs px-2 py-1 rounded ${getLevelColor(badge?.level)}`}>
                {badge?.level}
              </span>
              <div className="mt-2">
                <div className="text-lg font-bold text-foreground">{badge?.score}%</div>
                <div className="text-xs text-muted-foreground">Earned {badge?.earnedAt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Industry Recognitions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Trophy" size={24} className="text-accent" />
          <h3 className="text-xl font-semibold text-foreground">Industry Recognitions</h3>
        </div>

        <div className="space-y-4">
          {industryRecognitions?.map((recognition) => (
            <div key={recognition?.id} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
              <div className="p-2 bg-muted rounded-lg">
                <Icon name={recognition?.icon} size={20} className={recognition?.color} />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{recognition?.title}</h4>
                <p className="text-sm text-muted-foreground mb-2">{recognition?.description}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>Issued by: {recognition?.issuer}</span>
                  <span>Date: {recognition?.issuedAt}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Icon name="ExternalLink" size={16} />
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Trust Score Breakdown */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="BarChart3" size={24} className="text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Trust Score Breakdown</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-success mb-1">95%</div>
            <div className="text-sm text-muted-foreground">Identity Verification</div>
            <div className="w-full bg-muted rounded-full h-1 mt-2">
              <div className="bg-success h-1 rounded-full" style={{ width: '95%' }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">88%</div>
            <div className="text-sm text-muted-foreground">Skill Assessment</div>
            <div className="w-full bg-muted rounded-full h-1 mt-2">
              <div className="bg-primary h-1 rounded-full" style={{ width: '88%' }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning mb-1">75%</div>
            <div className="text-sm text-muted-foreground">Professional History</div>
            <div className="w-full bg-muted rounded-full h-1 mt-2">
              <div className="bg-warning h-1 rounded-full" style={{ width: '75%' }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-muted-foreground mb-1">0%</div>
            <div className="text-sm text-muted-foreground">Background Check</div>
            <div className="w-full bg-muted rounded-full h-1 mt-2">
              <div className="bg-muted-foreground h-1 rounded-full" style={{ width: '0%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;