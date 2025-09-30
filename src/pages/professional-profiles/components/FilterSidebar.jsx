import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFiltersChange, onClearFilters }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const skillCategories = [
    {
      name: "Development",
      skills: ["React", "Node.js", "Python", "JavaScript", "TypeScript", "PHP", "Java", "C++"]
    },
    {
      name: "Design",
      skills: ["UI/UX Design", "Graphic Design", "Web Design", "Logo Design", "Illustration", "Figma", "Adobe Creative Suite"]
    },
    {
      name: "Marketing",
      skills: ["Digital Marketing", "SEO", "Content Marketing", "Social Media", "Email Marketing", "PPC", "Analytics"]
    },
    {
      name: "Writing",
      skills: ["Content Writing", "Copywriting", "Technical Writing", "Blog Writing", "Creative Writing", "Editing"]
    }
  ];

  const experienceLevels = [
    { value: "entry", label: "Entry Level (0-2 years)" },
    { value: "intermediate", label: "Intermediate (2-5 years)" },
    { value: "expert", label: "Expert (5+ years)" }
  ];

  const availabilityOptions = [
    { value: "available", label: "Available Now" },
    { value: "busy", label: "Busy" },
    { value: "unavailable", label: "Unavailable" }
  ];

  const rateRanges = [
    { value: "0-25", label: "$0 - $25/hr" },
    { value: "25-50", label: "$25 - $50/hr" },
    { value: "50-100", label: "$50 - $100/hr" },
    { value: "100+", label: "$100+/hr" }
  ];

  const handleSkillChange = (skill, checked) => {
    const updatedSkills = checked
      ? [...(filters?.skills || []), skill]
      : (filters?.skills || [])?.filter(s => s !== skill);
    
    onFiltersChange({ ...filters, skills: updatedSkills });
  };

  const handleFilterChange = (key, value, checked) => {
    if (key === 'skills') {
      handleSkillChange(value, checked);
      return;
    }

    const currentValues = filters?.[key] || [];
    const updatedValues = checked
      ? [...currentValues, value]
      : currentValues?.filter(v => v !== value);
    
    onFiltersChange({ ...filters, [key]: updatedValues });
  };

  const handleRatingChange = (rating) => {
    onFiltersChange({ ...filters, minRating: rating });
  };

  const handleLocationChange = (location) => {
    onFiltersChange({ ...filters, location });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            <Icon name={isCollapsed ? "ChevronDown" : "ChevronUp"} size={16} />
          </Button>
        </div>
      </div>
      {!isCollapsed && (
        <div className="p-4 space-y-6">
          {/* Location */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Location</h4>
            <Input
              type="text"
              placeholder="Enter location..."
              value={filters?.location || ''}
              onChange={(e) => handleLocationChange(e?.target?.value)}
              className="mb-2"
            />
          </div>

          {/* Availability */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Availability</h4>
            <div className="space-y-2">
              {availabilityOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={(filters?.availability || [])?.includes(option?.value)}
                  onChange={(e) => handleFilterChange('availability', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Hourly Rate */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Hourly Rate</h4>
            <div className="space-y-2">
              {rateRanges?.map((range) => (
                <Checkbox
                  key={range?.value}
                  label={range?.label}
                  checked={(filters?.rateRange || [])?.includes(range?.value)}
                  onChange={(e) => handleFilterChange('rateRange', range?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Experience Level */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Experience Level</h4>
            <div className="space-y-2">
              {experienceLevels?.map((level) => (
                <Checkbox
                  key={level?.value}
                  label={level?.label}
                  checked={(filters?.experience || [])?.includes(level?.value)}
                  onChange={(e) => handleFilterChange('experience', level?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Minimum Rating</h4>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1]?.map((rating) => (
                <div
                  key={rating}
                  className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer transition-smooth ${
                    filters?.minRating === rating ? 'bg-primary/10' : 'hover:bg-muted'
                  }`}
                  onClick={() => handleRatingChange(rating)}
                >
                  <div className="flex items-center space-x-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={14}
                        className={i < rating ? 'text-accent fill-current' : 'text-muted-foreground'}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">& up</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Skills</h4>
            <div className="space-y-4">
              {skillCategories?.map((category) => (
                <div key={category?.name}>
                  <h5 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    {category?.name}
                  </h5>
                  <div className="space-y-2">
                    {category?.skills?.map((skill) => (
                      <Checkbox
                        key={skill}
                        label={skill}
                        size="sm"
                        checked={(filters?.skills || [])?.includes(skill)}
                        onChange={(e) => handleSkillChange(skill, e?.target?.checked)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Status */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Verification</h4>
            <div className="space-y-2">
              <Checkbox
                label="Verified Freelancers Only"
                checked={filters?.verifiedOnly || false}
                onChange={(e) => onFiltersChange({ ...filters, verifiedOnly: e?.target?.checked })}
              />
              <Checkbox
                label="Has Portfolio"
                checked={filters?.hasPortfolio || false}
                onChange={(e) => onFiltersChange({ ...filters, hasPortfolio: e?.target?.checked })}
              />
              <Checkbox
                label="Has Testimonials"
                checked={filters?.hasTestimonials || false}
                onChange={(e) => onFiltersChange({ ...filters, hasTestimonials: e?.target?.checked })}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;