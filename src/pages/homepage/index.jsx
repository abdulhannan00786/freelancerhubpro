import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  Code,
  Palette,
  Megaphone,
  Smartphone,
  Database,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowRight,
  Play,
  Award,
  Shield,
  Clock,
  Headphones,
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Github
} from 'lucide-react';

const Homepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    service: '',
    message: ''
  });

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({
      name: '',
      email: '',
      subject: '',
      service: '',
      message: ''
    });
  };

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      text: "FreelancerHub Pro connected us with amazing talent. Our project was completed ahead of schedule and exceeded all expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Marketing Director",
      text: "The quality of professionals on this platform is outstanding. We've built long-term relationships with several freelancers.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager",
      text: "Excellent project management tools and secure payment system. This platform has revolutionized how we work with freelancers.",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full z-50 top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold">
                <span className="text-gray-900">FreelancerHub</span>
                <span className="text-blue-600"> Pro</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#home" className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Home
                </a>
                <a href="#about" className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  About
                </a>
                <a href="#services" className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Services
                </a>
                <a href="#portfolio" className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Portfolio
                </a>
                <a href="#contact" className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Contact
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-900 hover:text-blue-600 focus:outline-none focus:text-blue-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
                About
              </a>
              <a href="#services" className="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
                Services
              </a>
              <a href="#portfolio" className="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
                Portfolio
              </a>
              <a href="#contact" className="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Welcome to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FreelancerHub Pro
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Professional freelance services for web development, design, and digital solutions. 
              Transform your ideas into reality with our expert team.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <a href="#services" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center">
                Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a href="#portfolio" className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-3 rounded-lg font-semibold border border-gray-300 transition-colors inline-flex items-center justify-center">
                View Portfolio
                <Play className="ml-2 h-4 w-4" />
              </a>
            </motion.div>
            
            <motion.div 
              className="relative max-w-4xl mx-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <div className="bg-white p-8 rounded-2xl shadow-2xl">
                <div className="text-8xl text-blue-600 mb-4">
                  <Code className="mx-auto" size={100} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional Development</h3>
                <p className="text-gray-600">Modern, scalable solutions built with cutting-edge technology</p>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="text-center pb-20">
          <a href="#about" className="inline-block animate-bounce">
            <ChevronDown className="h-8 w-8 text-blue-600" />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional freelance services with years of experience
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-gray-900 mb-6">We Create Digital Excellence</h3>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                FreelancerHub Pro is a premier freelance platform connecting businesses with 
                top-tier professionals. We specialize in web development, graphic design, 
                digital marketing, and custom software solutions.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">150+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                  <div className="text-gray-600">Client Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                  <div className="text-gray-600">Support Available</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 gap-6"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="bg-blue-50 p-6 rounded-lg text-center" variants={fadeInUpVariants}>
                <div className="text-blue-600 mb-4">
                  <Clock className="mx-auto" size={48} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Fast Delivery</h4>
                <p className="text-gray-600 text-sm">Quick turnaround times without compromising quality</p>
              </motion.div>
              
              <motion.div className="bg-green-50 p-6 rounded-lg text-center" variants={fadeInUpVariants}>
                <div className="text-green-600 mb-4">
                  <Shield className="mx-auto" size={48} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Reliable Service</h4>
                <p className="text-gray-600 text-sm">Dependable professionals you can trust</p>
              </motion.div>
              
              <motion.div className="bg-purple-50 p-6 rounded-lg text-center" variants={fadeInUpVariants}>
                <div className="text-purple-600 mb-4">
                  <Award className="mx-auto" size={48} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Quality Assurance</h4>
                <p className="text-gray-600 text-sm">Premium quality work guaranteed</p>
              </motion.div>
              
              <motion.div className="bg-orange-50 p-6 rounded-lg text-center" variants={fadeInUpVariants}>
                <div className="text-orange-600 mb-4">
                  <Headphones className="mx-auto" size={48} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">24/7 Support</h4>
                <p className="text-gray-600 text-sm">Round-the-clock customer support</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for all your digital needs
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow" variants={fadeInUpVariants}>
              <div className="text-blue-600 mb-6">
                <Code size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Web Development</h3>
              <p className="text-gray-600 mb-6">Custom websites and web applications built with modern technologies and best practices.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Responsive Design
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Modern Frameworks
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  SEO Optimization
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Performance Focused
                </li>
              </ul>
              <div className="text-2xl font-bold text-blue-600">Starting at $500</div>
            </motion.div>
            
            <motion.div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow relative" variants={fadeInUpVariants}>
              <div className="absolute -top-4 left-6 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Popular
              </div>
              <div className="text-pink-600 mb-6">
                <Palette size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Graphic Design</h3>
              <p className="text-gray-600 mb-6">Creative design solutions for branding, marketing materials, and digital assets.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Logo Design
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Brand Identity
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Print Materials
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Digital Graphics
                </li>
              </ul>
              <div className="text-2xl font-bold text-pink-600">Starting at $300</div>
            </motion.div>
            
            <motion.div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow" variants={fadeInUpVariants}>
              <div className="text-green-600 mb-6">
                <Megaphone size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Digital Marketing</h3>
              <p className="text-gray-600 mb-6">Strategic marketing campaigns to boost your online presence and drive results.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  SEO Strategy
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Social Media
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Content Marketing
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Analytics & Reporting
                </li>
              </ul>
              <div className="text-2xl font-bold text-green-600">Starting at $400</div>
            </motion.div>
            
            <motion.div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow" variants={fadeInUpVariants}>
              <div className="text-purple-600 mb-6">
                <Smartphone size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mobile Apps</h3>
              <p className="text-gray-600 mb-6">Native and cross-platform mobile applications for iOS and Android devices.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  iOS Development
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Android Development
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Cross-Platform
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  App Store Deployment
                </li>
              </ul>
              <div className="text-2xl font-bold text-purple-600">Starting at $1000</div>
            </motion.div>
            
            <motion.div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow" variants={fadeInUpVariants}>
              <div className="text-indigo-600 mb-6">
                <Database size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Backend Development</h3>
              <p className="text-gray-600 mb-6">Robust server-side solutions, APIs, and database management systems.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  API Development
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Database Design
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Cloud Integration
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Security Implementation
                </li>
              </ul>
              <div className="text-2xl font-bold text-indigo-600">Starting at $600</div>
            </motion.div>
            
            <motion.div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow" variants={fadeInUpVariants}>
              <div className="text-orange-600 mb-6">
                <TrendingUp size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Business Consulting</h3>
              <p className="text-gray-600 mb-6">Strategic business advice and digital transformation consulting services.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Strategy Planning
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Process Optimization
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Digital Transformation
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  Market Analysis
                </li>
              </ul>
              <div className="text-2xl font-bold text-orange-600">Starting at $200</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Portfolio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcasing our best work and successful projects
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white" variants={fadeInUpVariants}>
              <div className="p-8 h-64 flex flex-col justify-center items-center text-center">
                <Code size={48} className="mb-4" />
                <h4 className="text-xl font-bold mb-2">E-commerce Platform</h4>
                <p className="text-blue-100">Full-stack web application with payment integration</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-2">E-commerce Platform</h4>
                  <p className="text-gray-300 mb-4">React, Node.js, MongoDB</p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
            
            <motion.div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 text-white" variants={fadeInUpVariants}>
              <div className="p-8 h-64 flex flex-col justify-center items-center text-center">
                <Palette size={48} className="mb-4" />
                <h4 className="text-xl font-bold mb-2">Brand Identity</h4>
                <p className="text-pink-100">Complete branding package for tech startup</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-2">Brand Identity Design</h4>
                  <p className="text-gray-300 mb-4">Logo, Colors, Typography</p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
            
            <motion.div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-green-500 to-teal-600 text-white" variants={fadeInUpVariants}>
              <div className="p-8 h-64 flex flex-col justify-center items-center text-center">
                <Smartphone size={48} className="mb-4" />
                <h4 className="text-xl font-bold mb-2">Food Delivery App</h4>
                <p className="text-green-100">Cross-platform mobile application</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-2">Food Delivery App</h4>
                  <p className="text-gray-300 mb-4">React Native, Firebase</p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
            
            <motion.div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white" variants={fadeInUpVariants}>
              <div className="p-8 h-64 flex flex-col justify-center items-center text-center">
                <Database size={48} className="mb-4" />
                <h4 className="text-xl font-bold mb-2">Corporate Website</h4>
                <p className="text-indigo-100">Professional business website with CMS</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-2">Corporate Website</h4>
                  <p className="text-gray-300 mb-4">WordPress, Custom Theme</p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
            
            <motion.div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-white" variants={fadeInUpVariants}>
              <div className="p-8 h-64 flex flex-col justify-center items-center text-center">
                <TrendingUp size={48} className="mb-4" />
                <h4 className="text-xl font-bold mb-2">SEO Campaign</h4>
                <p className="text-orange-100">Increased organic traffic by 300%</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-2">SEO Marketing Campaign</h4>
                  <p className="text-gray-300 mb-4">Keyword Research, Content</p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
            
            <motion.div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white" variants={fadeInUpVariants}>
              <div className="p-8 h-64 flex flex-col justify-center items-center text-center">
                <Palette size={48} className="mb-4" />
                <h4 className="text-xl font-bold mb-2">UI/UX Design</h4>
                <p className="text-teal-100">Modern interface design for SaaS platform</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-2">UI/UX Design Project</h4>
                  <p className="text-gray-300 mb-4">Figma, Prototyping</p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </motion.div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-center mb-6">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={24} />
                  ))}
                </div>
                <blockquote className="text-xl text-gray-900 mb-6">
                  "{testimonials[activeTestimonial].text}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonials[activeTestimonial].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[activeTestimonial].role}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === activeTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to start your project? Contact us today
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Let's Work Together</h3>
              <p className="text-gray-600 mb-8 text-lg">
                Have a project in mind? We'd love to hear about it. Get in touch with us 
                and let's discuss how we can help bring your ideas to life.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Phone className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-green-100 p-3 rounded-lg mr-4">
                    <Mail className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">hello@freelancerhubpro.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-purple-100 p-3 rounded-lg mr-4">
                    <MapPin className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Location</h4>
                    <p className="text-gray-600">New York, NY 10001</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <a href="#" className="bg-blue-100 p-3 rounded-lg text-blue-600 hover:bg-blue-200 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="bg-sky-100 p-3 rounded-lg text-sky-600 hover:bg-sky-200 transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="bg-blue-100 p-3 rounded-lg text-blue-600 hover:bg-blue-200 transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="bg-pink-100 p-3 rounded-lg text-pink-600 hover:bg-pink-200 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="bg-gray-100 p-3 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors">
                  <Github size={20} />
                </a>
              </div>
            </motion.div>
            
            <motion.div
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    />
                  </div>
                </div>
                
                <div>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  >
                    <option value="">Select a Service</option>
                    <option value="web-development">Web Development</option>
                    <option value="graphic-design">Graphic Design</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="mobile-apps">Mobile Apps</option>
                    <option value="backend-development">Backend Development</option>
                    <option value="business-consulting">Business Consulting</option>
                  </select>
                </div>
                
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your Message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-vertical"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  Send Message
                  <ArrowRight className="ml-2" size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-white">FreelancerHub</span>
                <span className="text-blue-400"> Pro</span>
              </div>
              <p className="text-gray-400 mb-6">
                Professional freelance services for modern businesses
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-3">
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Web Development</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Graphic Design</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Digital Marketing</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Mobile Apps</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-400">
                  <Phone className="mr-2" size={16} />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center text-gray-400">
                  <Mail className="mr-2" size={16} />
                  hello@freelancerhubpro.com
                </li>
                <li className="flex items-center text-gray-400">
                  <MapPin className="mr-2" size={16} />
                  New York, NY 10001
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2024 FreelancerHub Pro. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
