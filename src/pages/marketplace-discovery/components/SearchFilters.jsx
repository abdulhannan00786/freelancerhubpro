import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SearchFilters = ({ filters, onFiltersChange, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const skillCategories = [
    { value: 'web-development', label: 'Web Development' },
    { value: 'mobile-development', label: 'Mobile Development' },
    { value: 'design', label: 'Design & Creative' },
    { value: 'writing', label: 'Writing & Content' },
    { value: 'marketing', label: 'Digital Marketing' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'consulting', label: 'Business Consulting' },
    { value: 'translation', label: 'Translation' }
  ];

  const experienceLevels = [
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'intermediate', label: 'Intermediate (2-5 years)' },
    { value: 'expert', label: 'Expert (5+ years)' }
  ];

  const availabilityOptions = [
    { value: 'full-time', label: 'Full-time (40+ hrs/week)' },
    { value: 'part-time', label: 'Part-time (20-40 hrs/week)' },
    { value: 'project-based', label: 'Project-based' },
    { value: 'hourly', label: 'Hourly' }
  ];

  const locationOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'in', label: 'India' },
    { value: 'remote', label: 'Remote Worldwide' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleSkillToggle = (skill) => {
    const currentSkills = filters?.skills || [];
    const updatedSkills = currentSkills?.includes(skill)
      ? currentSkills?.filter(s => s !== skill)
      : [...currentSkills, skill];
    
    handleFilterChange('skills', updatedSkills);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-muted-foreground hover:text-foreground"
        >
          Clear All
        </Button>
      </div>
      {/* Search Input */}
      <div>
        <Input
          type="search"
          placeholder="Search skills, keywords, or freelancer names..."
          value={filters?.search || ''}
          onChange={(e) => handleFilterChange('search', e?.target?.value)}
          className="w-full"
        />
      </div>
      {/* Hourly Rate Range */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Hourly Rate Range
        </label>
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="number"
            placeholder="Min ($)"
            value={filters?.minRate || ''}
            onChange={(e) => handleFilterChange('minRate', e?.target?.value)}
          />
          <Input
            type="number"
            placeholder="Max ($)"
            value={filters?.maxRate || ''}
            onChange={(e) => handleFilterChange('maxRate', e?.target?.value)}
          />
        </div>
      </div>
      {/* Experience Level */}
      <div>
        <Select
          label="Experience Level"
          options={experienceLevels}
          value={filters?.experience || ''}
          onChange={(value) => handleFilterChange('experience', value)}
          placeholder="Select experience level"
        />
      </div>
      {/* Availability */}
      <div>
        <Select
          label="Availability"
          options={availabilityOptions}
          value={filters?.availability || ''}
          onChange={(value) => handleFilterChange('availability', value)}
          placeholder="Select availability"
        />
      </div>
      {/* Location */}
      <div>
        <Select
          label="Location"
          options={locationOptions}
          value={filters?.location || ''}
          onChange={(value) => handleFilterChange('location', value)}
          placeholder="Select location"
          searchable
        />
      </div>
      {/* Advanced Filters Toggle */}
      <div>
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between p-0 h-auto text-left"
        >
          <span className="text-sm font-medium text-foreground">Advanced Filters</span>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground"
          />
        </Button>
      </div>
      {/* Advanced Filters Content */}
      {isExpanded && (
        <div className="space-y-6 pt-4 border-t border-border">
          {/* Skill Categories */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Skill Categories
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {skillCategories?.map((category) => (
                <Checkbox
                  key={category?.value}
                  label={category?.label}
                  checked={(filters?.skills || [])?.includes(category?.value)}
                  onChange={() => handleSkillToggle(category?.value)}
                />
              ))}
            </div>
          </div>

          {/* Project Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Project Type
            </label>
            <div className="space-y-2">
              <Checkbox
                label="Fixed Price Projects"
                checked={filters?.fixedPrice || false}
                onChange={(e) => handleFilterChange('fixedPrice', e?.target?.checked)}
              />
              <Checkbox
                label="Hourly Projects"
                checked={filters?.hourlyProjects || false}
                onChange={(e) => handleFilterChange('hourlyProjects', e?.target?.checked)}
              />
              <Checkbox
                label="Long-term Contracts"
                checked={filters?.longTerm || false}
                onChange={(e) => handleFilterChange('longTerm', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Verification Status */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Verification Status
            </label>
            <div className="space-y-2">
              <Checkbox
                label="Identity Verified"
                checked={filters?.identityVerified || false}
                onChange={(e) => handleFilterChange('identityVerified', e?.target?.checked)}
              />
              <Checkbox
                label="Payment Verified"
                checked={filters?.paymentVerified || false}
                onChange={(e) => handleFilterChange('paymentVerified', e?.target?.checked)}
              />
              <Checkbox
                label="Skill Tested"
                checked={filters?.skillTested || false}
                onChange={(e) => handleFilterChange('skillTested', e?.target?.checked)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;