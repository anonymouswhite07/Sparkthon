import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Users, Brain, ArrowRight, CheckCircle, Star, Menu, X } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Academic Director",
      school: "Greenfield University",
      text: "ClassTable AI revolutionized our scheduling process. What used to take weeks now takes minutes!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Principal",
      school: "Tech Valley High School",
      text: "The AI-powered optimization reduced scheduling conflicts by 95%. Absolutely incredible!",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "Administrator",
      school: "International Academy",
      text: "Our teachers love the automatic rescheduling feature. It's like having a scheduling assistant 24/7.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Optimization",
      description: "Advanced algorithms create conflict-free schedules in seconds"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Multi-Role Support",
      description: "Dedicated dashboards for admins, teachers, and students"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Real-time Rescheduling",
      description: "Automatic adjustments when conflicts arise"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Smart Analytics",
      description: "Insights on room usage, teacher load, and optimization opportunities"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">ClassTable AI</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-white hover:text-cyan-300 transition-colors">Features</a>
            <a href="#testimonials" className="text-white hover:text-cyan-300 transition-colors">Testimonials</a>
            <a href="#pricing" className="text-white hover:text-cyan-300 transition-colors">Pricing</a>
            <button 
              onClick={() => navigate('/login')}
              className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={() => navigate('/register')}
              className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-2 rounded-lg transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black bg-opacity-90 backdrop-blur-lg">
            <div className="px-6 py-4 space-y-4">
              <a href="#features" className="block text-white hover:text-cyan-300 transition-colors">Features</a>
              <a href="#testimonials" className="block text-white hover:text-cyan-300 transition-colors">Testimonials</a>
              <a href="#pricing" className="block text-white hover:text-cyan-300 transition-colors">Pricing</a>
              <button 
                onClick={() => navigate('/login')}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-2 rounded-lg transition-colors mb-2"
              >
                Sign In
              </button>
              <button 
                onClick={() => navigate('/register')}
                className="w-full bg-white hover:bg-gray-100 text-gray-900 px-6 py-2 rounded-lg transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="animate-pulse absolute top-10 left-10 w-4 h-4 bg-cyan-400 rounded-full"></div>
          <div className="animate-pulse absolute top-40 right-20 w-6 h-6 bg-pink-400 rounded-full delay-1000"></div>
          <div className="animate-pulse absolute bottom-20 left-1/4 w-3 h-3 bg-yellow-400 rounded-full delay-2000"></div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            AI-Powered
            <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent block">
              Timetable Generator
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Transform your scheduling chaos into optimized perfection. Create conflict-free timetables in seconds, not hours.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => navigate('/register')}
              className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              Start Free Trial
              <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-opacity-30 transition-all duration-300 border border-white border-opacity-30">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">10,000+</div>
              <div className="text-gray-300">Schools Trust Us</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-400 mb-2">95%</div>
              <div className="text-gray-300">Conflict Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">2 Min</div>
              <div className="text-gray-300">Average Generation</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 bg-black bg-opacity-20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Powerful Features for
              <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent"> Modern Education</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every feature designed to make scheduling effortless and efficient
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 hover:transform hover:-translate-y-2 border border-white border-opacity-20">
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
            Loved by Educators
            <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent"> Worldwide</span>
          </h2>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-20">
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-xl text-white mb-6 italic">
              "{testimonials[currentTestimonial].text}"
            </p>
            <div className="text-cyan-400 font-semibold">
              {testimonials[currentTestimonial].name}
            </div>
            <div className="text-gray-300">
              {testimonials[currentTestimonial].role} at {testimonials[currentTestimonial].school}
            </div>
            
            {/* Testimonial indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-cyan-400' : 'bg-white bg-opacity-30'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-r from-cyan-500 to-pink-500 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Scheduling?
            </h2>
            <p className="text-xl text-white mb-8 opacity-90">
              Join thousands of schools already using AI to optimize their timetables
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/register')}
                className="bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black bg-opacity-40 backdrop-blur-sm py-12 border-t border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ClassTable AI</span>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>&copy; 2025 ClassTable AI. All rights reserved.</p>
              <p className="mt-1">Powered by Advanced AI Technology</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;