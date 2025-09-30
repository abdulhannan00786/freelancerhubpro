import React, { useState } from 'react';

import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const HeroSection = () => {
  const [userType, setUserType] = useState('freelancer');
  const [searchQuery, setSearchQuery] = useState('');

  const userTypeContent = {
    freelancer: {
      title: "Build Your Dream Career",
      subtitle: "Join 2.5M+ freelancers earning $50B+ annually on the world's most trusted platform",
      cta: "Start Freelancing",
      searchPlaceholder: "Search for projects, skills, or opportunities...",
      benefits: ["Premium project access", "Skill development resources", "24/7 support"]
    },
    client: {
      title: "Find Expert Talent",
      subtitle: "Access vetted professionals for your projects with guaranteed quality and secure payments",
      cta: "Hire Talent",
      searchPlaceholder: "Search for freelancers, skills, or services...",
      benefits: ["Verified professionals", "Escrow protection", "Project management tools"]
    },
    agency: {
      title: "Scale Your Agency",
      subtitle: "Expand capacity with specialized talent and advanced team management tools",
      cta: "Grow Your Team",
      searchPlaceholder: "Search for team members, specialists, or partners...",
      benefits: ["Team collaboration", "White-label solutions", "Enterprise support"]
    }
  };

  const currentContent = userTypeContent?.[userType];

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* User Type Selector */}
            <div className="flex flex-wrap gap-2">
              {Object.keys(userTypeContent)?.map((type) => (
                <button
                  key={type}
                  onClick={() => setUserType(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth capitalize ${
                    userType === type
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Dynamic Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                {currentContent?.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {currentContent?.subtitle}
              </p>

              {/* Benefits */}
              <div className="flex flex-wrap gap-4">
                {currentContent?.benefits?.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Check" size={16} className="text-success" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Input
                  type="search"
                  placeholder={currentContent?.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  className="pr-12"
                />
                <Button
                  variant="default"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  iconName="Search"
                  iconSize={16}
                >
                  Search
                </Button>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="default" size="lg" className="flex-1 sm:flex-none">
                  {currentContent?.cta}
                </Button>
                <Button variant="outline" size="lg" className="flex-1 sm:flex-none">
                  Learn More
                </Button>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="bg-card rounded-2xl shadow-elevated p-8 border border-border">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">Platform Stats</h3>
                  <Icon name="TrendingUp" size={20} className="text-success" />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2.5M+</div>
                    <div className="text-sm text-muted-foreground">Active Freelancers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">$50B+</div>
                    <div className="text-sm text-muted-foreground">Earned by Freelancers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">98.5%</div>
                    <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">24/7</div>
                    <div className="text-sm text-muted-foreground">Support Available</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Shield" size={16} className="text-success" />
                    <span>SSL Secured • Payment Protected • Verified Professionals</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;