import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturesOverview = () => {
  const features = [
    {
      icon: "Search",
      title: "AI-Powered Matching",
      description: "Our advanced algorithms connect you with the perfect opportunities or talent based on skills, experience, and project requirements.",
      link: "/marketplace-discovery",
      linkText: "Explore Marketplace",
      color: "primary"
    },
    {
      icon: "Users",
      title: "Verified Professionals",
      description: "Every freelancer undergoes thorough verification including identity checks, skill assessments, and portfolio reviews.",
      link: "/professional-profiles",
      linkText: "Browse Profiles",
      color: "secondary"
    },
    {
      icon: "FolderOpen",
      title: "Project Management",
      description: "Comprehensive tools for managing projects from start to finish with milestones, collaboration, and progress tracking.",
      link: "/project-management-hub",
      linkText: "Manage Projects",
      color: "accent"
    },
    {
      icon: "CreditCard",
      title: "Secure Payments",
      description: "Escrow protection, multiple payment methods, and automated invoicing ensure safe and timely transactions.",
      link: "/payment-escrow-center",
      linkText: "Payment Center",
      color: "success"
    },
    {
      icon: "Shield",
      title: "Trust & Safety",
      description: "Multi-layer verification, dispute resolution, and 24/7 monitoring keep our community safe and trustworthy.",
      link: "/trust-verification-center",
      linkText: "Trust Center",
      color: "warning"
    },
    {
      icon: "BarChart3",
      title: "Analytics & Insights",
      description: "Detailed performance metrics, earnings tracking, and market insights to help you make informed decisions.",
      link: "/analytics-dashboard",
      linkText: "View Analytics",
      color: "error"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: "bg-primary/10 text-primary",
      secondary: "bg-secondary/10 text-secondary",
      accent: "bg-accent/10 text-accent",
      success: "bg-success/10 text-success",
      warning: "bg-warning/10 text-warning",
      error: "bg-error/10 text-error"
    };
    return colorMap?.[color] || colorMap?.primary;
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From intelligent matching to secure payments, we provide all the tools and support you need to build lasting professional relationships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => (
            <div key={index} className="bg-card rounded-xl border border-border p-6 hover:shadow-elevated transition-smooth group">
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(feature?.color)}`}>
                  <Icon name={feature?.icon} size={24} />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature?.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature?.description}
                  </p>
                </div>

                <Link
                  to={feature?.link}
                  className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium text-sm group-hover:translate-x-1 transition-smooth"
                >
                  <span>{feature?.linkText}</span>
                  <Icon name="ArrowRight" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join millions of professionals who have already discovered the power of FreelanceHub Pro. 
              Your next opportunity is just a click away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="default" size="lg">
                Start Your Journey
              </Button>
              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesOverview;