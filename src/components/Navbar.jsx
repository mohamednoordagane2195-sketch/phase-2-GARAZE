// src/components/navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Wrench, 
  Home, 
  Settings, 
  Calendar, 
  BookOpen, 
  Info, 
  Mail, 
  LogIn,
  UserPlus,
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  Clock
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setIsLoginDropdownOpen(false); // Also close login dropdown on navigation
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isLoginDropdownOpen && !event.target.closest('.login-dropdown-container')) {
        setIsLoginDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isLoginDropdownOpen]);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Services', path: '/services', icon: Settings },
    { name: 'Booking', path: '/booking', icon: Calendar },
    { name: 'Tutorials', path: '/tutorials', icon: BookOpen },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  const isActive = (path) => location.pathname === path;

  const toggleLoginDropdown = () => {
    setIsLoginDropdownOpen(!isLoginDropdownOpen);
  };

  return (
    <>
      {/* Top Bar - Contact Info (Hidden on mobile) */}
     
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                {/* Empty spans removed for brevity */}
              </div>
            </div>
          </div>
        </div>
      

      {/* Main Navbar */}
      <nav className="w-full z-50 bg-blue-600 h-[80px] fixed top-0 left-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center space-x-2 group"
            >
              <div className="relative">
                <Wrench className="w-8 h-8 text-white group-hover:rotate-12 transition-transform duration-300" />
                <div className="absolute -inset-1 bg-white rounded-full blur opacity-30 group-hover:opacity-50 transition"></div>
              </div>
              <div>
                <span className="text-2xl font-bold text-white">
                  GAR<span className="text-yellow-300">AGE</span>
                </span>
                <span className="hidden sm:inline-block ml-2 text-xs text-blue-200"></span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
                      isActive(item.path)
                        ? 'text-white bg-blue-700'
                        : 'text-blue-100 hover:text-white hover:bg-blue-700'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </span>
                    
                    {/* Active indicator */}
                    {isActive(item.path) && (
                      <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-yellow-300 rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Login Dropdown */}
              <div
                className="relative login-dropdown-container"
              >
                <button
                  onClick={toggleLoginDropdown}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-all duration-200 border border-blue-400"
                  aria-expanded={isLoginDropdownOpen}
                  aria-haspopup="true"
                >
                  <LogIn size={18} />
                  <span>Login</span>
                  <ChevronDown size={16} className={`transition-transform duration-200 ${isLoginDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isLoginDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-1 z-50">
                    <Link
                      to="/login"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      onClick={() => setIsLoginDropdownOpen(false)}
                    >
                      <div className="flex items-center space-x-2">
                        <LogIn size={16} />
                        <span>Login</span>
                      </div>
                    </Link>
                    <Link
                      to="/admin/login"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      onClick={() => setIsLoginDropdownOpen(false)}
                    >
                      <div className="flex items-center space-x-2">
                        <LogIn size={16} />
                        <span>Admin Login</span>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/signup"
                className="flex items-center space-x-2 px-5 py-2 rounded-lg text-sm font-medium bg-yellow-400 text-blue-900 hover:bg-yellow-300 hover:shadow-lg hover:shadow-blue-900/20 transition-all duration-200"
              >
                <UserPlus size={18} />
                <span>Sign Up</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-blue-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
              isOpen ? 'max-h-[600px] opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="bg-blue-700 rounded-xl p-4 space-y-2">
              {/* Mobile Contact Info */}
              <div className="border-b border-blue-600 pb-4 mb-2 space-y-2">
                <div className="flex items-center space-x-2 text-blue-200 text-sm">
                  <Phone size={14} />
                  <span>+256 700 123 456</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-200 text-sm">
                  <MapPin size={14} />
                  <span>123 Garage St, City</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-200 text-sm">
                  <Clock size={14} />
                  <span>Mon-Sat: 8AM - 8PM</span>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      isActive(item.path)
                        ? 'bg-blue-800 text-white'
                        : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.name}</span>
                    {isActive(item.path) && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-yellow-300"></span>
                    )}
                  </Link>
                );
              })}
              
              {/* Mobile Auth */}
              <div className="border-t border-blue-600 mt-4 pt-4 space-y-2">
                <Link
                  to="/login"
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-800 hover:text-white transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn size={20} />
                  <span className="font-medium">Login</span>
                </Link>
                <Link
                  to="/admin/login"
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-800 hover:text-white transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn size={20} />
                  <span className="font-medium">Admin Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-yellow-400 text-blue-900 hover:bg-yellow-300 transition-all font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <UserPlus size={20} />
                  <span className="font-medium">Sign Up</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;