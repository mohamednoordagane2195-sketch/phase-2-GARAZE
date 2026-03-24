// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Main Website Pages
import HomePage from './components/HomePage';
import ServicesPage from './components/ServicesPage';
import BookingPage from './components/BookingPage';
import TutorialsPage from './components/TutorialsPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import Login from './components/login';
import Signup from './components/signup';

// User Dashboard Layout
import Usersdashbord from './Users/Layouts/Usersdashbord';

// User Dashboard Pages
import DashboardOverview from './Users/Pages/DashboardOverview';
import MyBookings from './Users/Pages/MyBookings';
import MyVehicles from './Users/Pages/MyVehicles';
import ServiceHistory from './Users/Pages/ServiceHistory';
import ProfileSettings from './Users/Pages/ProfileSettings';
import PaymentMethods from './Users/Pages/PaymentMethods';
import Notifications from './Users/Pages/Notifications';
import Support from './Users/Pages/Support';
import Favorites from './Users/Pages/Favorites';

// Admin Dashboard Layout
import AdminDashboard from './Admin/Layouts/AdminDashboard';

// Admin Dashboard Pages
import AdminDashboardOverview from './Admin/Pages/DashboardOverview';
import ManageBookings from './Admin/Pages/ManageBookings';
import ManageUsers from './Admin/Pages/ManageUsers';
import ManageVehicles from './Admin/Pages/ManageVehicles';
import ServicesCatalog from './Admin/Pages/ServicesCatalog';
import Mechanics from './Admin/Pages/Mechanics';
import ReportsAnalytics from './Admin/Pages/ReportsAnalytics';
import PaymentsInvoices from './Admin/Pages/PaymentsInvoices';
import AdminNotifications from './Admin/Pages/Notifications';
import AdminSettings from './Admin/Pages/Settings';
import SupportTickets from './Admin/Pages/SupportTickets';
import AdminLogin from './components/Adminlogin';

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Website Routes (show Navbar) */}
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <HomePage />
              </main>
            </div>
          }
        />
        <Route
          path="/services"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <ServicesPage />
              </main>
            </div>
          }
        />
        <Route
          path="/booking"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <BookingPage />
              </main>
            </div>
          }
        />
        <Route
          path="/tutorials"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <TutorialsPage />
              </main>
            </div>
          }
        />
        <Route
          path="/about"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <AboutPage />
              </main>
            </div>
          }
        />
        <Route
          path="/contact"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <ContactPage />
              </main>
            </div>
          }
        />
        <Route
          path="/login"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Login />
            </div>
          }
        />
         <Route
          path="/admin/login"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <AdminLogin/>
            </div>
          }
        />
        <Route
          path="/signup"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Signup />
            </div>
          }
        />

        {/* USER DASHBOARD ROUTES (NO public Navbar) */}
        <Route path="/dashboard" element={<Usersdashbord />}>
          <Route index element={<DashboardOverview />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="vehicles" element={<MyVehicles />} />
          <Route path="history" element={<ServiceHistory />} />
        
          <Route path="notifications" element={<Notifications />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="profile" element={<ProfileSettings />} />
          <Route path="support" element={<Support />} />
        </Route>

        {/* ADMIN DASHBOARD ROUTES (NO public Navbar) */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<AdminDashboardOverview />} />
          <Route path="bookings" element={<ManageBookings />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="vehicles" element={<ManageVehicles />} />
          <Route path="services" element={<ServicesCatalog />} />
          <Route path="mechanics" element={<Mechanics />} />
          <Route path="reports" element={<ReportsAnalytics />} />
          
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="support" element={<SupportTickets />} />
        </Route>

        {/* 404 Fallback */}
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-automotive-dark">
              <Navbar />
              <main className="pt-20">
                <HomePage />
              </main>
            </div>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;