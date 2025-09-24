import React, { useState, useEffect } from 'react';
import { Calendar, Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Users, Sparkles, Zap, Star } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate(); 
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'admin'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  const roles = [
    { 
      value: 'admin', 
      label: 'Admin', 
      icon: <Shield className="w-5 h-5" />, 
      color: 'from-purple-600 to-pink-600', 
      bgColor: 'bg-purple-500',
      description: 'Full system control'
    },
    { 
      value: 'teacher', 
      label: 'Teacher', 
      icon: <Users className="w-5 h-5" />, 
      color: 'from-blue-600 to-cyan-600', 
      bgColor: 'bg-blue-500',
      description: 'Manage classes & schedules'
    }
  ];

  // Demo accounts
  const demoAccounts = {
    'admin@demo.com': { password: 'admin123', role: 'admin', name: 'Admin User' },
    'teacher@demo.com': { password: 'teacher123', role: 'teacher', name: 'Teacher User' }
  };

  // Create floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3
    }));
    setParticles(newParticles);

    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        y: (particle.y + particle.speed * 0.1) % 100,
        x: (particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.1) % 100
      })));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        // Navigation will be handled by App.js routing logic
        // The user state is now set in context
      } else {
        setErrors({ general: result.message || "Login failed. Try demo accounts below." });
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrors({ general: "Network error. Try demo accounts for testing." });
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = async (email, password, role) => {
    setFormData({ email, password, role });
    setIsLoading(true);

    try {
      const result = await login(email, password);
      
      if (!result.success) {
        setErrors({ general: "Demo login failed. Please try again." });
      }
      // Navigation will be handled by App.js routing logic
    } catch (error) {
      setErrors({ general: "Demo login failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Dynamic gradient following mouse */}
        <div 
          className="absolute w-96 h-96 rounded-full opacity-30 blur-3xl transition-all duration-1000 ease-out"
          style={{
            background: 'radial-gradient(circle, rgba(139,69,255,0.6) 0%, rgba(59,130,246,0.4) 50%, transparent 100%)',
            left: `${mousePosition.x - 10}%`,
            top: `${mousePosition.y - 10}%`,
          }}
        />
        
        {/* Floating particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
            }}
          />
        ))}

        {/* Geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-purple-500/20 rounded-lg rotate-45 animate-spin-slow" />
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-blue-500/20 rounded-full animate-bounce" />
        <div className="absolute top-1/2 right-10 w-16 h-16 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full animate-pulse" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Header with animations */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300 shadow-2xl">
                  <Calendar className="w-8 h-8 text-white animate-pulse" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                  <Sparkles className="w-3 h-3 text-yellow-900" />
                </div>
              </div>
              <div>
                <span className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                  ClassTable AI
                </span>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  <Star className="w-3 h-3 text-yellow-400 animate-pulse" />
                  <Star className="w-3 h-3 text-yellow-400 animate-pulse delay-100" />
                  <Star className="w-3 h-3 text-yellow-400 animate-pulse delay-200" />
                </div>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3 animate-fade-in">Welcome Back!</h2>
            <p className="text-purple-200 text-lg">Sign in to access your dashboard</p>
          </div>

          {/* Login Form with glass morphism */}
          <div className="backdrop-blur-2xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl transform hover:scale-[1.02] transition-all duration-500">
            {errors.general && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-400/30 rounded-2xl text-red-200 text-sm animate-shake">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4" />
                  <span>{errors.general}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role Selection */}
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-white mb-4">Choose Your Role</label>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, role: role.value }))}
                      className={`group relative p-4 rounded-2xl border-2 transition-all duration-500 transform hover:scale-105 ${
                        formData.role === role.value
                          ? `bg-gradient-to-r ${role.color} border-transparent text-white shadow-2xl scale-105`
                          : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className={`p-2 rounded-full ${formData.role === role.value ? 'bg-white/20' : 'bg-white/10'} group-hover:bg-white/20 transition-colors`}>
                          {role.icon}
                        </div>
                        <span className="font-semibold">{role.label}</span>
                        <span className="text-xs opacity-80">{role.description}</span>
                      </div>
                      {formData.role === role.value && (
                        <div className="absolute inset-0 rounded-2xl bg-white/10 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-purple-400 group-focus-within:text-purple-300 transition-colors" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all duration-300 ${
                      errors.email
                        ? 'border-red-400 focus:border-red-300'
                        : 'border-white/20 focus:border-purple-400 hover:border-white/30'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-300 animate-fade-in">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-purple-400 group-focus-within:text-purple-300 transition-colors" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-14 py-4 bg-white/10 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all duration-300 ${
                      errors.password
                        ? 'border-red-400 focus:border-red-300'
                        : 'border-white/20 focus:border-purple-400 hover:border-white/30'
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-300 animate-fade-in">{errors.password}</p>
                  )}
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex items-center group cursor-pointer">
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-purple-500 bg-white/10 border-white/20 rounded focus:ring-purple-500/30 focus:ring-4"
                  />
                  <span className="ml-3 text-sm text-purple-200 group-hover:text-white transition-colors">Remember me</span>
                </label>
                <a href="#" className="text-sm text-purple-300 hover:text-white transition-colors hover:underline">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] shadow-2xl"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Signing in...</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400/30 to-blue-400/30 rounded-2xl animate-pulse"></div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <span>Sign In</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-gradient-to-r from-purple-900/50 to-blue-900/50 text-purple-200 rounded-full">
                  Quick Demo Access
                </span>
              </div>
            </div>

            {/* Demo Accounts */}
            <div className="mt-6 space-y-3">
              {Object.entries(demoAccounts).map(([email, account]) => (
                <button
                  key={email}
                  onClick={() => quickLogin(email, account.password, account.role)}
                  className="w-full p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  disabled={isLoading}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${account.role === 'admin' ? 'bg-purple-500/20' : 'bg-blue-500/20'}`}>
                        {account.role === 'admin' ? <Shield className="w-4 h-4 text-purple-400" /> : <Users className="w-4 h-4 text-blue-400" />}
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-white">{account.name}</div>
                        <div className="text-xs text-purple-300">{email}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <span className="text-purple-300">Don't have an account? </span>
            <a href="/register" className="font-semibold text-white hover:text-purple-200 transition-colors hover:underline">
              Create your account
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default Login;