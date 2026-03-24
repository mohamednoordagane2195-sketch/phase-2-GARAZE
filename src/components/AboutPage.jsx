import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, Users, Award, Clock, Shield, Truck, Phone, Mail, MapPin, CheckCircle,
  Facebook, Twitter, Instagram, Youtube
} from 'lucide-react';

const AboutPage = () => {
  const stats = [
    { value: '10+', label: 'Years Experience', icon: Clock },
    { value: '500+', label: 'Happy Customers', icon: Users },
    { value: '1000+', label: 'Cars Repaired', icon: Wrench },
    { value: '24/7', label: 'Support Available', icon: Shield },
  ];

  const values = [
    {
      title: 'Quality Service',
      description: 'We use only premium parts and follow industry best practices for every repair.',
      icon: Award
    },
    {
      title: 'Expert Mechanics',
      description: 'Our team consists of certified professionals with years of experience.',
      icon: Users
    },
    {
      title: 'Fast Turnaround',
      description: 'We value your time and ensure quick service without compromising quality.',
      icon: Clock
    },
    {
      title: 'Warranty Guaranteed',
      description: 'All our repairs come with a comprehensive warranty for your peace of mind.',
      icon: Shield
    },
    {
      title: 'Free Pickup',
      description: 'We offer free vehicle pickup and delivery within the city limits.',
      icon: Truck
    },
    {
      title: 'Certified Work',
      description: 'All services are performed to manufacturer specifications and standards.',
      icon: CheckCircle
    }
  ];

  const team = [
    {
      name: 'John Mukasa',
      role: 'Master Mechanic',
      experience: '15+ years',
      image: 'https://images.pexels.com/photos/3799791/pexels-photo-3799791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialty: 'Engine Specialist'
    },
    {
      name: 'Sarah Nabatanzi',
      role: 'Service Manager',
      experience: '8+ years',
      image: 'https://images.pexels.com/photos/3771070/pexels-photo-3771070.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialty: 'Customer Care'
    },
    {
      name: 'David Okello',
      role: 'Diagnostic Expert',
      experience: '12+ years',
      image: 'https://images.pexels.com/photos/3771080/pexels-photo-3771080.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialty: 'Electrical Systems'
    },
    {
      name: 'Grace Achieng',
      role: 'Brake Specialist',
      experience: '7+ years',
      image: 'https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialty: 'Suspension & Brakes'
    }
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

  const handleCall = () => {
    window.location.href = 'tel:+256700123456';
  };

  const handleEmail = () => {
    window.location.href = 'mailto:info@garaze.com';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About <span className="text-yellow-300">GARAGE</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Your Trusted Partner in Auto Care Since 2015
            </p>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>
        </div>
        
        {/* Wave effect */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:-translate-y-1 transition duration-300">
                  <div className="flex justify-center mb-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our <span className="text-blue-600">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600">
                <p className="leading-relaxed">
                  Founded in 2015, <span className="font-semibold text-blue-600">GARAGE Auto Care</span> started with a simple mission: to provide honest, quality car repair services to our community. What began as a small garage with two mechanics has grown into one of the most trusted auto repair centers in the region.
                </p>
                <p className="leading-relaxed">
                  Our founder, John Mukasa, envisioned a place where customers could bring their vehicles and receive transparent, professional service without the usual stress of auto repairs. Today, we're proud to have served over 500 satisfied customers and repaired more than 1000 vehicles.
                </p>
                <p className="leading-relaxed">
                  We believe in building lasting relationships with our customers through trust, quality workmanship, and exceptional service. Every car that comes through our doors receives the same attention and care as if it were our own.
                </p>
              </div>
              
              {/* Signature - Removed image, kept text only */}
              <div className="mt-8">
                <p className="font-semibold text-gray-800">John Mukasa</p>
                <p className="text-sm text-gray-600">Founder & Master Mechanic</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.pexels.com/photos/4489733/pexels-photo-4489733.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Garage interior"
                className="rounded-lg shadow-lg h-48 w-full object-cover"
              />
              <img 
                src="https://images.pexels.com/photos/3807271/pexels-photo-3807271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Mechanic working"
                className="rounded-lg shadow-lg h-48 w-full object-cover mt-8"
              />
              <img 
                src="https://images.pexels.com/photos/16932222/pexels-photo-16932222/free-photo-of-car-brake-discs-and-calipers-on-workshop-bench.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Brake repair"
                className="rounded-lg shadow-lg h-48 w-full object-cover"
              />
              <img 
                src="https://images.pexels.com/photos/4489754/pexels-photo-4489754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Complete Repair & Maintenance Solutions"
                className="rounded-lg shadow-lg h-48 w-full object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-blue-600">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide us in delivering exceptional service
            </p>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition duration-300">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Meet Our Expert <span className="text-blue-600">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals committed to your vehicle's health
            </p>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-xl shadow-lg mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition duration-300">
                    <p className="text-sm font-medium">{member.specialty}</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.role}</p>
                <p className="text-sm text-gray-500 mt-1">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience the <span className="text-yellow-300">GARAGE Difference</span>?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Visit us today or schedule your appointment online
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <button 
              onClick={handleCall}
              className="bg-blue-700 rounded-lg p-6 text-white hover:bg-blue-800 transition"
            >
              <Phone className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
              <p className="font-semibold">Call Us</p>
              <p className="text-blue-200">+256 700 123 456</p>
            </button>
            <button 
              onClick={handleEmail}
              className="bg-blue-700 rounded-lg p-6 text-white hover:bg-blue-800 transition"
            >
              <Mail className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
              <p className="font-semibold">Email Us</p>
              <p className="text-blue-200">info@garaze.com</p>
            </button>
            <div className="bg-blue-700 rounded-lg p-6 text-white">
              <MapPin className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
              <p className="font-semibold">Visit Us</p>
              <p className="text-blue-200">123 Garage St, City</p>
            </div>
          </div>

          <Link
            to="/booking"
            className="inline-block bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 hover:shadow-lg transition duration-300"
          >
            Book a Service
          </Link>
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

export default AboutPage;