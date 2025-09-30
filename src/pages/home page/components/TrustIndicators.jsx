import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustIndicators = () => {
  const securityFeatures = [
    {
      icon: "Shield",
      title: "SSL Encryption",
      description: "Bank-level security for all transactions"
    },
    {
      icon: "Lock",
      title: "Escrow Protection",
      description: "Funds held securely until work completion"
    },
    {
      icon: "UserCheck",
      title: "Identity Verification",
      description: "All users verified with government ID"
    },
    {
      icon: "CreditCard",
      title: "Payment Protection",
      description: "100% secure payment processing"
    }
  ];

  const certifications = [
    {
      name: "SOC 2 Type II",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop",
      description: "Security & Availability"
    },
    {
      name: "PCI DSS",
      logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&h=80&fit=crop",
      description: "Payment Card Security"
    },
    {
      name: "GDPR Compliant",
      logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop",
      description: "Data Protection"
    },
    {
      name: "ISO 27001",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop",
      description: "Information Security"
    }
  ];

  const awards = [
    {
      title: "Best Freelance Platform 2024",
      organization: "TechCrunch Awards",
      year: "2024"
    },
    {
      title: "Top Workplace Innovation",
      organization: "Forbes",
      year: "2024"
    },
    {
      title: "Excellence in User Experience",
      organization: "UX Design Awards",
      year: "2023"
    }
  ];

  const platformStats = [
    {
      value: "99.9%",
      label: "Uptime Guarantee",
      icon: "Activity"
    },
    {
      value: "24/7",
      label: "Support Available",
      icon: "Headphones"
    },
    {
      value: "4.9/5",
      label: "User Rating",
      icon: "Star"
    },
    {
      value: "0%",
      label: "Platform Fees*",
      icon: "DollarSign"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Millions Worldwide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your security and success are our top priorities. We maintain the highest standards of trust and transparency.
          </p>
        </div>

        <div className="space-y-16">
          {/* Security Features */}
          <div>
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Enterprise-Grade Security
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {securityFeatures?.map((feature, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Icon name={feature?.icon} size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{feature?.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Industry Certifications
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications?.map((cert, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-6 text-center space-y-4">
                  <Image
                    src={cert?.logo}
                    alt={cert?.name}
                    className="w-16 h-16 mx-auto rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{cert?.name}</h4>
                    <p className="text-sm text-muted-foreground">{cert?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Statistics */}
          <div>
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Platform Performance
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {platformStats?.map((stat, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                    <Icon name={stat?.icon} size={24} className="text-success" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-foreground">{stat?.value}</div>
                    <p className="text-sm text-muted-foreground">{stat?.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground text-center mt-6">
              *First 30 days for new users. Standard rates apply thereafter.
            </p>
          </div>

          {/* Awards & Recognition */}
          <div>
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Awards & Recognition
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {awards?.map((award, index) => (
                <div key={index} className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-lg p-6 text-center space-y-3">
                  <Icon name="Award" size={32} className="text-accent mx-auto" />
                  <div>
                    <h4 className="font-semibold text-foreground">{award?.title}</h4>
                    <p className="text-sm text-muted-foreground">{award?.organization}</p>
                    <p className="text-xs text-muted-foreground">{award?.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Guarantee */}
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
            <Icon name="ShieldCheck" size={48} className="text-success mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              100% Satisfaction Guarantee
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              We're so confident in our platform that we offer a complete satisfaction guarantee. 
              If you're not happy with your experience, we'll make it right or provide a full refund.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Money-back guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Dispute resolution</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;