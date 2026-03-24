import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  Settings,
  Droplet,
  Gauge,
  Wind,
  Battery,
  Thermometer,
  Shield,
  Clock,
  CheckCircle,
  Award,
  Users,
  Phone,
  Calendar,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      id: 1,
      name: 'Engine Repair & Diagnostics',
      icon: Wrench,
      price: 'From $120',
      duration: '2-3 hours',
      description: 'Complete engine diagnostics and repair services by certified mechanics.',
      features: ['Computer diagnostics', 'Engine tuning', 'Check engine light']
    },
    {
      id: 2,
      name: 'Brake System Service',
      icon: Settings,
      price: 'From $80',
      duration: '1-2 hours',
      description: 'Brake pad replacement, rotor resurfacing, and complete brake inspection.',
      features: ['Pad replacement', 'Rotor resurfacing', 'Brake fluid flush']
    },
    {
      id: 3,
      name: 'Oil Change',
      icon: Droplet,
      price: 'From $45',
      duration: '30-45 min',
      description: 'Premium oil change with filter replacement and multi-point inspection.',
      features: ['Synthetic oil options', 'Filter replacement', 'Fluid top-up']
    },
    {
      id: 4,
      name: 'Tire Service',
      icon: Gauge,
      price: 'From $60',
      duration: '1 hour',
      description: 'Tire rotation, balancing, alignment, and new tire installation.',
      features: ['Rotation & balancing', 'Alignment check', 'Pressure monitoring']
    },
    {
      id: 5,
      name: 'AC & Cooling System',
      icon: Wind,
      price: 'From $90',
      duration: '1-2 hours',
      description: 'AC repair, recharge, coolant flush, and cooling system maintenance.',
      features: ['AC recharge', 'Leak detection', 'Coolant flush']
    },
    {
      id: 6,
      name: 'Transmission Service',
      icon: Battery,
      price: 'From $150',
      duration: '3-4 hours',
      description: 'Automatic and manual transmission repair, fluid change, and diagnostics.',
      features: ['Fluid change', 'Filter replacement', 'Diagnostic scan']
    },
    {
      id: 7,
      name: 'Electrical Diagnostics',
      icon: Thermometer,
      price: 'From $70',
      duration: '1-2 hours',
      description: 'Complete electrical system diagnosis, battery testing, and wiring repairs.',
      features: ['Battery test', 'Alternator check', 'Starter repair']
    },
    {
      id: 8,
      name: 'General Maintenance',
      icon: Shield,
      price: 'From $50',
      duration: '1 hour',
      description: 'Regular maintenance including inspections, fluid checks, and tune-ups.',
      features: ['Multi-point inspection', 'Fluid top-up', 'Filter changes']
    }
  ];

  const highlights = [
    { icon: Users, text: 'Expert Certified Mechanics' },
    { icon: Clock, text: 'Fast Turnaround Time' },
    { icon: Award, text: '12-Month Warranty' },
    { icon: CheckCircle, text: 'Genuine Parts Used' }
  ];

  const footerLinks = {
    services: [
      { name: 'Engine Repair', path: '/services' },
      { name: 'Brake Service', path: '/services' },
      { name: 'Oil Change', path: '/services' },
      { name: 'Tire Service', path: '/services' },
      { name: 'AC & Cooling', path: '/services' }
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Blog', path: '/blog' },
      { name: 'Careers', path: '/careers' }
    ],
    support: [
      { name: 'FAQs', path: '/faqs' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Warranty Info', path: '/warranty' }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 text-bule-100 bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="text-yellow-300">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Comprehensive auto repair and maintenance solutions for your vehicle
            </p>
            <div className="flex justify-center space-x-4">
              <div className="w-16 h-1 bg-yellow-400 rounded"></div>
              <div className="w-16 h-1 bg-blue-400 rounded"></div>
            </div>
          </div>
        </div>
        {/* Wave effect */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What We <span className="text-blue-600">Offer</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quality auto repair services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group"
                >
                  <div className="p-6">
                    <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">
                      <Icon className="w-8 h-8 text-blue-600 group-hover:text-white transition" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-500">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between items-center border-t pt-4">
                      <div>
                        <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                        <span className="text-sm text-gray-500 block">{service.duration}</span>
                      </div>
                      <Link
                        to="/booking"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Why Choose <span className="text-blue-600">GARAGE</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                    <Wrench className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Expert Technicians</h3>
                    <p className="text-gray-600">ASE-certified mechanics with years of experience</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Quick Service</h3>
                    <p className="text-gray-600">Most repairs completed within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Warranty Guarantee</h3>
                    <p className="text-gray-600">12-month/12,000-mile warranty on all repairs</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-blue-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Need a Custom Quote?</h3>
              <p className="text-blue-100 mb-6">
                Contact us for specialized services or fleet maintenance plans.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-yellow-300" />
                  <span>+256 700 123 456</span>
                </div>
                <Link
                  to="/contact"
                  className="inline-block bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Schedule your service today and experience the GARAGE difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition"
            >
              Book Online
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-600 transition"
            >
              Contact Us
            </Link>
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

export default ServicesPage;