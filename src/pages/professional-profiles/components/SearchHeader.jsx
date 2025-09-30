import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SearchHeader = ({ 
  searchQuery, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange,
  totalResults,
  isLoading 
}) => {
  const [isAdvancedSearch, setIsAdvancedSearch] = useState(false);

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant', icon: 'Target' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'TrendingUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'TrendingDown' },
    { value: 'experience', label: 'Most Experienced', icon: 'Award' }
  ];

  const viewModes = [
    { value: 'grid', icon: 'Grid3X3', label: 'Grid View' },
    { value: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      {/* Main Search Bar */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Icon name="Search" size={20} className="text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search freelancers by skills, name, or expertise..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-10 pr-4"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setIsAdvancedSearch(!isAdvancedSearch)}
            iconName="Settings"
            iconPosition="left"
          >
            Advanced
          </Button>
          <Button
            variant="default"
            iconName="Search"
            iconPosition="left"
          >
            Search
          </Button>
        </div>
      </div>
      {/* Advanced Search Options */}
      {isAdvancedSearch && (
        <div className="p-4 bg-muted/30 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Minimum Rating"
              type="number"
              placeholder="4.5"
              min="1"
              max="5"
              step="0.1"
            />
            <Input
              label="Max Hourly Rate"
              type="number"
              placeholder="100"
              min="0"
            />
            <Input
              label="Location"
              type="text"
              placeholder="New York, USA"
            />
          </div>
        </div>
      )}
      {/* Results Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-sm text-muted-foreground">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Searching...</span>
              </div>
            ) : (
              <span>
                {totalResults?.toLocaleString()} freelancers found
                {searchQuery && ` for "${searchQuery}"`}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e?.target?.value)}
              className="appearance-none bg-background border border-border rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {sortOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            {viewModes?.map((mode) => (
              <button
                key={mode?.value}
                onClick={() => onViewModeChange(mode?.value)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm transition-smooth ${
                  viewMode === mode?.value
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title={mode?.label}
              >
                <Icon name={mode?.icon} size={16} />
                <span className="hidden sm:inline">{mode?.label?.split(' ')?.[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Active Filters Display */}
      <div className="px-4 pb-4">
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-muted-foreground">Quick filters:</span>
          <button className="px-2 py-1 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-smooth">
            Top Rated
          </button>
          <button className="px-2 py-1 bg-success/10 text-success rounded-full hover:bg-success/20 transition-smooth">
            Available Now
          </button>
          <button className="px-2 py-1 bg-secondary/10 text-secondary rounded-full hover:bg-secondary/20 transition-smooth">
            Verified
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;