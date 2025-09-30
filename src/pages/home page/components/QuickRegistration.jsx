import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const QuickRegistration = () => {
  const [activeTab, setActiveTab] = useState('freelancer');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    agreeToTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const registrationTypes = [
    {
      id: 'freelancer',
      title: 'I want to work',
      subtitle: 'Find projects and build your career',
      icon: 'User',
      benefits: ['Access to premium projects', 'Skill development resources', 'Professional networking']
    },
    {
      id: 'client',
      title: 'I want to hire',
      subtitle: 'Find talented professionals for your projects',
      icon: 'Briefcase',
      benefits: ['Vetted professionals', 'Project management tools', 'Secure payments']
    },
    {
      id: 'agency',
      title: 'I run an agency',
      subtitle: 'Scale your team with specialized talent',
      icon: 'Building',
      benefits: ['Team collaboration tools', 'White-label solutions', 'Enterprise support']
    }
  ];

  const socialLogins = [
    { name: 'Google', icon: 'Chrome', color: 'text-red-500' },
    { name: 'LinkedIn', icon: 'Linkedin', color: 'text-blue-600' },
    { name: 'GitHub', icon: 'Github', color: 'text-gray-900' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Registration data:', { ...formData, userType: activeTab });
    setIsLoading(false);
  };

  const currentType = registrationTypes?.find(type => type?.id === activeTab);

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-muted/30 to-card">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Join FreelanceHub Pro Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start your journey in minutes. Choose your path and unlock opportunities worldwide.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Registration Type Selection */}
              <div className="p-8 lg:p-12 bg-muted/20">
                <h3 className="text-2xl font-bold text-foreground mb-6">Choose Your Path</h3>
                
                <div className="space-y-4">
                  {registrationTypes?.map((type) => (
                    <button
                      key={type?.id}
                      onClick={() => setActiveTab(type?.id)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-smooth ${
                        activeTab === type?.id
                          ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          activeTab === type?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        }`}>
                          <Icon name={type?.icon} size={20} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{type?.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{type?.subtitle}</p>
                        </div>
                        <Icon 
                          name={activeTab === type?.id ? "CheckCircle" : "Circle"} 
                          size={20} 
                          className={activeTab === type?.id ? "text-primary" : "text-muted-foreground"} 
                        />
                      </div>
                    </button>
                  ))}
                </div>

                {/* Benefits */}
                <div className="mt-8">
                  <h4 className="font-semibold text-foreground mb-4">What you'll get:</h4>
                  <div className="space-y-2">
                    {currentType?.benefits?.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="Check" size={16} className="text-success" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Registration Form */}
              <div className="p-8 lg:p-12">
                <h3 className="text-2xl font-bold text-foreground mb-6">Create Your Account</h3>

                {/* Social Login */}
                <div className="space-y-3 mb-6">
                  {socialLogins?.map((social) => (
                    <Button
                      key={social?.name}
                      variant="outline"
                      fullWidth
                      iconName={social?.icon}
                      iconPosition="left"
                      className="justify-center"
                    >
                      Continue with {social?.name}
                    </Button>
                  ))}
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-card text-muted-foreground">Or continue with email</span>
                  </div>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    label="Full Name"
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData?.fullName}
                    onChange={handleInputChange}
                    required
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData?.email}
                    onChange={handleInputChange}
                    required
                  />

                  <Input
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="Create a strong password"
                    value={formData?.password}
                    onChange={handleInputChange}
                    description="Minimum 8 characters with letters and numbers"
                    required
                  />

                  <Checkbox
                    label="I agree to the Terms of Service and Privacy Policy"
                    name="agreeToTerms"
                    checked={formData?.agreeToTerms}
                    onChange={handleInputChange}
                    required
                  />

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    fullWidth
                    loading={isLoading}
                    disabled={!formData?.agreeToTerms}
                  >
                    Create Account
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary hover:underline font-medium">
                      Sign in here
                    </Link>
                  </p>
                </div>

                {/* Trust Indicators */}
                <div className="mt-8 pt-6 border-t border-border">
                  <div className="flex items-center justify-center space-x-6 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Shield" size={14} />
                      <span>SSL Secured</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Lock" size={14} />
                      <span>Privacy Protected</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Check" size={14} />
                      <span>GDPR Compliant</span>
                    </div>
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

export default QuickRegistration;