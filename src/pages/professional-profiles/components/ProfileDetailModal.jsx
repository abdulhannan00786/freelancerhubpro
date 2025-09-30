import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileDetailModal = ({ profile, isOpen, onClose, onContactFreelancer }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !profile) return null;

  const {
    id,
    name,
    title,
    avatar,
    location,
    rating,
    reviewCount,
    hourlyRate,
    skills,
    availability,
    isVerified,
    responseTime,
    completionRate,
    totalProjects,
    description,
    portfolio,
    testimonials,
    certifications,
    languages,
    education,
    workHistory,
    socialLinks
  } = profile;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { id: 'testimonials', label: 'Testimonials', icon: 'MessageSquare' },
    { id: 'experience', label: 'Experience', icon: 'Award' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">About</h4>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">Skills</h4>
              <div className="flex flex-wrap gap-2">
                {skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-primary/10 text-primary text-sm rounded-lg font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">Languages</h4>
              <div className="space-y-2">
                {languages?.map((lang, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-foreground">{lang?.name}</span>
                    <span className="text-muted-foreground text-sm">{lang?.level}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">Certifications</h4>
              <div className="space-y-3">
                {certifications?.map((cert, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="Award" size={16} className="text-success" />
                    </div>
                    <div>
                      <h5 className="font-medium text-foreground">{cert?.name}</h5>
                      <p className="text-sm text-muted-foreground">{cert?.issuer} • {cert?.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'portfolio':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio?.map((project, index) => (
                <div key={index} className="border border-border rounded-lg overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={project?.image}
                      alt={project?.title}
                      className="w-full h-full object-cover hover:scale-105 transition-smooth"
                    />
                  </div>
                  <div className="p-4">
                    <h5 className="font-semibold text-foreground mb-2">{project?.title}</h5>
                    <p className="text-sm text-muted-foreground mb-3">{project?.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project?.technologies?.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{project?.duration}</span>
                      <Button variant="ghost" size="sm" iconName="ExternalLink">
                        View Project
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'testimonials':
        return (
          <div className="space-y-6">
            {testimonials?.map((testimonial, index) => (
              <div key={index} className="border border-border rounded-lg p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={testimonial?.clientAvatar}
                      alt={testimonial?.clientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-foreground">{testimonial?.clientName}</h5>
                    <p className="text-sm text-muted-foreground">{testimonial?.clientTitle}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          className={i < testimonial?.rating ? 'text-accent fill-current' : 'text-muted-foreground'}
                        />
                      ))}
                      <span className="text-sm text-muted-foreground ml-2">{testimonial?.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-3">{testimonial?.content}</p>
                <div className="text-sm text-muted-foreground">
                  Project: <span className="font-medium">{testimonial?.projectTitle}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'experience':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Work History</h4>
              <div className="space-y-4">
                {workHistory?.map((work, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="Briefcase" size={20} className="text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-foreground">{work?.position}</h5>
                      <p className="text-muted-foreground">{work?.company}</p>
                      <p className="text-sm text-muted-foreground">{work?.duration}</p>
                      <p className="text-sm text-muted-foreground mt-2">{work?.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Education</h4>
              <div className="space-y-4">
                {education?.map((edu, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="GraduationCap" size={20} className="text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-foreground">{edu?.degree}</h5>
                      <p className="text-muted-foreground">{edu?.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu?.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="relative bg-card rounded-lg shadow-elevated max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden">
                <Image
                  src={avatar}
                  alt={`${name}'s profile`}
                  className="w-full h-full object-cover"
                />
              </div>
              {isVerified && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                  <Icon name="Check" size={12} color="white" />
                </div>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{name}</h2>
              <p className="text-muted-foreground">{title}</p>
              <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-accent fill-current" />
                  <span className="font-medium">{rating}</span>
                  <span>({reviewCount} reviews)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">${hourlyRate}/hr</div>
              <div className={`text-sm px-3 py-1 rounded-full ${
                availability === 'Available' ?'bg-success/10 text-success' 
                  : availability === 'Busy' ?'bg-warning/10 text-warning' :'bg-error/10 text-error'
              }`}>
                {availability}
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-4 p-6 bg-muted/30 border-b border-border">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">{responseTime}</div>
            <div className="text-sm text-muted-foreground">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">{completionRate}%</div>
            <div className="text-sm text-muted-foreground">Completion Rate</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">{totalProjects}</div>
            <div className="text-sm text-muted-foreground">Projects Completed</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-smooth ${
                activeTab === tab?.id
                  ? 'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {renderTabContent()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/30">
          <div className="flex items-center space-x-4">
            {socialLinks && (
              <div className="flex items-center space-x-2">
                {socialLinks?.linkedin && (
                  <Button variant="ghost" size="icon">
                    <Icon name="Linkedin" size={16} />
                  </Button>
                )}
                {socialLinks?.github && (
                  <Button variant="ghost" size="icon">
                    <Icon name="Github" size={16} />
                  </Button>
                )}
                {socialLinks?.website && (
                  <Button variant="ghost" size="icon">
                    <Icon name="Globe" size={16} />
                  </Button>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="default"
              onClick={() => onContactFreelancer(id)}
              iconName="MessageCircle"
              iconPosition="left"
            >
              Contact Freelancer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetailModal;