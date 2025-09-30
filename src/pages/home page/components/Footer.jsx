import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: "For Freelancers",
      links: [
        { name: "Find Work", href: "/marketplace-discovery" },
        { name: "Build Profile", href: "/professional-profiles" },
        { name: "Skill Tests", href: "/skill-assessments" },
        { name: "Success Stories", href: "/success-stories" },
        { name: "Learning Center", href: "/learning-center" }
      ]
    },
    {
      title: "For Clients",
      links: [
        { name: "Hire Talent", href: "/hire-freelancers" },
        { name: "Post Projects", href: "/post-project" },
        { name: "Enterprise Solutions", href: "/enterprise" },
        { name: "Project Management", href: "/project-management-hub" },
        { name: "Payment Center", href: "/payment-escrow-center" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Community", href: "/community" },
        { name: "Blog", href: "/blog" },
        { name: "API Documentation", href: "/api-docs" },
        { name: "Webinars", href: "/webinars" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/press" },
        { name: "Trust & Safety", href: "/trust-verification-center" },
        { name: "Contact", href: "/contact" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Twitter", icon: "Twitter", href: "https://twitter.com/freelancehubpro" },
    { name: "LinkedIn", icon: "Linkedin", href: "https://linkedin.com/company/freelancehubpro" },
    { name: "Facebook", icon: "Facebook", href: "https://facebook.com/freelancehubpro" },
    { name: "Instagram", icon: "Instagram", href: "https://instagram.com/freelancehubpro" },
    { name: "YouTube", icon: "Youtube", href: "https://youtube.com/freelancehubpro" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Accessibility", href: "/accessibility" }
  ];

  return (
    <footer className="bg-muted/30 border-t border-border">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Stay Updated
              </h3>
              <p className="text-muted-foreground">
                Get the latest insights, tips, and opportunities delivered to your inbox weekly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1"
              />
              <Button variant="default" className="sm:w-auto">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
        <div className="grid lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/homepage" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Icon name="Briefcase" size={20} color="white" />
              </div>
              <span className="text-xl font-bold text-foreground">
                FreelanceHub Pro
              </span>
            </Link>
            
            <p className="text-muted-foreground leading-relaxed">
              The world's most trusted freelance marketplace where talent meets opportunity. 
              Build meaningful professional relationships and grow your career with confidence.
            </p>

            <div className="flex space-x-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-smooth"
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections?.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-semibold text-foreground">{section?.title}</h4>
              <ul className="space-y-2">
                {section?.links?.map((link) => (
                  <li key={link?.name}>
                    <Link
                      to={link?.href}
                      className="text-muted-foreground hover:text-foreground transition-smooth text-sm"
                    >
                      {link?.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-sm text-muted-foreground">
                © {currentYear} FreelanceHub Pro. All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {legalLinks?.map((link) => (
                  <Link
                    key={link?.name}
                    to={link?.href}
                    className="text-xs text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {link?.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Globe" size={14} />
                <span>English (US)</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="DollarSign" size={14} />
                <span>USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;