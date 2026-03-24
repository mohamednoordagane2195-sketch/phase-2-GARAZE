// src/Admin/Layouts/AdminDashboard.jsx
import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard,
  Calendar,
  Users,
  Car,
  Wrench,
  UserCog,
  BarChart,
  CreditCard,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Search,
  ChevronDown,
  User
} from "lucide-react";

const AdminDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => setCollapsed(!collapsed);
  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLogout = () => {
    // Clear admin session
    localStorage.removeItem('admin');
    // Redirect to admin login
    navigate('/admin/login');
  };

  const navLinks = [
    { to: "/admin", label: "Dashboard Overview", icon: LayoutDashboard },
    { to: "/admin/bookings", label: "Manage Bookings", icon: Calendar },
    { to: "/admin/users", label: "Manage Users", icon: Users },
    { to: "/admin/vehicles", label: "Manage Vehicles", icon: Car },
    { to: "/admin/services", label: "Services Catalog", icon: Wrench },
    { to: "/admin/mechanics", label: "Mechanics", icon: UserCog },
    { to: "/admin/reports", label: "Reports & Analytics", icon: BarChart },
    { to: "/admin/notifications", label: "Notifications", icon: Bell },
    { to: "/admin/settings", label: "Settings", icon: Settings },
   
  ];

  const isActive = (path) => location.pathname === path;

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
              GAR<span className="text-yellow-300">AZE</span> Admin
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
            <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar */}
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
                <span className="hidden sm:inline text-sm font-medium text-gray-700">Admin</span>
                <ChevronDown size={16} className="text-gray-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20">
                  <Link
                    to="/admin/settings"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setProfileOpen(false)}
                  >
                    <Settings size={16} />
                    Settings
                  </Link>
                  <hr className="my-2" />
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      handleLogout();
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

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-white text-center p-4 border-t text-gray-600 flex-shrink-0">
          © {new Date().getFullYear()} GARAZE Admin. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default AdminDashboard;