import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProfileCard from './components/ProfileCard';
import FilterSidebar from './components/FilterSidebar';
import SearchHeader from './components/SearchHeader';
import ProfileDetailModal from './components/ProfileDetailModal';
import FeaturedProfiles from './components/FeaturedProfiles';
import ProfileStats from './components/ProfileStats';

const ProfessionalProfiles = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for freelancer profiles
  const mockProfiles = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Full-Stack Developer & UI/UX Designer",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      location: "San Francisco, CA",
      rating: 4.9,
      reviewCount: 127,
      hourlyRate: 85,
      skills: ["React", "Node.js", "TypeScript", "Figma", "AWS", "MongoDB", "GraphQL", "Docker"],
      availability: "Available",
      isVerified: true,
      responseTime: "2 hours",
      completionRate: 98,
      totalProjects: 156,
      description: `Experienced full-stack developer with 8+ years of expertise in building scalable web applications. I specialize in React ecosystem, Node.js backend development, and creating intuitive user experiences. My approach combines technical excellence with design thinking to deliver solutions that not only work flawlessly but also delight users.\n\nI've successfully delivered projects for startups to Fortune 500 companies, ranging from e-commerce platforms to complex SaaS applications. I'm passionate about clean code, performance optimization, and staying current with the latest technologies.`,
      portfolio: [
        {
          title: "E-commerce Platform Redesign",
          description: "Complete redesign and development of a multi-vendor marketplace with advanced filtering and real-time chat.",
          image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
          technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
          duration: "3 months"
        },
        {
          title: "SaaS Analytics Dashboard",
          description: "Built a comprehensive analytics dashboard with real-time data visualization and custom reporting.",
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
          technologies: ["React", "D3.js", "Python", "PostgreSQL"],
          duration: "2 months"
        }
      ],
      testimonials: [
        {
          clientName: "Michael Rodriguez",
          clientTitle: "CTO, TechStart Inc.",
          clientAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "2 weeks ago",
          content: "Sarah exceeded all expectations. Her technical skills are outstanding, but what really sets her apart is her ability to understand business requirements and translate them into elegant solutions. The project was delivered on time and the code quality was exceptional.",
          projectTitle: "Customer Portal Development"
        },
        {
          clientName: "Lisa Wang",
          clientTitle: "Product Manager, InnovateCorp",
          clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "1 month ago",
          content: "Working with Sarah was a game-changer for our project. She brought fresh ideas and implemented features we didn\'t even know we needed. Her communication throughout the project was excellent.",
          projectTitle: "Mobile App Backend API"
        }
      ],
      certifications: [
        { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2023" },
        { name: "Google UX Design Certificate", issuer: "Google", year: "2022" },
        { name: "React Developer Certification", issuer: "Meta", year: "2022" }
      ],
      languages: [
        { name: "English", level: "Native" },
        { name: "Mandarin", level: "Fluent" },
        { name: "Spanish", level: "Conversational" }
      ],
      education: [
        { degree: "M.S. Computer Science", institution: "Stanford University", year: "2018" },
        { degree: "B.S. Software Engineering", institution: "UC Berkeley", year: "2016" }
      ],
      workHistory: [
        {
          position: "Senior Full-Stack Developer",
          company: "Google",
          duration: "2020 - 2023",
          description: "Led development of internal tools and customer-facing applications using React, Node.js, and Google Cloud Platform."
        },
        {
          position: "Frontend Developer",
          company: "Airbnb",
          duration: "2018 - 2020",
          description: "Developed and maintained user interfaces for booking platform, focusing on performance optimization and accessibility."
        }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com/in/sarahchen",
        github: "https://github.com/sarahchen",
        website: "https://sarahchen.dev"
      }
    },
    {
      id: 2,
      name: "David Thompson",
      title: "Digital Marketing Strategist & SEO Expert",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      location: "Austin, TX",
      rating: 4.8,
      reviewCount: 89,
      hourlyRate: 65,
      skills: ["SEO", "Google Ads", "Content Marketing", "Analytics", "Social Media", "Email Marketing"],
      availability: "Available",
      isVerified: true,
      responseTime: "1 hour",
      completionRate: 96,
      totalProjects: 134,
      description: `Digital marketing strategist with 6+ years of experience helping businesses grow their online presence and drive measurable results. I specialize in SEO, paid advertising, and content marketing strategies that deliver ROI.\n\nMy data-driven approach has helped clients increase organic traffic by 300%+ and improve conversion rates significantly. I stay ahead of algorithm changes and industry trends to ensure your marketing efforts remain effective.`,
      portfolio: [
        {
          title: "E-commerce SEO Campaign",
          description: "Increased organic traffic by 400% and revenue by 250% for an online retailer through comprehensive SEO strategy.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
          technologies: ["SEO", "Google Analytics", "Search Console", "Ahrefs"],
          duration: "6 months"
        }
      ],
      testimonials: [
        {
          clientName: "Jennifer Adams",
          clientTitle: "Marketing Director, RetailCorp",
          clientAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "3 weeks ago",
          content: "David transformed our digital marketing strategy. Our organic traffic increased by 350% in just 4 months, and our conversion rates improved dramatically. His insights and recommendations were spot-on.",
          projectTitle: "Complete SEO Overhaul"
        }
      ],
      certifications: [
        { name: "Google Ads Certified", issuer: "Google", year: "2023" },
        { name: "Google Analytics Certified", issuer: "Google", year: "2023" },
        { name: "HubSpot Content Marketing", issuer: "HubSpot", year: "2022" }
      ],
      languages: [
        { name: "English", level: "Native" },
        { name: "French", level: "Intermediate" }
      ],
      education: [
        { degree: "MBA Marketing", institution: "University of Texas", year: "2019" },
        { degree: "B.A. Communications", institution: "Texas A&M", year: "2017" }
      ],
      workHistory: [
        {
          position: "Digital Marketing Manager",
          company: "HubSpot",
          duration: "2021 - 2023",
          description: "Managed digital marketing campaigns for enterprise clients, focusing on lead generation and customer acquisition."
        }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com/in/davidthompson",
        website: "https://davidthompsonmarketing.com"
      }
    },
    {
      id: 3,
      name: "Maria Garcia",
      title: "Brand Designer & Creative Director",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
      location: "Barcelona, Spain",
      rating: 4.9,
      reviewCount: 156,
      hourlyRate: 75,
      skills: ["Brand Design", "Logo Design", "Adobe Creative Suite", "Figma", "Illustration", "Typography"],
      availability: "Busy",
      isVerified: true,
      responseTime: "4 hours",
      completionRate: 99,
      totalProjects: 203,
      description: `Creative director and brand designer with 10+ years of experience crafting memorable brand identities for startups and established companies. I believe great design tells a story and creates emotional connections with audiences.\n\nMy work has been featured in design publications and has helped clients increase brand recognition and customer engagement. I approach each project with strategic thinking and creative excellence.`,
      portfolio: [
        {
          title: "Tech Startup Rebrand",
          description: "Complete brand identity redesign including logo, color palette, typography, and brand guidelines for a fintech startup.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
          technologies: ["Adobe Illustrator", "Figma", "After Effects"],
          duration: "2 months"
        }
      ],
      testimonials: [
        {
          clientName: "Alex Johnson",
          clientTitle: "CEO, StartupXYZ",
          clientAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "1 week ago",
          content: "Maria's creative vision transformed our brand completely. The new identity perfectly captures our company's values and has significantly improved our market presence. Highly recommended!",
          projectTitle: "Complete Brand Identity"
        }
      ],
      certifications: [
        { name: "Adobe Certified Expert", issuer: "Adobe", year: "2023" },
        { name: "Brand Strategy Certificate", issuer: "Brand Institute", year: "2022" }
      ],
      languages: [
        { name: "Spanish", level: "Native" },
        { name: "English", level: "Fluent" },
        { name: "French", level: "Intermediate" }
      ],
      education: [
        { degree: "M.A. Graphic Design", institution: "Elisava Barcelona", year: "2015" },
        { degree: "B.F.A. Visual Arts", institution: "Universidad Complutense", year: "2013" }
      ],
      workHistory: [
        {
          position: "Creative Director",
          company: "Pentagram",
          duration: "2019 - 2022",
          description: "Led creative teams in developing brand identities and marketing materials for international clients."
        }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com/in/mariagarcia",
        website: "https://mariagarcia.design"
      }
    },
    {
      id: 4,
      name: "James Wilson",
      title: "Mobile App Developer (iOS & Android)",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      location: "London, UK",
      rating: 4.7,
      reviewCount: 73,
      hourlyRate: 90,
      skills: ["Swift", "Kotlin", "React Native", "Flutter", "iOS", "Android", "Firebase"],
      availability: "Available",
      isVerified: true,
      responseTime: "3 hours",
      completionRate: 94,
      totalProjects: 87,
      description: `Mobile app developer specializing in native iOS and Android development with 7+ years of experience. I create high-performance, user-friendly mobile applications that deliver exceptional user experiences.\n\nI've published over 50 apps on both App Store and Google Play, with several reaching top rankings in their categories. My expertise includes complex integrations, performance optimization, and following platform-specific design guidelines.`,
      portfolio: [
        {
          title: "Fitness Tracking App",
          description: "Native iOS app with HealthKit integration, custom workout plans, and social features. Featured by Apple in 'New Apps We Love'.",
          image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
          technologies: ["Swift", "HealthKit", "Core Data", "CloudKit"],
          duration: "4 months"
        }
      ],
      testimonials: [
        {
          clientName: "Emma Thompson",
          clientTitle: "Product Manager, FitnessCorp",
          clientAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "2 weeks ago",
          content: "James delivered an outstanding mobile app that exceeded our expectations. His attention to detail and understanding of mobile UX principles resulted in an app that users love. The project was completed on time and within budget.",
          projectTitle: "Fitness Mobile App"
        }
      ],
      certifications: [
        { name: "iOS App Development", issuer: "Apple", year: "2023" },
        { name: "Android Developer Certification", issuer: "Google", year: "2022" }
      ],
      languages: [
        { name: "English", level: "Native" },
        { name: "German", level: "Intermediate" }
      ],
      education: [
        { degree: "B.S. Computer Science", institution: "Imperial College London", year: "2017" }
      ],
      workHistory: [
        {
          position: "Senior Mobile Developer",
          company: "Spotify",
          duration: "2020 - 2023",
          description: "Developed and maintained iOS and Android applications for millions of users worldwide."
        }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com/in/jameswilson",
        github: "https://github.com/jameswilson"
      }
    },
    {
      id: 5,
      name: "Priya Patel",
      title: "Data Scientist & Machine Learning Engineer",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
      location: "Toronto, Canada",
      rating: 4.8,
      reviewCount: 94,
      hourlyRate: 95,
      skills: ["Python", "Machine Learning", "TensorFlow", "PyTorch", "SQL", "AWS", "Data Analysis"],
      availability: "Available",
      isVerified: true,
      responseTime: "2 hours",
      completionRate: 97,
      totalProjects: 112,
      description: `Data scientist and ML engineer with 8+ years of experience turning data into actionable insights and building intelligent systems. I specialize in predictive modeling, natural language processing, and computer vision applications.\n\nI've helped companies optimize operations, improve customer experiences, and make data-driven decisions that resulted in millions in cost savings and revenue growth. My approach combines statistical rigor with practical business applications.`,
      portfolio: [
        {
          title: "Customer Churn Prediction Model",
          description: "Built ML model that reduced customer churn by 35% for a SaaS company, saving $2M annually in revenue.",
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
          technologies: ["Python", "Scikit-learn", "XGBoost", "AWS SageMaker"],
          duration: "3 months"
        }
      ],
      testimonials: [
        {
          clientName: "Robert Chen",
          clientTitle: "VP of Analytics, DataCorp",
          clientAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "1 month ago",
          content: "Priya's expertise in machine learning is exceptional. She built a predictive model that significantly improved our business outcomes. Her ability to explain complex concepts in simple terms made collaboration seamless.",
          projectTitle: "Predictive Analytics Platform"
        }
      ],
      certifications: [
        { name: "AWS Machine Learning Specialty", issuer: "Amazon", year: "2023" },
        { name: "TensorFlow Developer Certificate", issuer: "Google", year: "2022" }
      ],
      languages: [
        { name: "English", level: "Fluent" },
        { name: "Hindi", level: "Native" },
        { name: "Gujarati", level: "Native" }
      ],
      education: [
        { degree: "Ph.D. Data Science", institution: "University of Toronto", year: "2018" },
        { degree: "M.S. Statistics", institution: "University of Waterloo", year: "2015" }
      ],
      workHistory: [
        {
          position: "Senior Data Scientist",
          company: "Shopify",
          duration: "2019 - 2023",
          description: "Led data science initiatives for merchant growth and fraud detection systems."
        }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com/in/priyapatel",
        github: "https://github.com/priyapatel"
      }
    },
    {
      id: 6,
      name: "Ahmed Hassan",
      title: "DevOps Engineer & Cloud Architect",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
      location: "Dubai, UAE",
      rating: 4.9,
      reviewCount: 67,
      hourlyRate: 80,
      skills: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins", "Python", "Linux"],
      availability: "Available",
      isVerified: true,
      responseTime: "1 hour",
      completionRate: 98,
      totalProjects: 89,
      description: `DevOps engineer and cloud architect with 9+ years of experience designing and implementing scalable, secure cloud infrastructure. I specialize in automation, containerization, and CI/CD pipelines that enable teams to deploy faster and more reliably.\n\nI've helped companies migrate to cloud, reduce infrastructure costs by 40%+, and improve deployment frequency from monthly to daily releases. My expertise spans multiple cloud platforms with deep knowledge of security best practices.`,
      portfolio: [
        {
          title: "Cloud Migration & Optimization",
          description: "Migrated legacy infrastructure to AWS, reducing costs by 45% and improving performance by 60% for a fintech company.",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
          technologies: ["AWS", "Terraform", "Docker", "Kubernetes"],
          duration: "4 months"
        }
      ],
      testimonials: [
        {
          clientName: "Sarah Mitchell",
          clientTitle: "CTO, FinTechStart",
          clientAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
          rating: 5,
          date: "3 weeks ago",
          content: "Ahmed's expertise in cloud architecture is outstanding. He successfully migrated our entire infrastructure to AWS with zero downtime and significant cost savings. His proactive approach to security and monitoring gives us peace of mind.",projectTitle: "AWS Cloud Migration"
        }
      ],
      certifications: [
        { name: "AWS Solutions Architect Professional", issuer: "Amazon", year: "2023" },
        { name: "Certified Kubernetes Administrator", issuer: "CNCF", year: "2022" }
      ],
      languages: [
        { name: "Arabic", level: "Native" },
        { name: "English", level: "Fluent" },
        { name: "French", level: "Conversational" }
      ],
      education: [
        { degree: "M.S. Computer Engineering", institution: "American University of Dubai", year: "2016" }
      ],
      workHistory: [
        {
          position: "Senior DevOps Engineer",company: "Careem",duration: "2020 - 2023",description: "Led infrastructure automation and cloud optimization initiatives for ride-hailing platform."
        }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com/in/ahmedhassan",github: "https://github.com/ahmedhassan"
      }
    }
  ];

  // Mock featured profiles (subset of main profiles)
  const featuredProfiles = mockProfiles?.slice(0, 3);

  // Mock platform statistics
  const platformStats = {
    totalFreelancers: 45672,
    activeProjects: 8934,
    averageRating: 4.7,
    successRate: 96,
    totalEarnings: 127500000,
    newThisWeek: 234
  };

  // Filter profiles based on current filters and search
  const filteredProfiles = mockProfiles?.filter(profile => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      const matchesSearch = 
        profile?.name?.toLowerCase()?.includes(query) ||
        profile?.title?.toLowerCase()?.includes(query) ||
        profile?.skills?.some(skill => skill?.toLowerCase()?.includes(query)) ||
        profile?.description?.toLowerCase()?.includes(query);
      
      if (!matchesSearch) return false;
    }

    // Location filter
    if (filters?.location && !profile?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase())) {
      return false;
    }

    // Availability filter
    if (filters?.availability && filters?.availability?.length > 0) {
      const availabilityMap = {
        'available': 'Available',
        'busy': 'Busy',
        'unavailable': 'Unavailable'
      };
      const profileAvailability = availabilityMap?.[profile?.availability?.toLowerCase()] || profile?.availability;
      if (!filters?.availability?.some(a => availabilityMap?.[a] === profileAvailability)) {
        return false;
      }
    }

    // Rate range filter
    if (filters?.rateRange && filters?.rateRange?.length > 0) {
      const inRange = filters?.rateRange?.some(range => {
        const [min, max] = range?.split('-')?.map(r => r?.replace('+', ''));
        const minRate = parseInt(min);
        const maxRate = max ? parseInt(max) : Infinity;
        return profile?.hourlyRate >= minRate && profile?.hourlyRate <= maxRate;
      });
      if (!inRange) return false;
    }

    // Skills filter
    if (filters?.skills && filters?.skills?.length > 0) {
      const hasSkill = filters?.skills?.some(skill => 
        profile?.skills?.some(profileSkill => 
          profileSkill?.toLowerCase()?.includes(skill?.toLowerCase())
        )
      );
      if (!hasSkill) return false;
    }

    // Minimum rating filter
    if (filters?.minRating && profile?.rating < filters?.minRating) {
      return false;
    }

    // Verification filter
    if (filters?.verifiedOnly && !profile?.isVerified) {
      return false;
    }

    return true;
  });

  // Sort profiles
  const sortedProfiles = [...filteredProfiles]?.sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b?.rating - a?.rating;
      case 'price-low':
        return a?.hourlyRate - b?.hourlyRate;
      case 'price-high':
        return b?.hourlyRate - a?.hourlyRate;
      case 'experience':
        return b?.totalProjects - a?.totalProjects;
      case 'newest':
        return b?.id - a?.id; // Assuming higher ID means newer
      default:
        return 0; // relevance - keep original order
    }
  });

  // Pagination
  const profilesPerPage = 12;
  const totalPages = Math.ceil(sortedProfiles?.length / profilesPerPage);
  const startIndex = (currentPage - 1) * profilesPerPage;
  const paginatedProfiles = sortedProfiles?.slice(startIndex, startIndex + profilesPerPage);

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

  const handleViewProfile = (profileId) => {
    const profile = mockProfiles?.find(p => p?.id === profileId);
    setSelectedProfile(profile);
    setIsModalOpen(true);
  };

  const handleContactFreelancer = (profileId) => {
    // Mock contact functionality
    alert(`Contacting freelancer with ID: ${profileId}`);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [searchQuery, filters, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Discover Top <span className="text-primary">Professional</span> Talent
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Connect with verified freelancers who have the skills and experience to bring your projects to life. 
                From development to design, marketing to data science - find your perfect match.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button variant="default" size="lg" iconName="Search" iconPosition="left">
                  Browse Freelancers
                </Button>
                <Button variant="outline" size="lg" iconName="Play" iconPosition="left">
                  Watch How It Works
                </Button>
              </div>
            </div>

            {/* Platform Stats */}
            <ProfileStats stats={platformStats} />
          </div>
        </section>

        {/* Featured Profiles */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FeaturedProfiles
              profiles={featuredProfiles}
              onViewProfile={handleViewProfile}
              onContactFreelancer={handleContactFreelancer}
            />
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search Header */}
            <div className="mb-8">
              <SearchHeader
                searchQuery={searchQuery}
                onSearchChange={handleSearch}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                totalResults={filteredProfiles?.length}
                isLoading={isLoading}
              />
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                <FilterSidebar
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  onClearFilters={handleClearFilters}
                />
              </div>

              {/* Mobile Filter Toggle */}
              <div className="lg:hidden">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  iconName="Filter"
                  iconPosition="left"
                  fullWidth
                >
                  {showFilters ? 'Hide Filters' : 'Show Filters'}
                </Button>
              </div>

              {/* Profiles Grid */}
              <div className="flex-1">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[...Array(6)]?.map((_, index) => (
                      <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="w-16 h-16 bg-muted rounded-full"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-muted rounded mb-2"></div>
                            <div className="h-3 bg-muted rounded w-2/3 mb-2"></div>
                            <div className="h-3 bg-muted rounded w-1/2"></div>
                          </div>
                        </div>
                        <div className="h-3 bg-muted rounded mb-2"></div>
                        <div className="h-3 bg-muted rounded mb-4"></div>
                        <div className="flex space-x-2 mb-4">
                          <div className="h-6 bg-muted rounded-full w-16"></div>
                          <div className="h-6 bg-muted rounded-full w-20"></div>
                          <div className="h-6 bg-muted rounded-full w-14"></div>
                        </div>
                        <div className="flex space-x-3">
                          <div className="h-8 bg-muted rounded flex-1"></div>
                          <div className="h-8 bg-muted rounded flex-1"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : paginatedProfiles?.length > 0 ? (
                  <>
                    <div className={`grid gap-6 ${
                      viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' :'grid-cols-1'
                    }`}>
                      {paginatedProfiles?.map((profile) => (
                        <ProfileCard
                          key={profile?.id}
                          profile={profile}
                          onViewProfile={handleViewProfile}
                          onContactFreelancer={handleContactFreelancer}
                        />
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="mt-12 flex items-center justify-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={currentPage === 1}
                          onClick={() => handlePageChange(currentPage - 1)}
                          iconName="ChevronLeft"
                        >
                          Previous
                        </Button>
                        
                        <div className="flex items-center space-x-1">
                          {[...Array(Math.min(5, totalPages))]?.map((_, index) => {
                            const page = index + 1;
                            return (
                              <Button
                                key={page}
                                variant={currentPage === page ? "default" : "ghost"}
                                size="sm"
                                onClick={() => handlePageChange(page)}
                              >
                                {page}
                              </Button>
                            );
                          })}
                          {totalPages > 5 && (
                            <>
                              <span className="px-2 text-muted-foreground">...</span>
                              <Button
                                variant={currentPage === totalPages ? "default" : "ghost"}
                                size="sm"
                                onClick={() => handlePageChange(totalPages)}
                              >
                                {totalPages}
                              </Button>
                            </>
                          )}
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          disabled={currentPage === totalPages}
                          onClick={() => handlePageChange(currentPage + 1)}
                          iconName="ChevronRight"
                          iconPosition="right"
                        >
                          Next
                        </Button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon name="Search" size={32} className="text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">No freelancers found</h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your search criteria or filters to find more results.
                    </p>
                    <Button variant="outline" onClick={handleClearFilters}>
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of businesses who trust FreelanceHub Pro to find the perfect talent for their projects.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button variant="secondary" size="lg" iconName="Plus" iconPosition="left">
                Post a Project
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </section>
      </main>
      {/* Profile Detail Modal */}
      <ProfileDetailModal
        profile={selectedProfile}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onContactFreelancer={handleContactFreelancer}
      />
    </div>
  );
};

export default ProfessionalProfiles;