import React, { useState, useEffect } from 'react';
import { 
  Wrench, UserPlus, Search, Filter, Edit, Trash2, Eye, MoreVertical,
  ChevronLeft, ChevronRight, CheckCircle, XCircle, Phone, Mail, X
} from 'lucide-react';
import { getAllMechanics, createMechanic, updateMechanic, deleteMechanic } from '../../js/mechanics';

function Mechanics() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 5;

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingMechanic, setEditingMechanic] = useState(null);
  const [viewingMechanic, setViewingMechanic] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    experience: '',
    status: 'active',
    avatar: 'https://images.pexels.com/photos/3771080/pexels-photo-3771080.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  });

  // Fetch mechanics on mount
  useEffect(() => {
    fetchMechanics();
  }, []);

  const fetchMechanics = async () => {
    setLoading(true);
    try {
      const data = await getAllMechanics();
      setMechanics(data);
    } catch (error) {
      console.error('Error fetching mechanics:', error);
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
  };

  // Compute average experience (handle empty array)
  const totalYears = mechanics.reduce((sum, m) => {
    const years = parseInt(m.experience) || 0;
    return sum + years;
  }, 0);
  const avgExperience = mechanics.length > 0 ? (totalYears / mechanics.length).toFixed(1) : '0';

  // Filter logic
  const filteredMechanics = mechanics.filter(mech => {
    const matchesSearch = 
      mech.name.toLowerCase().includes(search.toLowerCase()) ||
      mech.email.toLowerCase().includes(search.toLowerCase()) ||
      mech.specialty.toLowerCase().includes(search.toLowerCase());
    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && mech.status === statusFilter;
  });

  // Pagination
  const totalPages = Math.ceil(filteredMechanics.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMechanics = filteredMechanics.slice(startIndex, startIndex + itemsPerPage);

  // Handlers
  const openAddModal = () => {
    setEditingMechanic(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialty: '',
      experience: '',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/3771080/pexels-photo-3771080.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    });
    setShowModal(true);
  };

  const openEditModal = (mech) => {
    setEditingMechanic(mech);
    setFormData({
      name: mech.name,
      email: mech.email,
      phone: mech.phone,
      specialty: mech.specialty,
      experience: mech.experience,
      status: mech.status,
      avatar: mech.avatar,
    });
    setShowModal(true);
  };

  const openViewModal = (mech) => {
    setViewingMechanic(mech);
    setShowViewModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.specialty || !formData.experience) {
      alert('Please fill all fields');
      return;
    }

    try {
      if (editingMechanic) {
        // Update
        const updated = await updateMechanic(editingMechanic.id, formData);
        setMechanics(mechanics.map(m => m.id === editingMechanic.id ? updated : m));
      } else {
        // Create
        const created = await createMechanic(formData);
        setMechanics([...mechanics, created]);
      }
      setShowModal(false);
    } catch (error) {
      alert('Failed to save mechanic');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this mechanic?')) return;
    try {
      await deleteMechanic(id);
      setMechanics(mechanics.filter(m => m.id !== id));
    } catch (error) {
      alert('Failed to delete mechanic');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updated = await updateMechanic(id, { status: newStatus });
      setMechanics(mechanics.map(m => m.id === id ? updated : m));
    } catch (error) {
      alert('Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading mechanics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mechanics</h1>
          <p className="text-sm text-gray-500 mt-1">Manage mechanics and their assignments.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <UserPlus size={18} />
          <span>Add Mechanic</span>
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Wrench className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Mechanics</p>
            <p className="text-xl font-bold text-gray-800">{mechanics.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active</p>
            <p className="text-xl font-bold text-gray-800">
              {mechanics.filter(m => m.status === 'active').length}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-gray-100 p-2 rounded-lg">
            <XCircle className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Inactive</p>
            <p className="text-xl font-bold text-gray-800">
              {mechanics.filter(m => m.status === 'inactive').length}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Phone className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Experience</p>
            <p className="text-xl font-bold text-gray-800">{avgExperience} yrs</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by name, email, or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Mechanics table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Mechanic</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Contact</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Specialty</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Experience</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedMechanics.map((mech) => (
                <tr key={mech.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={mech.avatar}
                        alt={mech.name}
                        className="w-8 h-8 rounded-full object-cover border-2 border-blue-100"
                      />
                      <span className="text-sm font-medium text-gray-800">{mech.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Mail size={12} className="text-gray-400" />
                        {mech.email}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Phone size={12} className="text-gray-400" />
                        {mech.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">{mech.specialty}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{mech.experience}</td>
                  <td className="py-3 px-4">
                    <select
                      value={mech.status}
                      onChange={(e) => handleStatusChange(mech.id, e.target.value)}
                      className={`px-2 py-1 rounded-full text-xs font-medium border-0 ${statusColors[mech.status]}`}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(mech)}
                        className="p-1 text-gray-500 hover:text-blue-600 rounded"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => openViewModal(mech)}
                        className="p-1 text-gray-500 hover:text-blue-600 rounded"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(mech.id)}
                        className="p-1 text-gray-500 hover:text-red-600 rounded"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button className="p-1 text-gray-500 hover:text-gray-700 rounded" title="More">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedMechanics.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    No mechanics found.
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
              className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50"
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
              className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {editingMechanic ? 'Edit Mechanic' : 'Add New Mechanic'}
            </h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
                <input
                  type="text"
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Engine Specialist"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 10 years"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Avatar URL</label>
                <input
                  type="text"
                  name="avatar"
                  value={formData.avatar}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <button
                type="button"
                onClick={handleSave}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                {editingMechanic ? 'Update Mechanic' : 'Add Mechanic'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showViewModal && viewingMechanic && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowViewModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Mechanic Details</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={viewingMechanic.avatar}
                  alt={viewingMechanic.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-100"
                />
                <div>
                  <p className="font-medium text-gray-800">{viewingMechanic.name}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[viewingMechanic.status]}`}>
                    {viewingMechanic.status.charAt(0).toUpperCase() + viewingMechanic.status.slice(1)}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-800 font-medium flex items-center gap-1">
                  <Mail size={14} /> {viewingMechanic.email}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-gray-800 font-medium flex items-center gap-1">
                  <Phone size={14} /> {viewingMechanic.phone}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Specialty</p>
                <p className="text-gray-800 font-medium">{viewingMechanic.specialty}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Experience</p>
                <p className="text-gray-800 font-medium">{viewingMechanic.experience}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Mechanics;