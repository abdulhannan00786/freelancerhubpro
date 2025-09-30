import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import FreelancerCard from './FreelancerCard';
import ProjectCard from './ProjectCard';

const SearchResults = ({ 
  searchType, 
  results, 
  loading, 
  totalResults, 
  currentPage, 
  totalPages,
  onPageChange,
  onSortChange,
  sortBy,
  onContact,
  onSaveProfile,
  onViewProfile,
  onApply,
  onSaveProject,
  onViewProject
}) => {
  const sortOptions = searchType === 'freelancers' 
    ? [
        { value: 'relevance', label: 'Most Relevant' },
        { value: 'rating', label: 'Highest Rated' },
        { value: 'rate-low', label: 'Lowest Rate' },
        { value: 'rate-high', label: 'Highest Rate' },
        { value: 'recent', label: 'Most Recent' }
      ]
    : [
        { value: 'relevance', label: 'Most Relevant' },
        { value: 'recent', label: 'Most Recent' },
        { value: 'budget-high', label: 'Highest Budget' },
        { value: 'budget-low', label: 'Lowest Budget' },
        { value: 'proposals', label: 'Fewest Proposals' }
      ];

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Loading skeleton */}
        {Array.from({ length: 6 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-12 h-12 bg-muted rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-3 bg-muted rounded"></div>
              <div className="h-3 bg-muted rounded w-5/6"></div>
            </div>
            <div className="flex space-x-2">
              <div className="h-6 bg-muted rounded w-16"></div>
              <div className="h-6 bg-muted rounded w-16"></div>
              <div className="h-6 bg-muted rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {searchType === 'freelancers' ? 'Freelancers' : 'Projects'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {totalResults?.toLocaleString()} results found
          </p>
        </div>
        
        {/* Sort Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e?.target?.value)}
            className="px-3 py-1 bg-card border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {sortOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Results Grid */}
      {results?.length === 0 ? (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No results found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or filters to find what you're looking for.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {results?.map((item) => (
            searchType === 'freelancers' ? (
              <FreelancerCard
                key={item?.id}
                freelancer={item}
                onContact={onContact}
                onSaveProfile={onSaveProfile}
                onViewProfile={onViewProfile}
              />
            ) : (
              <ProjectCard
                key={item?.id}
                project={item}
                onApply={onApply}
                onSaveProject={onSaveProject}
                onViewProject={onViewProject}
              />
            )
          ))}
        </div>
      )}
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 pt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <Icon name="ChevronLeft" size={16} />
            Previous
          </Button>
          
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = index + 1;
              } else if (currentPage <= 3) {
                pageNumber = index + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + index;
              } else {
                pageNumber = currentPage - 2 + index;
              }

              return (
                <Button
                  key={pageNumber}
                  variant={currentPage === pageNumber ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onPageChange(pageNumber)}
                  className="w-8 h-8 p-0"
                >
                  {pageNumber}
                </Button>
              );
            })}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;