import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Car, Wrench, BarChart3, PieChart as PieChartIcon, 
  TrendingUp, DollarSign, Clock 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer 
} from 'recharts';
import { getUserBookings } from '../../js/bookings';
import { getUserVehicles } from '../../js/vehicles';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec489a'];

const DashboardOverview = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load user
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

  // Fetch bookings and vehicles
  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const [bookingsData, vehiclesData] = await Promise.all([
          getUserBookings(user.id),
          getUserVehicles(user.id),
        ]);

        setBookings(bookingsData);
        setVehicles(vehiclesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  // Calculate stats
  const totalBookings = bookings.length;
  const totalVehicles = vehicles.length;
  const totalServices = bookings.filter(b => b.status !== 'cancelled').length;

  // Prepare data for Bar Chart (Monthly Bookings)
  const getMonthlyData = () => {
    const months = {};
    const last6Months = [];
    const currentDate = new Date();
    
    // Create last 6 months labels
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      const monthYear = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      last6Months.push(monthYear);
      months[monthYear] = 0;
    }
    
    // Fill with actual booking data
    bookings.forEach(booking => {
      const date = new Date(booking.date);
      const monthYear = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      if (months[monthYear] !== undefined) {
        months[monthYear]++;
      }
    });
    
    return last6Months.map(month => ({
      name: month,
      bookings: months[month]
    }));
  };

  // Prepare data for Pie Chart (Service Distribution)
  const getServiceDistribution = () => {
    const services = {};
    bookings.forEach(booking => {
      if (booking.status !== 'cancelled') {
        services[booking.service] = (services[booking.service] || 0) + 1;
      }
    });
    return Object.entries(services).map(([name, value]) => ({ name, value }));
  };

  // Prepare data for Line Chart (Booking Trends by Day of Week)
  const getWeeklyTrend = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayCount = new Array(7).fill(0);
    
    bookings.forEach(booking => {
      const date = new Date(booking.date);
      const dayOfWeek = date.getDay();
      dayCount[dayOfWeek]++;
    });
    
    return days.map((day, index) => ({
      day: day.substring(0, 3),
      bookings: dayCount[index]
    }));
  };

  const monthlyData = getMonthlyData();
  const serviceData = getServiceDistribution();
  const weeklyData = getWeeklyTrend();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-blue-100 mt-1">Welcome back, {user?.name || 'User'}! Here's your service summary</p>
        </div>
      </div>

      {/* Stats Cards - Only 3 cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-800">{totalBookings}</p>
              <p className="text-xs text-gray-400 mt-1">All time appointments</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Vehicles</p>
              <p className="text-3xl font-bold text-gray-800">{totalVehicles}</p>
              <p className="text-xs text-gray-400 mt-1">Registered vehicles</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Car className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Services</p>
              <p className="text-3xl font-bold text-gray-800">{totalServices}</p>
              <p className="text-xs text-gray-400 mt-1">Completed & upcoming</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Wrench className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Monthly Bookings */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Monthly Booking Trends</h2>
          </div>
          {monthlyData.some(data => data.bookings > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  formatter={(value) => [`Ksh{value} bookings`, 'Bookings']}
                />
                <Legend />
                <Bar dataKey="bookings" fill="#3b82f6" name="Bookings" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-gray-500">
              <Calendar className="w-12 h-12 text-gray-300 mb-2" />
              <p>No booking data available yet</p>
              <p className="text-sm">Book your first service to see trends</p>
            </div>
          )}
        </div>

        {/* Pie Chart - Service Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <PieChartIcon className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Service Distribution</h2>
          </div>
          {serviceData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  formatter={(value) => [`${value} bookings`, 'Count']}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-gray-500">
              <Wrench className="w-12 h-12 text-gray-300 mb-2" />
              <p>No service data available</p>
              <p className="text-sm">Complete services to see distribution</p>
            </div>
          )}
        </div>

        {/* Line Chart - Weekly Booking Trends */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Weekly Booking Trends</h2>
          </div>
          {weeklyData.some(data => data.bookings > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  formatter={(value) => [`${value} bookings`, 'Bookings']}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Bookings"
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-gray-500">
              <Clock className="w-12 h-12 text-gray-300 mb-2" />
              <p>No weekly data available</p>
              <p className="text-sm">Bookings will appear here as you schedule services</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats Summary */}
      {totalBookings > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Quick Summary</h3>
              <p className="text-sm text-gray-600 mt-1">Your service activity at a glance</p>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{totalServices}</p>
                <p className="text-xs text-gray-500">Services Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {bookings.filter(b => b.status === 'upcoming').length}
                </p>
                <p className="text-xs text-gray-500">Upcoming</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{totalVehicles}</p>
                <p className="text-xs text-gray-500">Active Vehicles</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardOverview;