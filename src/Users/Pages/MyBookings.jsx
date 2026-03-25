import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, Clock, MapPin, DollarSign, XCircle, RefreshCw, 
  Wrench, Droplet, Gauge, Wind, Settings, Battery, X, Eye,
  Plus, Edit2, Trash2, ClipboardList, CheckCircle, AlertCircle
} from 'lucide-react';
import { getUserBookings, createBooking, updateBooking, deleteBooking } from '../../js/bookings';

// Service options with icons
const serviceOptions = [
  { id: 'oil', name: 'Oil Change', icon: Droplet, price: 450 },
  { id: 'tire', name: 'Tire Rotation', icon: Gauge, price: 600 },
  { id: 'brake', name: 'Brake Inspection', icon: Settings, price: 800 },
  { id: 'engine', name: 'Engine Diagnostic', icon: Wrench, price: 1200 },
  { id: 'battery', name: 'Battery Replacement', icon: Battery, price: 1500 },
  { id: 'ac', name: 'AC Service', icon: Wind, price: 1000 },
];

function MyBookings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null); // holds booking being edited
  const [bookingForm, setBookingForm] = useState({
    serviceId: '',
    vehicle: '',
    plate: '',
    date: '',
    time: '',
    location: 'Main Workshop',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    try {
      const userData = JSON.parse(userStr);
      setUser(userData);
    } catch (e) {
      console.error('Failed to parse user data', e);
      navigate('/login');
    }
  }, [navigate]);

  // Fetch bookings when user is loaded
  useEffect(() => {
    if (!user) return;
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const data = await getUserBookings(user.id);
        setBookings(data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user]);

  // Calculate statistics
  const pendingCount = bookings.filter(booking => booking.status === 'pending').length;
  const approvalCount = bookings.filter(booking => booking.status === 'approval').length;
  const allCount = bookings.length;

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'all') return true;
    return booking.status === activeTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approval': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setBookingForm({
      serviceId: serviceOptions.find(s => s.name === booking.service)?.id || '',
      vehicle: booking.vehicle,
      plate: booking.plate,
      date: booking.date,
      time: booking.time,
      location: booking.location,
    });
    setShowBookingModal(true);
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await deleteBooking(id); // permanently remove from database
      setBookings(prev => prev.filter(b => b.id !== id)); // remove from state
    } catch (error) {
      alert('Failed to cancel booking: ' + error.message);
    }
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateBookingForm = () => {
    const errors = {};
    if (!bookingForm.serviceId) errors.serviceId = 'Please select a service';
    if (!bookingForm.vehicle.trim()) errors.vehicle = 'Vehicle model is required';
    if (!bookingForm.plate.trim()) errors.plate = 'License plate is required';
    if (!bookingForm.date) errors.date = 'Date is required';
    if (!bookingForm.time) errors.time = 'Time is required';
    return errors;
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const errors = validateBookingForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const selectedService = serviceOptions.find(s => s.id === bookingForm.serviceId);
      const bookingPayload = {
        userId: user.id,
        service: selectedService.name,
        vehicle: bookingForm.vehicle,
        plate: bookingForm.plate,
        date: bookingForm.date,
        time: bookingForm.time,
        location: bookingForm.location,
        price: selectedService.price,
        status: 'pending', // Default status for new bookings
      };

      if (editingBooking) {
        // Update existing booking
        const updated = await updateBooking(editingBooking.id, bookingPayload);
        setBookings(prev => prev.map(b => b.id === editingBooking.id ? updated : b));
      } else {
        // Create new booking
        const newBooking = { ...bookingPayload, createdAt: new Date().toISOString() };
        const created = await createBooking(newBooking);
        setBookings(prev => [...prev, created]);
      }

      // Close modal and reset
      setShowBookingModal(false);
      setEditingBooking(null);
      setBookingForm({
        serviceId: '',
        vehicle: '',
        plate: '',
        date: '',
        time: '',
        location: 'Main Workshop',
      });
    } catch (error) {
      alert('Failed to save booking: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setEditingBooking(null);
    setBookingForm({
      serviceId: '',
      vehicle: '',
      plate: '',
      date: '',
      time: '',
      location: 'Main Workshop',
    });
    setFormErrors({});
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Bookings</h1>
            <p className="text-blue-100 mt-1">View and manage all your service appointments</p>
          </div>
          <button
            onClick={() => {
              setEditingBooking(null);
              setShowBookingModal(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-yellow-400 text-blue-900 rounded-lg font-semibold hover:bg-yellow-300 transition shadow-lg"
          >
            <Calendar size={20} />
            <span>Book New Service</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards - Clickable Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setActiveTab('pending')}
          className={`bg-white rounded-xl shadow-md p-5 border-l-4 border-yellow-500 hover:shadow-lg transition cursor-pointer ${
            activeTab === 'pending' ? 'ring-2 ring-yellow-500 ring-offset-2' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Pending Bookings</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{pendingCount}</p>
              <p className="text-xs text-gray-400 mt-1">Awaiting confirmation</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <ClipboardList className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('approval')}
          className={`bg-white rounded-xl shadow-md p-5 border-l-4 border-green-500 hover:shadow-lg transition cursor-pointer ${
            activeTab === 'approval' ? 'ring-2 ring-green-500 ring-offset-2' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Approved Bookings</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{approvalCount}</p>
              <p className="text-xs text-gray-400 mt-1">Confirmed appointments</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('all')}
          className={`bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-500 hover:shadow-lg transition cursor-pointer ${
            activeTab === 'all' ? 'ring-2 ring-blue-500 ring-offset-2' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{allCount}</p>
              <p className="text-xs text-gray-400 mt-1">All service requests</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <AlertCircle className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter tabs - Now showing as filter indicators */}
      <div className="flex gap-2 border-b pb-2">
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-5 py-2 text-sm font-medium capitalize rounded-t-lg transition ${
            activeTab === 'pending'
              ? 'bg-yellow-500 text-white shadow'
              : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-50'
          }`}
        >
          Pending ({pendingCount})
        </button>
        <button
          onClick={() => setActiveTab('approval')}
          className={`px-5 py-2 text-sm font-medium capitalize rounded-t-lg transition ${
            activeTab === 'approval'
              ? 'bg-green-500 text-white shadow'
              : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
          }`}
        >
          Approved ({approvalCount})
        </button>
        <button
          onClick={() => setActiveTab('all')}
          className={`px-5 py-2 text-sm font-medium capitalize rounded-t-lg transition ${
            activeTab === 'all'
              ? 'bg-blue-600 text-white shadow'
              : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
          }`}
        >
          All ({allCount})
        </button>
      </div>

      {/* Booking cards */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center text-gray-500 border-2 border-dashed">
          <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-lg">No {activeTab === 'pending' ? 'pending' : activeTab === 'approval' ? 'approved' : ''} bookings found.</p>
          <button
            onClick={() => {
              setEditingBooking(null);
              setShowBookingModal(true);
            }}
            className="inline-block mt-4 text-blue-600 hover:underline"
          >
            Book your first service now →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredBookings.map((booking) => {
            const IconComponent = serviceOptions.find(s => s.name === booking.service)?.icon || Wrench;
            return (
              <div
                key={booking.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition border-l-4"
                style={{ borderLeftColor: 
                  booking.status === 'pending' ? '#eab308' : 
                  booking.status === 'approval' ? '#22c55e' : '#ef4444'
                }}
              >
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg ${
                        booking.status === 'pending' ? 'bg-yellow-100' :
                        booking.status === 'approval' ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        <IconComponent className={`w-6 h-6 ${
                          booking.status === 'pending' ? 'text-yellow-600' :
                          booking.status === 'approval' ? 'text-green-600' : 'text-red-600'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{booking.service}</h3>
                        <p className="text-sm text-gray-600">{booking.vehicle} • {booking.plate}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} className="text-blue-500" />
                      <span className="text-gray-700">
                        {new Date(booking.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock size={16} className="text-blue-500" />
                      <span className="text-gray-700">{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={16} className="text-blue-500" />
                      <span className="text-gray-700">{booking.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span className="text-blue-500 font-bold">Ksh</span>
                      <span className="text-gray-800">{booking.price}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-between items-center border-t pt-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewDetails(booking)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 group"
                      >
                        <Eye size={16} />
                        <span>View</span>
                      </button>
                      {booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleEdit(booking)}
                            className="text-amber-600 hover:text-amber-800 text-sm font-medium flex items-center gap-1"
                          >
                            <Edit2 size={14} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleCancel(booking.id)}
                            className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center gap-1"
                          >
                            <Trash2 size={14} />
                            <span>Cancel</span>
                          </button>
                        </>
                      )}
                    </div>
                    {booking.status === 'pending' && (
                      <span className="text-xs text-gray-500">
                        You can edit or cancel until 24h before
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking / Edit Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeBookingModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {editingBooking ? 'Edit Booking' : 'Book a Service'}
            </h2>
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              {/* Service Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Type *</label>
                <select
                  name="serviceId"
                  value={bookingForm.serviceId}
                  onChange={handleBookingChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.serviceId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} - Ksh {service.price}
                    </option>
                  ))}
                </select>
                {formErrors.serviceId && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.serviceId}</p>
                )}
              </div>

              {/* Vehicle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Model *</label>
                <input
                  type="text"
                  name="vehicle"
                  value={bookingForm.vehicle}
                  onChange={handleBookingChange}
                  placeholder="e.g. Honda Civic 2018"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.vehicle ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.vehicle && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.vehicle}</p>
                )}
              </div>

              {/* License Plate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">License Plate *</label>
                <input
                  type="text"
                  name="plate"
                  value={bookingForm.plate}
                  onChange={handleBookingChange}
                  placeholder="e.g. XYZ 789"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.plate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.plate && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.plate}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={bookingForm.date}
                  onChange={handleBookingChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.date ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.date && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.date}</p>
                )}
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                <input
                  type="time"
                  name="time"
                  value={bookingForm.time}
                  onChange={handleBookingChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.time ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.time && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.time}</p>
                )}
              </div>

              {/* Location (static) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  name="location"
                  value={bookingForm.location}
                  onChange={handleBookingChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  readOnly
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    {editingBooking ? <Edit2 size={20} /> : <Plus size={20} />}
                    <span>{editingBooking ? 'Update Booking' : 'Confirm Booking'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 relative">
            <button
              onClick={() => setShowDetailsModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Booking Details</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-2 border-b">
                <div className={`p-2 rounded-lg ${
                  selectedBooking.status === 'pending' ? 'bg-yellow-100' :
                  selectedBooking.status === 'approval' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {React.createElement(serviceOptions.find(s => s.name === selectedBooking.service)?.icon || Wrench, { 
                    className: `w-5 h-5 ${
                      selectedBooking.status === 'pending' ? 'text-yellow-600' :
                      selectedBooking.status === 'approval' ? 'text-green-600' : 'text-red-600'
                    }`
                  })}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{selectedBooking.service}</p>
                  <p className="text-sm text-gray-600">ID: #{selectedBooking.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-gray-500">Vehicle</p>
                  <p className="text-sm font-medium">{selectedBooking.vehicle} ({selectedBooking.plate})</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Date & Time</p>
                  <p className="text-sm font-medium">
                    {new Date(selectedBooking.date).toLocaleDateString()} at {selectedBooking.time}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm font-medium">{selectedBooking.location}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-sm font-medium">Ksh {selectedBooking.price}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium inline-block mt-1 ${getStatusColor(selectedBooking.status)}`}>
                  {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyBookings;