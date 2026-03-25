// src/components/HomePage.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle,
  Zap,
  Shield,
  Award,
  Calendar,
  Users,
  Car,
  Settings,
  Battery,
  Droplet,
  Thermometer,
  Navigation,
  TrendingUp
} from 'lucide-react';

const HomePage = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: Settings,
      title: 'Engine Diagnostics',
      description: 'Advanced computer-based diagnostics to pinpoint issues quickly.',
      color: 'bg-blue-100',
      iconColor: 'text-blue-700'
    },
    {
      icon: Zap,
      title: 'Brake & Suspension',
      description: 'Full brake repair, rotor replacement, and suspension tuning.',
      color: 'bg-red-100',
      iconColor: 'text-red-700'
    },
    {
      icon: Droplet,
      title: 'Oil & Filter Change',
      description: 'Premium synthetic oil, genuine filters, and multi-point inspection.',
      color: 'bg-green-100',
      iconColor: 'text-green-700'
    },
    {
      icon: Thermometer,
      title: 'AC & Heating Repair',
      description: 'Keep your cabin comfortable with AC recharge and heating system fixes.',
      color: 'bg-purple-100',
      iconColor: 'text-purple-700'
    },
    {
      icon: Navigation,
      title: 'Tire & Wheel Services',
      description: 'Alignment, balancing, rotation, and new tire installation.',
      color: 'bg-yellow-100',
      iconColor: 'text-yellow-700'
    },
    {
      icon: Battery,
      title: 'Transmission Service',
      description: 'Fluid flush, filter change, and transmission repairs.',
      color: 'bg-indigo-100',
      iconColor: 'text-indigo-700'
    }
  ];

  const testimonials = [
    {
      name: 'Michael K.',
      role: 'Regular Customer',
      content: 'Fast, reliable service! They fixed my transmission issue within a day. Highly recommend their professional team.',
      rating: 5
    },
    {
      name: 'Sarah T.',
      role: 'First Time Client',
      content: 'Great experience from booking to pick-up. Transparent pricing and professional mechanics. Will definitely come back!',
      rating: 5
    },
    {
      name: 'David O.',
      role: 'Car Enthusiast',
      content: 'They diagnosed a tricky engine light quickly and saved me hundreds. My go-to garage now for all car issues.',
      rating: 5
    }
  ];

  const stats = [
    { number: '5000+', label: 'Cars Repaired', icon: Car },
    { number: '98%', label: 'Customer Satisfaction', icon: TrendingUp },
    { number: '15+', label: 'Expert Mechanics', icon: Users },
    { number: '24/7', label: 'Roadside Assistance', icon: Shield }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Certified Mechanics',
      description: 'All our technicians are ASE certified with years of experience.'
    },
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description: 'Book appointments online or walk in during business hours.'
    },
    {
      icon: Award,
      title: 'Quality Guarantee',
      description: 'We stand behind our work with a comprehensive warranty.'
    }
  ];

  return (
    <div className="bg-gray-50" >
      {/* Hero Section with Background Image - Attached to navbar */}
      <section className="relative min-h-[80vh] md:min-h-[60vh] flex items-center pt-80 overflow-hidden" style={{ marginTop: '-1px' }}>
        {/* Background Image with Zero Opacity (fully visible) */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://media.istockphoto.com/id/467923700/photo/mechanic-using-tablet-on-car.jpg?s=1024x1024&w=is&k=20&c=0Di8M2uD7OhTsJFyesd4nSu1Zx04QyaxF8BB95RlGcg=")',
            backgroundPosition: 'center 30%'
          }}
        >
          {/* Dark Overlay for Text Readability - keeps image fully visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 md:pt-12 md:pb-28">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center bg-blue-900/80 backdrop-blur-sm text-yellow-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-blue-400/40">
              <Zap className="w-4 h-4 mr-1.5" />
              <span>Premium Auto Care Since 2010</span>
            </div>
            
            {/* Main Heading - Bold Text */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Expert{' '}
              <span className="text-yellow-300 relative inline-block">
                Auto Repair
                <svg className="absolute bottom-2 left-0 w-full h-3 -z-10" viewBox="0 0 200 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,8 100,5 T200,5" stroke="#FBBF24" strokeWidth="2" fill="none" />
                </svg>
              </span>
              <br />
              & Maintenance
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-blue-50/95 max-w-2xl font-medium leading-relaxed">
              Professional diagnostics, fast repairs, and certified mechanics. 
              Get back on the road with confidence and peace of mind.
            </p>
            
            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center px-8 py-3.5 rounded-lg bg-yellow-400 text-blue-900 font-bold text-lg shadow-xl hover:bg-yellow-300 hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-3.5 rounded-lg bg-transparent border-2 border-white text-white font-semibold hover:bg-white/10 hover:border-yellow-300 transition-all duration-200"
              >
                <Settings className="w-5 h-5 mr-2" />
                Explore Services
              </Link>
            </div>
            
            {/* Quick Info */}
            <div className="mt-12 flex flex-wrap gap-6 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-yellow-300" />
                <span>24/7 Emergency Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-300" />
                <span>Fast Turnaround</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-yellow-300" />
                <span>Warranty Included</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-4xl font-black text-blue-600 stat-number">
                    {stat.number}
                  </div>
                  <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Comprehensive Auto Services
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              From engine diagnostics to full restoration, we keep your vehicle in top shape.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100 hover:border-blue-200"
                >
                  <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center ${service.iconColor} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center mt-4 text-blue-600 font-medium hover:text-blue-700 transition-colors"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 20 20">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section with Bold Text */}
      <section className="py-16 bg-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" patternUnits="userSpaceOnUse">
            <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#pattern)" />
          </svg>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Need Immediate Assistance?{' '}
            <span className="text-yellow-300">Call Us Now</span>
          </h2>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Our expert team is ready to answer your questions and schedule your appointment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+256700123456"
              className="inline-flex items-center bg-yellow-400 text-blue-900 px-8 py-3.5 rounded-lg font-bold text-lg shadow-lg hover:bg-yellow-300 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Phone className="w-5 h-5 mr-2" />
              +256 700 123 456
            </a>
            <Link
              to="/booking"
              className="inline-flex items-center bg-transparent border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 hover:border-yellow-300 transition-all duration-200"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Online
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div className="flex items-center space-x-3">
              <Phone className="w-6 h-6 text-yellow-300" />
              <div>
                <p className="text-sm text-blue-200">Emergency Line</p>
                <p className="font-bold text-lg">+256 700 123 456</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-yellow-300" />
              <div>
                <p className="text-sm text-blue-200">Visit Us</p>
                <p className="font-bold">123 Garage Street, Kampala, Uganda</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-6 h-6 text-yellow-300" />
              <div>
                <p className="text-sm text-blue-200">Working Hours</p>
                <p className="font-bold">Mon-Sat: 8AM - 8PM | Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;