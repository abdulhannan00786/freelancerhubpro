import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuccessStoriesCarousel = () => {
  const [currentStory, setCurrentStory] = useState(0);

  const successStories = [
    {
      id: 1,
      freelancer: {
        name: "Sarah Chen",
        role: "Full-Stack Developer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        location: "San Francisco, CA"
      },
      client: {
        name: "TechStart Inc.",
        industry: "SaaS Startup",
        logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&h=60&fit=crop"
      },
      project: {
        title: "E-commerce Platform Development",
        duration: "6 months",
        value: "$85,000",
        description: `Built a complete e-commerce platform from scratch using React and Node.js.\nDelivered 2 weeks ahead of schedule with 99.9% uptime.\nIncreased client's revenue by 340% in first quarter.`
      },
      testimonial: `Sarah transformed our vision into reality. Her technical expertise and communication skills made this the smoothest development project we've ever managed. The platform she built has become the foundation of our $2M ARR business.`,
      metrics: {
        rating: 5.0,
        onTime: true,
        onBudget: true,
        repeatClient: true
      }
    },
    {
      id: 2,
      freelancer: {
        name: "Marcus Rodriguez",
        role: "Digital Marketing Strategist",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        location: "Austin, TX"
      },
      client: {
        name: "GreenTech Solutions",
        industry: "Clean Energy",
        logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=60&h=60&fit=crop"
      },
      project: {
        title: "Complete Brand & Marketing Overhaul",
        duration: "4 months",
        value: "$45,000",
        description: `Redesigned brand identity and launched multi-channel marketing campaigns.\nIncreased organic traffic by 450% and lead generation by 280%.\nEstablished thought leadership in clean energy sector.`
      },
      testimonial: `Marcus didn't just execute our marketing strategy—he revolutionized how we think about our brand. His data-driven approach and creative insights helped us secure $5M in Series A funding.`,
      metrics: {
        rating: 5.0,
        onTime: true,
        onBudget: true,
        repeatClient: true
      }
    },
    {
      id: 3,
      freelancer: {
        name: "Priya Patel",
        role: "UX/UI Designer",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        location: "London, UK"
      },
      client: {
        name: "FinanceFlow",
        industry: "Fintech",
        logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=60&h=60&fit=crop"
      },
      project: {
        title: "Mobile Banking App Redesign",
        duration: "3 months",
        value: "$32,000",
        description: `Redesigned mobile banking app with focus on accessibility and user experience.\nIncreased user engagement by 65% and reduced support tickets by 40%.\nWon 'Best Fintech UX' award at Design Excellence Summit.`
      },
      testimonial: `Priya's design thinking transformed our complex financial services into an intuitive, beautiful experience. User adoption increased 200% after launch, and we've seen unprecedented customer satisfaction scores.`,
      metrics: {
        rating: 5.0,
        onTime: true,
        onBudget: true,
        repeatClient: true
      }
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % successStories?.length);
    }, 8000);

    return () => clearInterval(timer);
  }, [successStories?.length]);

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % successStories?.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + successStories?.length) % successStories?.length);
  };

  const story = successStories?.[currentStory];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Success Stories That Inspire
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real partnerships, real results. See how freelancers and clients build lasting success together.
          </p>
        </div>

        <div className="relative">
          <div className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Story Content */}
              <div className="p-8 lg:p-12 space-y-8">
                {/* Project Header */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Image
                      src={story?.client?.logo}
                      alt={story?.client?.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">{story?.client?.name}</h3>
                      <p className="text-sm text-muted-foreground">{story?.client?.industry}</p>
                    </div>
                  </div>
                  
                  <h4 className="text-2xl font-bold text-foreground">{story?.project?.title}</h4>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className="text-muted-foreground" />
                      <span className="text-muted-foreground">{story?.project?.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="DollarSign" size={16} className="text-success" />
                      <span className="font-semibold text-success">{story?.project?.value}</span>
                    </div>
                  </div>
                </div>

                {/* Project Description */}
                <div className="space-y-4">
                  <h5 className="font-semibold text-foreground">Project Impact</h5>
                  <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                    {story?.project?.description}
                  </p>
                </div>

                {/* Client Testimonial */}
                <div className="space-y-4">
                  <h5 className="font-semibold text-foreground">Client Testimonial</h5>
                  <blockquote className="text-muted-foreground italic leading-relaxed">
                    "{story?.testimonial}"
                  </blockquote>
                </div>

                {/* Success Metrics */}
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={16} className="text-accent fill-current" />
                    <span className="font-semibold text-foreground">{story?.metrics?.rating}</span>
                  </div>
                  {story?.metrics?.onTime && (
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className="text-success" />
                      <span className="text-sm text-success">On Time</span>
                    </div>
                  )}
                  {story?.metrics?.onBudget && (
                    <div className="flex items-center space-x-2">
                      <Icon name="Target" size={16} className="text-success" />
                      <span className="text-sm text-success">On Budget</span>
                    </div>
                  )}
                  {story?.metrics?.repeatClient && (
                    <div className="flex items-center space-x-2">
                      <Icon name="Repeat" size={16} className="text-primary" />
                      <span className="text-sm text-primary">Repeat Client</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Freelancer Profile */}
              <div className="bg-muted/50 p-8 lg:p-12 flex flex-col justify-center">
                <div className="text-center space-y-6">
                  <Image
                    src={story?.freelancer?.avatar}
                    alt={story?.freelancer?.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                  
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{story?.freelancer?.name}</h3>
                    <p className="text-lg text-primary font-medium">{story?.freelancer?.role}</p>
                    <p className="text-sm text-muted-foreground flex items-center justify-center mt-2">
                      <Icon name="MapPin" size={14} className="mr-1" />
                      {story?.freelancer?.location}
                    </p>
                  </div>

                  <Button variant="outline" size="lg" className="w-full">
                    View Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevStory}
              iconName="ChevronLeft"
              iconPosition="left"
              className="w-32"
            >
              Previous
            </Button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {successStories?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStory(index)}
                  className={`w-3 h-3 rounded-full transition-smooth ${
                    index === currentStory ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextStory}
              iconName="ChevronRight"
              iconPosition="right"
              className="w-32"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesCarousel;