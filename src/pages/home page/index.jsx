import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import SuccessStoriesCarousel from './components/SuccessStoriesCarousel';
import FeaturesOverview from './components/FeaturesOverview';
import TrustIndicators from './components/TrustIndicators';
import QuickRegistration from './components/QuickRegistration';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>FreelanceHub Pro - Where Talent Meets Opportunity</title>
        <meta name="description" content="Join the world's most trusted freelance marketplace. Connect with verified professionals, manage projects seamlessly, and build lasting business relationships with enterprise-grade security." />
        <meta name="keywords" content="freelance, marketplace, remote work, professional services, project management, secure payments" />
        <meta property="og:title" content="FreelanceHub Pro - Where Talent Meets Opportunity" />
        <meta property="og:description" content="The next-generation freelancing ecosystem that transcends traditional job boards by creating meaningful connections between skilled professionals and businesses." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage" />
      </Helmet>

      <Header />
      
      <main>
        <HeroSection />
        <SuccessStoriesCarousel />
        <FeaturesOverview />
        <TrustIndicators />
        <QuickRegistration />
      </main>

      <Footer />
    </div>
  );
};

export default Homepage;