import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Calendar, Wrench, Package, Car, CheckCircle, XCircle, Clock,
  TrendingUp, PieChart as PieChartIcon, BarChart3, ArrowRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer 
} from 'recharts';
import { getAllUsers } from '../../js/users';
import { getAllBookings } from '../../js/bookings';
import { getAllMechanics } from '../../js/mechanics';
import { getAllServices } from '../../js/services';
import { getAllVehicles } from '../../js/vehicles';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const DashboardOverview = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    mechanics: 0,
    services: 0,
    vehicles: 0,
  });
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [users, bookings, mechanics, services, vehicles] = await Promise.all([
        getAllUsers(),
        getAllBookings(),
        getAllMechanics(),
        getAllServices(),
        getAllVehicles(),
      ]);

      setBookings(bookings);
      setServices(services);
      setStats({
        users: users.length,
        bookings: bookings.length,
        mechanics: mechanics.length,
        services: services.length,
        vehicles: vehicles.length,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Prepare chart data
  const getMonthlyBookings = () => {
    const months = {};
    bookings.forEach(b => {
      const date = new Date(b.date);
      const monthYear = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      months[monthYear] = (months[monthYear] || 0) + 1;
    });
    return Object.entries(months).map(([name, value]) => ({ name, value }));
  };

  const getServiceDistribution = () => {
    const serviceCount = {};
    bookings.forEach(b => {
      serviceCount[b.service] = (serviceCount[b.service] || 0) + 1;
    });
    return Object.entries(serviceCount).map(([name, value]) => ({ name, value }));
  };

  const getBookingStatusDistribution = () => {
    const statusCount = {};
    bookings.forEach(b => {
      statusCount[b.status] = (statusCount[b.status] || 0) + 1;
    });
    return Object.entries(statusCount).map(([name, value]) => ({ name, value }));
  };

  const monthlyData = getMonthlyBookings();
  const serviceData = getServiceDistribution();
  const statusData = getBookingStatusDistribution();

  const quickActions = [
    { label: 'Manage Users', icon: Users, path: '/admin/users', color: 'bg-blue-600' },
    { label: 'Manage Bookings', icon: Calendar, path: '/admin/bookings', color: 'bg-green-600' },
    { label: 'Manage Vehicles', icon: Car, path: '/admin/vehicles', color: 'bg-purple-600' },
    { label: 'Services Catalog', icon: Package, path: '/admin/services', color: 'bg-yellow-600' },
    { label: 'Mechanics', icon: Wrench, path: '/admin/mechanics', color: 'bg-red-600' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
          <Clock size={18} />
          <span className="text-sm font-medium">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="text-2xl font-bold text-gray-800">{stats.users}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
          <div className="bg-green-100 p-3 rounded-lg">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Bookings</p>
            <p className="text-2xl font-bold text-gray-800">{stats.bookings}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
          <div className="bg-purple-100 p-3 rounded-lg">
            <Wrench className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Mechanics</p>
            <p className="text-2xl font-bold text-gray-800">{stats.mechanics}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
          <div className="bg-yellow-100 p-3 rounded-lg">
            <Package className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Services</p>
            <p className="text-2xl font-bold text-gray-800">{stats.services}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
          <div className="bg-red-100 p-3 rounded-lg">
            <Car className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Vehicles</p>
            <p className="text-2xl font-bold text-gray-800">{stats.vehicles}</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Bookings Line Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Monthly Bookings</h2>
          </div>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} name="Bookings" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">No booking data available</div>
          )}
        </div>

        {/* Booking Status Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <PieChartIcon className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Booking Status</h2>
          </div>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">No booking data available</div>
          )}
        </div>

        {/* Services Distribution Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Bookings by Service</h2>
          </div>
          {serviceData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={serviceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#3b82f6" name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">No service booking data available</div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.path}
                to={action.path}
                className={`${action.color} text-white rounded-lg p-4 flex flex-col items-center text-center hover:opacity-90 transition group`}
              >
                <Icon size={28} className="mb-2" />
                <span className="text-sm font-medium">{action.label}</span>
                <ArrowRight size={16} className="mt-2 opacity-0 group-hover:opacity-100 transition" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Bookings Preview (optional) */}
      {bookings.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Bookings</h2>
          <div className="space-y-3">
            {bookings.slice(0, 5).map(booking => (
              <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    booking.status === 'upcoming' ? 'bg-blue-100' :
                    booking.status === 'approved' ? 'bg-green-100' :
                    booking.status === 'past' ? 'bg-gray-100' : 'bg-red-100'
                  }`}>
                    <Calendar className={`w-4 h-4 ${
                      booking.status === 'upcoming' ? 'text-blue-600' :
                      booking.status === 'approved' ? 'text-green-600' :
                      booking.status === 'past' ? 'text-gray-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{booking.service}</p>
                    <p className="text-xs text-gray-500">{booking.vehicle} • {booking.plate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">
                    {new Date(booking.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-500">{booking.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-right">
            <Link to="/admin/bookings" className="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center">
              View all bookings <ArrowRight size={14} className="ml-1" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardOverview;