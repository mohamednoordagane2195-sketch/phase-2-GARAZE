import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle,
  AlertCircle,
  User,
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Wrench,
  Users,
  Award,
  Shield
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendMessage } from '../js/messages'; // adjust path

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: true, success: false, message: 'Sending...' });

    try {
      await sendMessage({
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Message sent! We\'ll get back to you within 24 hours.'
      });
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 3000);
    } catch (error) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Failed to send. Please try again.'
      });
    }
  };

  const businessHours = [
    { day: 'Monday - Friday', hours: '8:00 AM - 8:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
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
      {/* Simple Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="text-yellow-300">Touch</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us anytime.
          </p>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Phone Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <div className="bg-blue-100 p-3 rounded-full mb-4">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Call Us</h3>
            <p className="text-gray-600">+256 700 123 456</p>
            <p className="text-sm text-gray-500 mt-1">24/7 Emergency</p>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <div className="bg-blue-100 p-3 rounded-full mb-4">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Email Us</h3>
            <p className="text-gray-600">info@garaze.com</p>
            <p className="text-sm text-gray-500 mt-1">support@garaze.com</p>
          </div>

          {/* Location Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <div className="bg-blue-100 p-3 rounded-full mb-4">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
            <p className="text-gray-600">123 Garage Street</p>
            <p className="text-sm text-gray-500 mt-1">Industrial Area, City</p>
          </div>
        </div>
      </div>

      {/* Main Content: Form + Hours/Map */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ahmed Ali"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+256 700 123 456"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="How can we help you?"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>

              {formStatus.submitted && (
                <div className={`p-4 rounded-lg flex items-center space-x-2 ${
                  formStatus.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {formStatus.success ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                  <span>{formStatus.message}</span>
                </div>
              )}
            </form>
          </div>

          {/* Business Hours & Map */}
          <div className="space-y-8">
            {/* Hours */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold">Business Hours</h3>
              </div>
              <div className="space-y-3">
                {businessHours.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <span className="font-medium text-gray-700">{item.day}</span>
                    <span className="text-gray-600">{item.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Emergency support available 24/7 – call our hotline
                </p>
              </div>
            </div>

          
            
          </div>
        </div>
      </div>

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

export default ContactPage;