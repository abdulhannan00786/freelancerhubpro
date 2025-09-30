import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchFilters from './components/SearchFilters';
import SearchResults from './components/SearchResults';
import SavedSearches from './components/SavedSearches';
import MapView from './components/MapView';

const MarketplaceDiscovery = () => {
  const [searchType, setSearchType] = useState('freelancers'); // 'freelancers' or 'projects'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSavedSearches, setShowSavedSearches] = useState(false);
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);

  // Mock data for freelancers
  const mockFreelancers = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Full-Stack React Developer",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 4.9,
      reviewCount: 127,
      description: `Experienced full-stack developer specializing in React, Node.js, and modern web technologies.\nI help businesses build scalable web applications with clean, maintainable code.\nOver 5 years of experience working with startups and enterprise clients.`,
      skills: ["React", "Node.js", "TypeScript", "MongoDB", "AWS", "GraphQL"],
      hourlyRate: 85,
      completedJobs: 156,
      successRate: 98,
      location: "San Francisco, CA",
      availability: "available",
      isOnline: true,
      isSaved: false,
      verifications: ["Identity", "Payment"],
      portfolioImages: [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=150&fit=crop",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&h=150&fit=crop",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=200&h=150&fit=crop"
      ]
    },
    {
      id: 2,
      name: "Marcus Johnson",
      title: "UI/UX Designer & Brand Strategist",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 4.8,
      reviewCount: 89,
      description: `Creative designer with a passion for user-centered design and brand storytelling.\nI create intuitive interfaces and compelling visual identities that drive engagement.\nSpecializing in SaaS products and e-commerce platforms.`,
      skills: ["UI Design", "UX Research", "Figma", "Adobe Creative Suite", "Prototyping", "Branding"],
      hourlyRate: 75,
      completedJobs: 94,
      successRate: 96,
      location: "New York, NY",
      availability: "busy",
      isOnline: false,
      isSaved: true,
      verifications: ["Identity", "Skill Test"],
      portfolioImages: [
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=150&fit=crop",
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=200&h=150&fit=crop"
      ]
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      title: "Content Marketing Specialist",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 4.7,
      reviewCount: 203,
      description: `Strategic content marketer helping B2B companies grow through compelling storytelling.\nExpert in content strategy, SEO optimization, and conversion-focused copywriting.\nProven track record of increasing organic traffic by 300%+ for clients.`,
      skills: ["Content Strategy", "SEO", "Copywriting", "Email Marketing", "Analytics", "Social Media"],
      hourlyRate: 65,
      completedJobs: 278,
      successRate: 94,
      location: "Austin, TX",
      availability: "available",
      isOnline: true,
      isSaved: false,
      verifications: ["Identity", "Payment", "Skill Test"],
      portfolioImages: [
        "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=200&h=150&fit=crop"
      ]
    },
    {
      id: 4,
      name: "David Kim",
      title: "Mobile App Developer (iOS/Android)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 4.9,
      reviewCount: 156,
      description: `Native and cross-platform mobile developer with 6+ years of experience.\nSpecializing in React Native, Swift, and Kotlin for high-performance mobile applications.\nHelped launch 20+ apps with millions of downloads.`,
      skills: ["React Native", "Swift", "Kotlin", "Flutter", "Firebase", "App Store Optimization"],
      hourlyRate: 95,
      completedJobs: 87,
      successRate: 99,
      location: "Seattle, WA",
      availability: "available",
      isOnline: true,
      isSaved: false,
      verifications: ["Identity", "Payment"],
      portfolioImages: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&h=150&fit=crop",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&h=150&fit=crop"
      ]
    }
  ];

  // Mock data for projects
  const mockProjects = [
    {
      id: 1,
      title: "E-commerce Platform Development",
      description: `We're looking for an experienced full-stack developer to build a modern e-commerce platform.\nThe project includes user authentication, payment processing, inventory management, and admin dashboard.\nMust have experience with React, Node.js, and payment gateways like Stripe.`,
      type: "fixed",
      budget: 15000,
      duration: "3-4 months",
      urgency: "medium",
      location: "Remote",
      postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      skillsRequired: ["React", "Node.js", "MongoDB", "Stripe", "AWS", "REST APIs"],
      proposalsCount: 12,
      clientRating: 4.8,
      clientJobsPosted: 15,
      clientTotalSpent: 85,
      clientVerifications: ["Payment", "Identity"],
      isSaved: false
    },
    {
      id: 2,
      title: "Mobile App UI/UX Design",
      description: `Seeking a talented UI/UX designer for a fitness tracking mobile app.\nNeed complete user experience design including wireframes, prototypes, and final designs.\nMust have experience with mobile design patterns and accessibility guidelines.`,
      type: "fixed",
      budget: 8000,
      duration: "6-8 weeks",
      urgency: "urgent",
      location: "Remote",
      postedDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
      skillsRequired: ["UI Design", "UX Design", "Figma", "Prototyping", "Mobile Design", "User Research"],
      proposalsCount: 8,
      clientRating: 4.9,
      clientJobsPosted: 7,
      clientTotalSpent: 45,
      clientVerifications: ["Payment", "Identity", "Phone"],
      isSaved: true
    },
    {
      id: 3,
      title: "Content Marketing Campaign",
      description: `Looking for a content marketing expert to develop and execute a 6-month content strategy.\nIncludes blog posts, social media content, email campaigns, and SEO optimization.\nTarget audience is B2B SaaS companies in the healthcare sector.`,
      type: "hourly",
      hourlyRate: 50,
      duration: "6 months",
      urgency: "low",
      location: "Remote",
      postedDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
      skillsRequired: ["Content Marketing", "SEO", "Social Media", "Email Marketing", "Analytics", "B2B Marketing"],
      proposalsCount: 23,
      clientRating: 4.6,
      clientJobsPosted: 12,
      clientTotalSpent: 120,
      clientVerifications: ["Payment"],
      isSaved: false
    },
    {
      id: 4,
      title: "React Native App Development",
      description: `Need an experienced React Native developer to build a cross-platform mobile app.\nApp will include real-time messaging, push notifications, and offline functionality.\nMust have experience with Firebase and app store deployment.`,
      type: "contract",
      budget: 25000,
      duration: "4-5 months",
      urgency: "medium",
      location: "Remote",
      postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      skillsRequired: ["React Native", "Firebase", "Push Notifications", "Offline Storage", "App Store", "Google Play"],
      proposalsCount: 6,
      clientRating: 4.7,
      clientJobsPosted: 3,
      clientTotalSpent: 75,
      clientVerifications: ["Payment", "Identity"],
      isSaved: false
    }
  ];

  // Mock saved searches
  const [savedSearches, setSavedSearches] = useState([
    {
      id: 1,
      name: "React Developers in NYC",
      type: "freelancers",
      query: "React developer",
      resultsCount: 156,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      hasAlert: true
    },
    {
      id: 2,
      name: "UI/UX Design Projects",
      type: "projects",
      query: "UI UX design",
      resultsCount: 89,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      hasAlert: false
    }
  ]);

  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Simulate search and filtering
  useEffect(() => {
    setLoading(true);
    
    setTimeout(() => {
      const data = searchType === 'freelancers' ? mockFreelancers : mockProjects;
      let filteredResults = [...data];

      // Apply search query filter
      if (searchQuery) {
        filteredResults = filteredResults?.filter(item => {
          if (searchType === 'freelancers') {
            return item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                   item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                   item?.skills?.some(skill => skill?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
          } else {
            return item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                   item?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                   item?.skillsRequired?.some(skill => skill?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
          }
        });
      }

      // Apply other filters
      if (filters?.minRate && searchType === 'freelancers') {
        filteredResults = filteredResults?.filter(item => item?.hourlyRate >= parseInt(filters?.minRate));
      }
      if (filters?.maxRate && searchType === 'freelancers') {
        filteredResults = filteredResults?.filter(item => item?.hourlyRate <= parseInt(filters?.maxRate));
      }
      if (filters?.experience) {
        // Mock experience filtering
        filteredResults = filteredResults?.filter(item => {
          if (searchType === 'freelancers') {
            const jobCount = item?.completedJobs;
            switch (filters?.experience) {
              case 'entry': return jobCount < 50;
              case 'intermediate': return jobCount >= 50 && jobCount < 150;
              case 'expert': return jobCount >= 150;
              default: return true;
            }
          }
          return true;
        });
      }

      setResults(filteredResults);
      setTotalResults(filteredResults?.length);
      setTotalPages(Math.ceil(filteredResults?.length / 10));
      setLoading(false);
    }, 1000);
  }, [searchType, searchQuery, filters, sortBy]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContact = (freelancerId) => {
    console.log('Contact freelancer:', freelancerId);
    // Implement contact functionality
  };

  const handleSaveProfile = (freelancerId) => {
    console.log('Save profile:', freelancerId);
    // Implement save profile functionality
  };

  const handleViewProfile = (freelancerId) => {
    console.log('View profile:', freelancerId);
    // Navigate to profile page
  };

  const handleApply = (projectId) => {
    console.log('Apply to project:', projectId);
    // Implement apply functionality
  };

  const handleSaveProject = (projectId) => {
    console.log('Save project:', projectId);
    // Implement save project functionality
  };

  const handleViewProject = (projectId) => {
    console.log('View project:', projectId);
    // Navigate to project details page
  };

  const handleLoadSearch = (search) => {
    if (search?.query) {
      setSearchQuery(search?.query);
    }
    if (search?.type) {
      setSearchType(search?.type);
    }
    setShowSavedSearches(false);
  };

  const handleDeleteSearch = (searchId) => {
    setSavedSearches(prev => prev?.filter(s => s?.id !== searchId));
  };

  const handleCreateAlert = (alertData) => {
    console.log('Create alert:', alertData);
    // Implement alert creation
  };

  const handleFreelancerSelect = (freelancer) => {
    setSelectedFreelancer(freelancer);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Discover Top Talent & Projects
              </h1>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                AI-powered matching connects you with the perfect freelancers and opportunities worldwide
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg p-2 shadow-elevated">
                <div className="flex flex-col lg:flex-row gap-2">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Search for freelancers, skills, or projects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e?.target?.value)}
                      onKeyPress={(e) => e?.key === 'Enter' && handleSearch(searchQuery)}
                      className="w-full px-4 py-3 text-foreground placeholder-muted-foreground border-0 focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <select
                      value={searchType}
                      onChange={(e) => setSearchType(e?.target?.value)}
                      className="px-4 py-3 bg-muted text-foreground rounded-md border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="freelancers">Freelancers</option>
                      <option value="projects">Projects</option>
                    </select>
                    <Button
                      variant="default"
                      onClick={() => handleSearch(searchQuery)}
                      className="px-6 py-3"
                    >
                      <Icon name="Search" size={20} className="mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 text-center">
              <div>
                <div className="text-3xl font-bold">50K+</div>
                <div className="opacity-90">Active Freelancers</div>
              </div>
              <div>
                <div className="text-3xl font-bold">25K+</div>
                <div className="opacity-90">Projects Posted</div>
              </div>
              <div>
                <div className="text-3xl font-bold">98%</div>
                <div className="opacity-90">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold">150+</div>
                <div className="opacity-90">Countries</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-80 space-y-6">
              <SearchFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />
              
              <SavedSearches
                savedSearches={savedSearches}
                onLoadSearch={handleLoadSearch}
                onDeleteSearch={handleDeleteSearch}
                onCreateAlert={handleCreateAlert}
              />
            </div>

            {/* Main Content Area */}
            <div className="flex-1">
              {/* View Controls */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Button
                    variant={showSavedSearches ? "ghost" : "default"}
                    size="sm"
                    onClick={() => setShowSavedSearches(false)}
                  >
                    <Icon name="Search" size={16} className="mr-2" />
                    Search Results
                  </Button>
                  <Button
                    variant={showSavedSearches ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setShowSavedSearches(true)}
                  >
                    <Icon name="Bookmark" size={16} className="mr-2" />
                    Saved Searches
                  </Button>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Icon name="Grid" size={16} />
                  </Button>
                  <Button
                    variant={viewMode === 'map' ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('map')}
                    disabled={searchType !== 'freelancers'}
                  >
                    <Icon name="Map" size={16} />
                  </Button>
                </div>
              </div>

              {/* Content */}
              {viewMode === 'map' && searchType === 'freelancers' ? (
                <MapView
                  freelancers={results}
                  onFreelancerSelect={handleFreelancerSelect}
                  selectedFreelancer={selectedFreelancer}
                />
              ) : (
                <SearchResults
                  searchType={searchType}
                  results={results}
                  loading={loading}
                  totalResults={totalResults}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  onSortChange={handleSortChange}
                  sortBy={sortBy}
                  onContact={handleContact}
                  onSaveProfile={handleSaveProfile}
                  onViewProfile={handleViewProfile}
                  onApply={handleApply}
                  onSaveProject={handleSaveProject}
                  onViewProject={handleViewProject}
                />
              )}
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="bg-muted py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Trusted by Leading Companies
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join thousands of businesses that have found success through our platform
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
              {['TechCorp', 'StartupXYZ', 'GlobalInc', 'InnovateCo']?.map((company, index) => (
                <div key={index} className="text-2xl font-bold text-muted-foreground">
                  {company}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Shield" size={32} color="white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Verified Professionals</h3>
                <p className="text-muted-foreground">
                  All freelancers undergo identity verification and skill testing
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="CreditCard" size={32} color="white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Secure Payments</h3>
                <p className="text-muted-foreground">
                  Escrow protection ensures safe and timely payments for all parties
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Headphones" size={32} color="white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">24/7 Support</h3>
                <p className="text-muted-foreground">
                  Our dedicated support team is here to help you succeed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceDiscovery;