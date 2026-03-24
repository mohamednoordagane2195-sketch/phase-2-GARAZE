import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, MapPin, DollarSign, XCircle, CheckCircle, 
  Wrench, Droplet, Gauge, Wind, Settings, Battery, X, Eye,
  Search, Filter, ChevronLeft, ChevronRight, Trash2, RefreshCw
} from 'lucide-react';
import { getAllBookings, updateBooking, deleteBooking } from '../../js/bookings';

// Service icons mapping (for display)
const serviceIcons = {
  'Oil Change': Droplet,
  'Tire Rotation': Gauge,
  'Brake Inspection': Settings,
  'Engine Diagnostic': Wrench,
  'Battery Replacement': Battery,
  'AC Service': Wind,
};

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal states
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [approvingId, setApprovingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm('Approve this booking? The status will change from pending to approval.')) return;
    setApprovingId(id);
    try {
      const updated = await updateBooking(id, { status: 'approval' });
      setBookings(prev => prev.map(b => b.id === id ? updated : b));
    } catch (error) {
      alert('Failed to approve booking: ' + error.message);
    } finally {
      setApprovingId(null);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking? It will be deleted permanently.')) return;
    try {
      await deleteBooking(id);
      setBookings(prev => prev.filter(b => b.id !== id));
    } catch (error) {
      alert('Failed to cancel booking: ' + error.message);
    }
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approval': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Filter bookings
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.service.toLowerCase().includes(search.toLowerCase()) ||
      booking.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      booking.plate.toLowerCase().includes(search.toLowerCase()) ||
      booking.userId?.toString().includes(search);
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate statistics with updated status names
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const approvalCount = bookings.filter(b => b.status === 'approval').length;
  const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;
  const totalCount = bookings.length;

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBookings = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manage Bookings</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage all customer bookings. Approve pending requests.</p>
        </div>
        <button
          onClick={fetchBookings}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <RefreshCw size={18} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Bookings</p>
            <p className="text-xl font-bold text-gray-800">{totalCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-yellow-100 p-2 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-xl font-bold text-gray-800">{pendingCount}</p>
            <p className="text-xs text-gray-400">Awaiting approval</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Approved</p>
            <p className="text-xl font-bold text-gray-800">{approvalCount}</p>
            <p className="text-xs text-gray-400">Confirmed appointments</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-red-100 p-2 rounded-lg">
            <XCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Cancelled</p>
            <p className="text-xl font-bold text-gray-800">{cancelledCount}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by service, vehicle, plate, user ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-transparent border-none outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approval">Approved</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Bookings table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Service</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Customer</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Vehicle</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Date/Time</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Location</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Price</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedBookings.map((booking) => {
                const IconComponent = serviceIcons[booking.service] || Wrench;
                return (
                  <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="bg-blue-100 p-1 rounded">
                          <IconComponent size={16} className="text-blue-600" />
                        </div>
                        <span className="text-sm text-gray-800">{booking.service}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600">User #{booking.userId}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-800">{booking.vehicle}</span>
                      <span className="text-xs text-gray-500 block">{booking.plate}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600">
                        {new Date(booking.date).toLocaleDateString()} {booking.time}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{booking.location}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-800">Ksh {booking.price}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status === 'pending' ? 'Pending' : 
                         booking.status === 'approval' ? 'Approved' : 
                         booking.status === 'cancelled' ? 'Cancelled' : booking.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(booking)}
                          className="p-1 text-gray-500 hover:text-blue-600 rounded transition"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        {booking.status === 'pending' && (
                          <button
                            onClick={() => handleApprove(booking.id)}
                            disabled={approvingId === booking.id}
                            className="p-1 text-gray-500 hover:text-green-600 rounded transition disabled:opacity-50"
                            title="Approve Booking"
                          >
                            {approvingId === booking.id ? (
                              <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <CheckCircle size={16} />
                            )}
                          </button>
                        )}
                        <button
                          onClick={() => handleCancel(booking.id)}
                          className="p-1 text-gray-500 hover:text-red-600 rounded transition"
                          title="Cancel/Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginatedBookings.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-gray-500">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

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
                <div className="bg-blue-100 p-2 rounded-lg">
                  {React.createElement(serviceIcons[selectedBooking.service] || Wrench, { 
                    className: "w-5 h-5 text-blue-600"
                  })}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{selectedBooking.service}</p>
                  <p className="text-sm text-gray-600">ID: #{selectedBooking.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-gray-500">Customer ID</p>
                  <p className="text-sm font-medium">{selectedBooking.userId}</p>
                </div>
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
                <div>
                  <p className="text-xs text-gray-500">Status</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium inline-block mt-1 ${getStatusColor(selectedBooking.status)}`}>
                    {selectedBooking.status === 'pending' ? 'Pending' : 
                     selectedBooking.status === 'approval' ? 'Approved' : 
                     selectedBooking.status === 'cancelled' ? 'Cancelled' : selectedBooking.status}
                  </span>
                </div>
              </div>
              {selectedBooking.status === 'pending' && (
                <div className="mt-4 pt-3 border-t">
                  <button
                    onClick={() => {
                      handleApprove(selectedBooking.id);
                      setShowDetailsModal(false);
                    }}
                    className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} />
                    <span>Approve This Booking</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBookings;