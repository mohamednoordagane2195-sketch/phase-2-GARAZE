import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard,
  Calendar,
  Car,
  History,
  CreditCard,
  Bell,
  Heart,
  User,
  HelpCircle,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Search,
  Settings,
  ChevronDown
} from "lucide-react";

const Usersdashbord = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get user from localStorage
  const [user, setUser] = useState({ fullName: '', email: '' });

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
      } catch (e) {
        console.error('Failed to parse user data', e);
      }
    } else {
      // If no user, redirect to login
      navigate('/login');
    }
  }, [navigate]);

  const toggleSidebar = () => setCollapsed(!collapsed);
  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken'); // if you have token
    navigate('/login');
  };

  const navLinks = [
    { to: "/dashboard", label: "Dashboard Overview", icon: LayoutDashboard },
    { to: "/dashboard/bookings", label: "My Bookings", icon: Calendar },
    { to: "/dashboard/vehicles", label: "My Vehicles", icon: Car },
    { to: "/dashboard/history", label: "Service History", icon: History },
    
    { to: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { to: "/dashboard/favorites", label: "Favorites", icon: Heart },
    { to: "/dashboard/profile", label: "Profile Settings", icon: User },
    { to: "/dashboard/support", label: "Support", icon: HelpCircle },
  ];

  const isActive = (path) => location.pathname === path;

  // Get display name: prefer fullName, fallback to email
  const displayName = user.fullName || user.email?.split('@')[0] || 'User';

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`bg-blue-600 text-white flex flex-col transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo area with collapse button */}
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
          {!collapsed && (
            <span className="text-2xl font-bold">
              GAR<span className="text-yellow-300">AZE</span>
            </span>
          )}
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-lg hover:bg-blue-700 transition"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition group ${
                  active ? "bg-blue-700" : "hover:bg-blue-700"
                }`}
              >
                <Icon size={20} />
                {!collapsed && <span className="text-sm font-medium">{link.label}</span>}
                {collapsed && (
                  <span className="absolute left-16 bg-blue-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-10">
                    {link.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout at bottom */}
        <div className="p-4 border-t border-blue-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <LogOut size={20} />
            {!collapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-2">
            {/* Mobile menu toggle */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-semibold text-gray-800">User Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar - hidden on small screens */}
            <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none ml-2 text-sm w-48"
              />
            </div>

            {/* Notification Bell */}
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={toggleProfile}
                className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
                  <User size={16} />
                </div>
                <span className="hidden sm:inline text-sm font-medium text-gray-700">{displayName}</span>
                <ChevronDown size={16} className="text-gray-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20">
                  <Link
                    to="/dashboard/profile"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setProfileOpen(false)}
                  >
                    <User size={16} />
                    Profile
                  </Link>
                  <Link
                    to="/dashboard/settings"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setProfileOpen(false)}
                  >
                    <Settings size={16} />
                    Settings
                  </Link>
                  <hr className="my-2" />
                  <button
                    onClick={() => {
                      handleLogout();
                      setProfileOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content - scrollable */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-white text-center p-4 border-t text-gray-600 flex-shrink-0">
          © {new Date().getFullYear()} GARAZE. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Usersdashbord;