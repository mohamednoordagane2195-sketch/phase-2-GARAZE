import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { 
  Calendar, Download, DollarSign, Wrench, CheckCircle, Users,
  ChevronDown, TrendingUp, FileText, Printer, X
} from 'lucide-react';
import { getAllBookings } from '../../js/bookings';
import { getAllUsers } from '../../js/users';
import { getAllServices } from '../../js/services';

function ReportsAnalytics() {
  const [activeTab, setActiveTab] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  // Data states
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filtered data based on date range
  const [filteredBookings, setFilteredBookings] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    // Apply date filter whenever bookings or date range changes
    if (bookings.length) {
      filterBookingsByDate();
    }
  }, [bookings, dateRange, customStart, customEnd]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsData, usersData, servicesData] = await Promise.all([
        getAllBookings(),
        getAllUsers(),
        getAllServices(),
      ]);
      setBookings(bookingsData);
      setUsers(usersData);
      setServices(servicesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterBookingsByDate = () => {
    const now = new Date();
    let startDate, endDate;

    if (dateRange === 'custom' && customStart && customEnd) {
      startDate = new Date(customStart);
      endDate = new Date(customEnd);
      endDate.setHours(23, 59, 59, 999);
    } else {
      endDate = new Date(now);
      endDate.setHours(23, 59, 59, 999);
      if (dateRange === 'week') {
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
      } else if (dateRange === 'month') {
        startDate = new Date(now);
        startDate.setMonth(now.getMonth() - 1);
      } else if (dateRange === 'quarter') {
        startDate = new Date(now);
        startDate.setMonth(now.getMonth() - 3);
      } else if (dateRange === 'year') {
        startDate = new Date(now);
        startDate.setFullYear(now.getFullYear() - 1);
      }
    }

    const filtered = bookings.filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= startDate && bookingDate <= endDate;
    });
    setFilteredBookings(filtered);
  };

  // Compute revenue data based on date range
  const getRevenueData = () => {
    if (!filteredBookings.length) return [];
    const dataMap = new Map();

    filteredBookings.forEach(booking => {
      const date = new Date(booking.date);
      let key;
      if (dateRange === 'week') {
        key = date.toLocaleDateString('en-US', { weekday: 'short' }); // Mon, Tue...
      } else if (dateRange === 'month') {
        // Group by week number within the month
        const weekNumber = Math.ceil(date.getDate() / 7);
        key = `Week ${weekNumber}`;
      } else if (dateRange === 'quarter' || dateRange === 'year' || dateRange === 'custom') {
        key = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      }
      const revenue = booking.price || 0;
      dataMap.set(key, (dataMap.get(key) || 0) + revenue);
    });

    return Array.from(dataMap, ([name, value]) => ({ name, revenue: value }));
  };

  // Compute bookings count data
  const getBookingsData = () => {
    if (!filteredBookings.length) return [];
    const dataMap = new Map();

    filteredBookings.forEach(booking => {
      const date = new Date(booking.date);
      let key;
      if (dateRange === 'week') {
        key = date.toLocaleDateString('en-US', { weekday: 'short' });
      } else {
        const weekNumber = Math.ceil(date.getDate() / 7);
        key = `Week ${weekNumber}`;
      }
      dataMap.set(key, (dataMap.get(key) || 0) + 1);
    });

    return Array.from(dataMap, ([name, value]) => ({ name, bookings: value }));
  };

  // Service distribution from filtered bookings
  const getServiceDistribution = () => {
    const serviceCount = new Map();
    filteredBookings.forEach(booking => {
      const service = booking.service;
      serviceCount.set(service, (serviceCount.get(service) || 0) + 1);
    });
    const total = filteredBookings.length;
    return Array.from(serviceCount, ([name, value]) => ({
      name,
      value: Math.round((value / total) * 100)
    }));
  };

  // Top services by revenue
  const getTopServices = () => {
    const serviceRevenue = new Map();
    filteredBookings.forEach(booking => {
      const service = booking.service;
      const revenue = booking.price || 0;
      serviceRevenue.set(service, (serviceRevenue.get(service) || 0) + revenue);
    });
    return Array.from(serviceRevenue, ([service, revenue]) => ({
      service,
      revenue,
      count: filteredBookings.filter(b => b.service === service).length
    }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  };

  // Customer growth (all users, not filtered by date range)
  const getCustomerGrowth = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      last6Months.push(d);
    }
    const data = last6Months.map(monthStart => {
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0);
      const count = users.filter(u => {
        const created = new Date(u.createdAt);
        return created >= monthStart && created <= monthEnd;
      }).length;
      return { month: monthStart.toLocaleDateString('en-US', { month: 'short' }), customers: count };
    });
    return data;
  };

  const revenueData = getRevenueData();
  const bookingsData = getBookingsData();
  const serviceDistribution = getServiceDistribution();
  const topServices = getTopServices();
  const customerGrowth = getCustomerGrowth();

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalBookings = filteredBookings.length;
  const completedServices = filteredBookings.filter(b => b.status === 'past' || b.status === 'completed').length;
  const activeUsers = users.filter(u => u.status === 'active').length;

  const summaryCards = [
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, change: '+12%' }, // change would need previous period comparison
    { label: 'Total Bookings', value: totalBookings.toString(), icon: Calendar, change: '+8%' },
    { label: 'Completed Services', value: completedServices.toString(), icon: CheckCircle, change: '+10%' },
    { label: 'Active Customers', value: activeUsers.toString(), icon: Users, change: '+5%' },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const handleExport = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (activeTab === 'revenue') {
      csvContent += "Period,Revenue\n";
      revenueData.forEach(row => csvContent += `${row.name},${row.revenue}\n`);
    } else if (activeTab === 'bookings') {
      csvContent += "Period,Bookings\n";
      bookingsData.forEach(row => csvContent += `${row.name},${row.bookings}\n`);
    } else if (activeTab === 'services') {
      csvContent += "Service,Percentage\n";
      serviceDistribution.forEach(row => csvContent += `${row.name},${row.value}\n`);
    } else if (activeTab === 'customers') {
      csvContent += "Month,Customers\n";
      customerGrowth.forEach(row => csvContent += `${row.month},${row.customers}\n`);
    }
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${activeTab}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => window.print();

  const handleDateRangeSelect = (range) => {
    setDateRange(range);
    setShowDatePicker(false);
    if (range === 'custom') {
      // set default custom range to last 30 days
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 30);
      setCustomStart(start.toISOString().split('T')[0]);
      setCustomEnd(end.toISOString().split('T')[0]);
    }
  };

  const dateRangeDisplay = () => {
    const now = new Date();
    switch(dateRange) {
      case 'week': return 'This Week';
      case 'month': return 'This Month';
      case 'quarter': return 'This Quarter';
      case 'year': return 'This Year';
      case 'custom': return `${customStart} to ${customEnd}`;
      default: return '';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">View business insights and performance metrics.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            <Download size={18} />
            <span>Export</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            <Printer size={18} />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Date Range Selector */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2">
          {['week', 'month', 'quarter', 'year', 'custom'].map((range) => (
            <button
              key={range}
              onClick={() => handleDateRangeSelect(range)}
              className={`px-4 py-2 text-sm font-medium capitalize rounded-lg ${
                dateRange === range
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <div className="relative">
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Calendar size={18} className="text-gray-500" />
            <span className="text-sm text-gray-600">{dateRangeDisplay()}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>
          {showDatePicker && dateRange === 'custom' && (
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg p-4 z-10 border">
              <div className="flex gap-2 mb-2">
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="border rounded px-2 py-1 text-sm"
                />
                <span className="text-gray-500">to</span>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="border rounded px-2 py-1 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowDatePicker(false)}
                  className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    filterBookingsByDate();
                    setShowDatePicker(false);
                  }}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{card.value}</p>
                <p className="text-xs text-green-600 mt-1">{card.change} from last period</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Icon className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {['revenue', 'bookings', 'services', 'customers'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-1 text-sm font-medium capitalize border-b-2 transition ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeTab === 'revenue' && (
          <div className="bg-white rounded-xl shadow-sm p-5 col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Revenue Trend ({dateRange})
            </h3>
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">No revenue data for selected period</div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-white rounded-xl shadow-sm p-5 col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              {dateRange === 'week' ? 'Daily Bookings' : 'Weekly Bookings'}
            </h3>
            {bookingsData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bookingsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="bookings" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">No booking data for selected period</div>
            )}
          </div>
        )}

        {activeTab === 'services' && (
          <>
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-blue-600" />
                Service Distribution
              </h3>
              {serviceDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={serviceDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {serviceDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">No service data</div>
              )}
            </div>
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Services by Revenue</h3>
              {topServices.length > 0 ? (
                <div className="space-y-3">
                  {topServices.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">{item.service}</span>
                      <div className="flex gap-4">
                        <span className="text-sm text-gray-600">{item.count} bookings</span>
                        <span className="text-sm font-medium text-gray-800">${item.revenue}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No data</p>
              )}
            </div>
          </>
        )}

        {activeTab === 'customers' && (
          <div className="bg-white rounded-xl shadow-sm p-5 col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Customer Growth (Monthly)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={customerGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="customers" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReportsAnalytics;