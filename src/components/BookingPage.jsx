import React, { useState } from 'react';
import { 
  Calendar,
  Clock,
  Wrench,
  User,
  Phone,
  Mail,
  Car,
  CreditCard,
  CheckCircle,
  AlertCircle,
  MapPin,
  FileText,
  Users,
  ChevronLeft,
  ChevronRight,
  X,
  Shield,
  Settings,
  Battery,
  Wind,
  Gauge,
  Droplet,
  Thermometer,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { Link } from 'react-router-dom';

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    model: '',
    year: '',
    message: ''
  });

  const [bookingComplete, setBookingComplete] = useState(false);

  const services = [
    {
      id: 1,
      name: 'Engine Repair & Diagnostics',
      icon: Wrench,
      price: 'From $120',
      duration: '2-3 hours',
      description: 'Complete engine diagnostics and repair services'
    },
    {
      id: 2,
      name: 'Brake System Service',
      icon: Settings,
      price: 'From $80',
      duration: '1-2 hours',
      description: 'Brake pad replacement, rotor resurfacing, and inspection'
    },
    {
      id: 3,
      name: 'Oil Change',
      icon: Droplet,
      price: 'From $45',
      duration: '30-45 min',
      description: 'Premium oil change with filter replacement'
    },
    {
      id: 4,
      name: 'Tire Service',
      icon: Gauge,
      price: 'From $60',
      duration: '1 hour',
      description: 'Tire rotation, balancing, and new tire installation'
    },
    {
      id: 5,
      name: 'AC & Cooling System',
      icon: Wind,
      price: 'From $90',
      duration: '1-2 hours',
      description: 'AC repair, coolant flush, and cooling system maintenance'
    },
    {
      id: 6,
      name: 'Transmission Service',
      icon: Battery,
      price: 'From $150',
      duration: '3-4 hours',
      description: 'Automatic and manual transmission repair and fluid service'
    },
    {
      id: 7,
      name: 'Electrical Diagnostics',
      icon: Thermometer,
      price: 'From $70',
      duration: '1-2 hours',
      description: 'Complete electrical system diagnosis and repair'
    },
    {
      id: 8,
      name: 'General Maintenance',
      icon: Shield,
      price: 'From $50',
      duration: '1 hour',
      description: 'Regular maintenance and multi-point inspection'
    }
  ];

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', 
    '4:00 PM', '5:00 PM'
  ];

  const availableDates = [
    '2024-01-15', '2024-01-16', '2024-01-17', '2024-01-18', '2024-01-19',
    '2024-01-22', '2024-01-23', '2024-01-24', '2024-01-25', '2024-01-26'
  ];

  const vehicleMakes = ['Toyota', 'Honda', 'Nissan', 'Mitsubishi', 'Subaru', 'BMW', 'Mercedes', 'Volkswagen', 'Ford', 'Mazda'];
  const vehicleYears = ['2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'];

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

  const handleInputChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleServiceSelect = (service) => {
    setBookingData({
      ...bookingData,
      service: service.name
    });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = () => {
    setBookingComplete(true);
    setTimeout(() => {
      setBookingComplete(false);
      setStep(1);
      setBookingData({
        service: '',
        date: '',
        time: '',
        name: '',
        email: '',
        phone: '',
        vehicle: '',
        model: '',
        year: '',
        message: ''
      });
    }, 3000);
  };

  const isStepValid = () => {
    switch(step) {
      case 1:
        return bookingData.service !== '';
      case 2:
        return bookingData.date !== '' && bookingData.time !== '';
      case 3:
        return bookingData.name !== '' && 
               bookingData.email !== '' && 
               bookingData.phone !== '' && 
               bookingData.vehicle !== '' &&
               bookingData.email.includes('@') && 
               bookingData.email.includes('.');
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-text-yellow-300 bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Book Your <span className="text-yellow-300">Service</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Schedule your appointment online and get 10% off your first service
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

      {/* Progress Bar */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex-1 text-center relative">
                <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center font-bold z-10 relative
                  ${step >= num ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {num}
                </div>
                <div className={`text-sm mt-2 font-medium
                  ${step >= num ? 'text-blue-600' : 'text-gray-500'}`}>
                  {num === 1 && 'Select Service'}
                  {num === 2 && 'Choose Time'}
                  {num === 3 && 'Your Details'}
                  {num === 4 && 'Confirm'}
                </div>
                {num < 4 && (
                  <div className={`absolute top-5 left-[60%] w-[80%] h-1 
                    ${step > num ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Wrench className="w-6 h-6 text-blue-600 mr-2" />
                  Select a Service
                </h2>
                <p className="text-gray-600 mb-8">Choose the service you need for your vehicle</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {services.map((service) => {
                    const Icon = service.icon;
                    const isSelected = bookingData.service === service.name;
                    return (
                      <div
                        key={service.id}
                        onClick={() => handleServiceSelect(service)}
                        className={`border rounded-xl p-6 cursor-pointer transition-all duration-300
                          ${isSelected 
                            ? 'border-blue-600 bg-blue-50 shadow-lg' 
                            : 'border-gray-200 hover:border-blue-300 hover:shadow-md'}`}
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-lg ${isSelected ? 'bg-blue-600' : 'bg-blue-100'}`}>
                            <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800 mb-1">{service.name}</h3>
                            <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-blue-600 font-medium">{service.price}</span>
                              <span className="text-gray-500 flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {service.duration}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Choose Date & Time */}
            {step === 2 && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Calendar className="w-6 h-6 text-blue-600 mr-2" />
                  Choose Date & Time
                </h2>
                <p className="text-gray-600 mb-8">Select your preferred appointment slot</p>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Date Selection */}
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-4 flex items-center">
                      <Calendar className="w-4 h-4 text-blue-600 mr-2" />
                      Available Dates
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {availableDates.map((date) => {
                        const formattedDate = new Date(date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric'
                        });
                        const isSelected = bookingData.date === date;
                        return (
                          <button
                            key={date}
                            onClick={() => setBookingData({...bookingData, date})}
                            className={`p-3 rounded-lg border transition-all
                              ${isSelected 
                                ? 'border-blue-600 bg-blue-50 text-blue-600' 
                                : 'border-gray-200 hover:border-blue-300'}`}
                          >
                            {formattedDate}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-4 flex items-center">
                      <Clock className="w-4 h-4 text-blue-600 mr-2" />
                      Available Times
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((time) => {
                        const isSelected = bookingData.time === time;
                        return (
                          <button
                            key={time}
                            onClick={() => setBookingData({...bookingData, time})}
                            disabled={!bookingData.date}
                            className={`p-3 rounded-lg border transition-all
                              ${!bookingData.date ? 'opacity-50 cursor-not-allowed' : ''}
                              ${isSelected 
                                ? 'border-blue-600 bg-blue-50 text-blue-600' 
                                : 'border-gray-200 hover:border-blue-300'}`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Personal Details */}
            {step === 3 && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <User className="w-6 h-6 text-blue-600 mr-2" />
                  Your Details
                </h2>
                <p className="text-gray-600 mb-8">Please provide your contact information and vehicle details</p>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="name"
                        value={bookingData.name}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={bookingData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        name="phone"
                        value={bookingData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="+256 700 123 456"
                      />
                    </div>
                  </div>

                  {/* Vehicle Make */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Vehicle Make *
                    </label>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <select
                        name="vehicle"
                        value={bookingData.vehicle}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                      >
                        <option value="">Select make</option>
                        {vehicleMakes.map((make) => (
                          <option key={make} value={make}>{make}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Vehicle Model */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Vehicle Model
                    </label>
                    <input
                        type="text"
                        name="model"
                        value={bookingData.model}
                        onChange={handleInputChange}
                        className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Corolla, Civic"
                      />
                  </div>

                  {/* Vehicle Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Vehicle Year
                    </label>
                    <select
                      name="year"
                      value={bookingData.year}
                      onChange={handleInputChange}
                      className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                    >
                      <option value="">Select year</option>
                      {vehicleYears.map((year) => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  {/* Additional Message */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      name="message"
                      value={bookingData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Any specific issues or requests..."
                    ></textarea>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <CheckCircle className="w-6 h-6 text-blue-600 mr-2" />
                  Confirm Your Booking
                </h2>
                <p className="text-gray-600 mb-8">Please review your booking details before confirming</p>

                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h3 className="font-semibold text-gray-800 mb-4">Booking Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Service:</span>
                      <span className="font-medium text-gray-800">{bookingData.service}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium text-gray-800">
                        {bookingData.date && new Date(bookingData.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium text-gray-800">{bookingData.time}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium text-gray-800">{bookingData.name}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-medium text-gray-800">
                        {bookingData.vehicle} {bookingData.model} {bookingData.year}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-100 rounded-lg">
                    <p className="text-blue-800 text-sm flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2" />
                      Please arrive 10 minutes before your scheduled time
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-between">
              <button
                onClick={handlePrevious}
                disabled={step === 1}
                className={`px-6 py-3 rounded-lg font-medium flex items-center space-x-2
                  ${step === 1 
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'}`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {step < 4 ? (
                <button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className={`px-8 py-3 rounded-lg font-medium flex items-center space-x-2
                    ${isStepValid()
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-8 py-3 rounded-lg font-medium bg-green-600 text-white hover:bg-green-700 flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Confirm Booking</span>
                </button>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Fast Service</h3>
              <p className="text-gray-600 text-sm">Most services completed within 24 hours</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Warranty Included</h3>
              <p className="text-gray-600 text-sm">12-month warranty on all repairs</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Flexible Payment</h3>
              <p className="text-gray-600 text-sm">Pay online or at the workshop</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {bookingComplete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 relative animate-fade-in">
            <button 
              onClick={() => setBookingComplete(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Booking Confirmed!
              </h3>
              
              <p className="text-gray-600 mb-6">
                Your appointment has been successfully scheduled. We've sent a confirmation email with all the details.
              </p>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-blue-800 font-medium mb-2">Booking Reference:</p>
                <p className="text-lg font-bold text-blue-600">GRZ-{Math.floor(Math.random() * 10000)}</p>
              </div>
              
              <p className="text-sm text-gray-500">
                A confirmation SMS has been sent to {bookingData.phone}
              </p>
            </div>
          </div>
        </div>
      )}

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

export default BookingPage;