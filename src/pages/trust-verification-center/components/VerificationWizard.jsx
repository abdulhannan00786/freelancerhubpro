import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const VerificationWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      address: ''
    },
    documents: {
      idDocument: null,
      proofOfAddress: null,
      professionalCertificate: null
    },
    agreements: {
      termsAccepted: false,
      privacyAccepted: false,
      backgroundCheckConsent: false
    }
  });

  const steps = [
    { id: 1, title: 'Personal Information', icon: 'User', description: 'Basic identity details' },
    { id: 2, title: 'Document Upload', icon: 'Upload', description: 'Identity verification documents' },
    { id: 3, title: 'Skill Assessment', icon: 'Award', description: 'Professional skill verification' },
    { id: 4, title: 'Background Check', icon: 'Shield', description: 'Enhanced security verification' },
    { id: 5, title: 'Review & Submit', icon: 'CheckCircle', description: 'Final verification review' }
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev?.[section],
        [field]: value
      }
    }));
  };

  const handleFileUpload = (field, file) => {
    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev?.documents,
        [field]: file
      }
    }));
  };

  const nextStep = () => {
    if (currentStep < steps?.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                type="text"
                placeholder="Enter your full legal name"
                value={formData?.personalInfo?.fullName}
                onChange={(e) => handleInputChange('personalInfo', 'fullName', e?.target?.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="your.email@example.com"
                value={formData?.personalInfo?.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e?.target?.value)}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData?.personalInfo?.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e?.target?.value)}
                required
              />
              <Input
                label="Date of Birth"
                type="date"
                value={formData?.personalInfo?.dateOfBirth}
                onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e?.target?.value)}
                required
              />
            </div>
            <Input
              label="Address"
              type="text"
              placeholder="Enter your complete address"
              value={formData?.personalInfo?.address}
              onChange={(e) => handleInputChange('personalInfo', 'address', e?.target?.value)}
              required
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-foreground">
                  Government ID Document *
                </label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-smooth">
                  <Icon name="Upload" size={32} className="mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Upload passport, driver's license, or national ID
                  </p>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => handleFileUpload('idDocument', e?.target?.files?.[0])}
                    className="hidden"
                    id="id-document"
                  />
                  <label htmlFor="id-document">
                    <Button variant="outline" size="sm" asChild>
                      <span>Choose File</span>
                    </Button>
                  </label>
                  {formData?.documents?.idDocument && (
                    <p className="text-xs text-success mt-2">
                      ✓ {formData?.documents?.idDocument?.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-foreground">
                  Proof of Address *
                </label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-smooth">
                  <Icon name="FileText" size={32} className="mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Upload utility bill or bank statement
                  </p>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => handleFileUpload('proofOfAddress', e?.target?.files?.[0])}
                    className="hidden"
                    id="proof-address"
                  />
                  <label htmlFor="proof-address">
                    <Button variant="outline" size="sm" asChild>
                      <span>Choose File</span>
                    </Button>
                  </label>
                  {formData?.documents?.proofOfAddress && (
                    <p className="text-xs text-success mt-2">
                      ✓ {formData?.documents?.proofOfAddress?.name}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-foreground">
                Professional Certificate (Optional)
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-smooth">
                <Icon name="Award" size={32} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground mb-2">
                  Upload relevant professional certifications or degrees
                </p>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => handleFileUpload('professionalCertificate', e?.target?.files?.[0])}
                  className="hidden"
                  id="professional-cert"
                />
                <label htmlFor="professional-cert">
                  <Button variant="outline" size="sm" asChild>
                    <span>Choose File</span>
                  </Button>
                </label>
                {formData?.documents?.professionalCertificate && (
                  <p className="text-xs text-success mt-2">
                    ✓ {formData?.documents?.professionalCertificate?.name}
                  </p>
                )}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Icon name="Award" size={48} className="mx-auto text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Skill Assessment</h3>
              <p className="text-muted-foreground">
                Complete skill tests to verify your professional expertise
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Code" size={24} className="text-primary" />
                  <h4 className="font-semibold text-foreground">Technical Skills</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Programming languages, frameworks, and technical competencies
                </p>
                <Button variant="outline" fullWidth>
                  Start Technical Assessment
                </Button>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Users" size={24} className="text-primary" />
                  <h4 className="font-semibold text-foreground">Soft Skills</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Communication, leadership, and interpersonal abilities
                </p>
                <Button variant="outline" fullWidth>
                  Start Soft Skills Test
                </Button>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Briefcase" size={24} className="text-primary" />
                  <h4 className="font-semibold text-foreground">Industry Knowledge</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Domain-specific expertise and industry best practices
                </p>
                <Button variant="outline" fullWidth>
                  Start Industry Test
                </Button>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Globe" size={24} className="text-primary" />
                  <h4 className="font-semibold text-foreground">Language Proficiency</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  English and other language communication skills
                </p>
                <Button variant="outline" fullWidth>
                  Start Language Test
                </Button>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Icon name="Shield" size={48} className="mx-auto text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Background Check</h3>
              <p className="text-muted-foreground">
                Enhanced verification for premium trust level
              </p>
            </div>
            <div className="bg-muted rounded-lg p-6 mb-6">
              <h4 className="font-semibold text-foreground mb-3">What's Included:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm text-foreground">Criminal background check</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm text-foreground">Employment history verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm text-foreground">Education verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm text-foreground">Professional references</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <Checkbox
                label="I consent to a comprehensive background check"
                description="This includes criminal history, employment verification, and education checks"
                checked={formData?.agreements?.backgroundCheckConsent}
                onChange={(e) => handleInputChange('agreements', 'backgroundCheckConsent', e?.target?.checked)}
                required
              />

              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Icon name="Info" size={20} className="text-primary mt-0.5" />
                  <div>
                    <h5 className="font-medium text-foreground mb-1">Processing Time</h5>
                    <p className="text-sm text-muted-foreground">
                      Background checks typically take 3-5 business days to complete. 
                      You'll receive email updates on the progress.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Icon name="CheckCircle" size={48} className="mx-auto text-success mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Review & Submit</h3>
              <p className="text-muted-foreground">
                Please review your information before submitting
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h4 className="font-semibold text-foreground mb-4">Personal Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Name:</span>
                    <span className="ml-2 text-foreground">{formData?.personalInfo?.fullName || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <span className="ml-2 text-foreground">{formData?.personalInfo?.email || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <span className="ml-2 text-foreground">{formData?.personalInfo?.phone || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date of Birth:</span>
                    <span className="ml-2 text-foreground">{formData?.personalInfo?.dateOfBirth || 'Not provided'}</span>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h4 className="font-semibold text-foreground mb-4">Documents Uploaded</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Icon name={formData?.documents?.idDocument ? "CheckCircle" : "XCircle"} 
                          size={16} 
                          className={formData?.documents?.idDocument ? "text-success" : "text-error"} />
                    <span className="text-foreground">Government ID Document</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name={formData?.documents?.proofOfAddress ? "CheckCircle" : "XCircle"} 
                          size={16} 
                          className={formData?.documents?.proofOfAddress ? "text-success" : "text-error"} />
                    <span className="text-foreground">Proof of Address</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name={formData?.documents?.professionalCertificate ? "CheckCircle" : "XCircle"} 
                          size={16} 
                          className={formData?.documents?.professionalCertificate ? "text-success" : "text-muted-foreground"} />
                    <span className="text-foreground">Professional Certificate (Optional)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Checkbox
                  label="I agree to the Terms of Service"
                  checked={formData?.agreements?.termsAccepted}
                  onChange={(e) => handleInputChange('agreements', 'termsAccepted', e?.target?.checked)}
                  required
                />
                <Checkbox
                  label="I agree to the Privacy Policy"
                  checked={formData?.agreements?.privacyAccepted}
                  onChange={(e) => handleInputChange('agreements', 'privacyAccepted', e?.target?.checked)}
                  required
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps?.map((step, index) => (
            <div key={step?.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-smooth ${
                currentStep >= step?.id 
                  ? 'bg-primary border-primary text-primary-foreground' 
                  : 'border-border text-muted-foreground'
              }`}>
                {currentStep > step?.id ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <Icon name={step?.icon} size={16} />
                )}
              </div>
              {index < steps?.length - 1 && (
                <div className={`w-full h-0.5 mx-4 transition-smooth ${
                  currentStep > step?.id ? 'bg-primary' : 'bg-border'
                }`} />
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {steps?.[currentStep - 1]?.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {steps?.[currentStep - 1]?.description}
          </p>
        </div>
      </div>
      {/* Step Content */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        {renderStepContent()}
      </div>
      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={prevStep}
          disabled={currentStep === 1}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>
        
        <div className="text-sm text-muted-foreground self-center">
          Step {currentStep} of {steps?.length}
        </div>
        
        {currentStep < steps?.length ? (
          <Button 
            variant="default" 
            onClick={nextStep}
            iconName="ChevronRight"
            iconPosition="right"
          >
            Next
          </Button>
        ) : (
          <Button 
            variant="success" 
            iconName="Send"
            iconPosition="right"
          >
            Submit Application
          </Button>
        )}
      </div>
    </div>
  );
};

export default VerificationWizard;