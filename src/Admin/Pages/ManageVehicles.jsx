import React, { useState, useEffect } from 'react';
import { 
  Car, Search, Filter, Eye, Trash2, CheckCircle, XCircle,
  ChevronLeft, ChevronRight, X, Calendar, User
} from 'lucide-react';
import { getAllVehicles, updateVehicle, deleteVehicle } from '../../js/vehicles';

const ManageVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal states
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const data = await getAllVehicles();
      setVehicles(data);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (vehicleId, currentActive) => {
    try {
      const updated = await updateVehicle(vehicleId, { active: !currentActive });
      setVehicles(prev => prev.map(v => v.id === vehicleId ? updated : v));
    } catch (error) {
      alert('Failed to update vehicle status');
    }
  };

  const handleDelete = async (vehicleId) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await deleteVehicle(vehicleId);
      setVehicles(prev => prev.filter(v => v.id !== vehicleId));
    } catch (error) {
      alert('Failed to delete vehicle');
    }
  };

  const handleViewDetails = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowDetailsModal(true);
  };

  const getStatusBadge = (active) => {
    return active 
      ? <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">Active</span>
      : <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Inactive</span>;
  };

  // Filter vehicles
  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = 
      vehicle.name?.toLowerCase().includes(search.toLowerCase()) ||
      vehicle.model?.toLowerCase().includes(search.toLowerCase()) ||
      vehicle.plate?.toLowerCase().includes(search.toLowerCase()) ||
      vehicle.userId?.toString().includes(search);
    const matchesStatus = statusFilter === 'all' 
      || (statusFilter === 'active' && vehicle.active === true)
      || (statusFilter === 'inactive' && vehicle.active === false);
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedVehicles = filteredVehicles.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading vehicles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manage Vehicles</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage all customer vehicles.</p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Car className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Vehicles</p>
            <p className="text-xl font-bold text-gray-800">{vehicles.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active</p>
            <p className="text-xl font-bold text-gray-800">
              {vehicles.filter(v => v.active).length}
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
              {vehicles.filter(v => !v.active).length}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by name, model, plate, or user ID..."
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
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Vehicles table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Vehicle</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Model/Year</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Plate</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Last Service</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">User ID</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={vehicle.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop'}
                        alt={vehicle.name}
                        className="w-8 h-8 rounded object-cover"
                      />
                      <span className="text-sm font-medium text-gray-800">{vehicle.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{vehicle.model} • {vehicle.year}</td>
                  <td className="py-3 px-4 text-sm font-mono text-gray-800">{vehicle.plate}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(vehicle.lastService).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <User size={12} className="text-gray-400" />
                      {vehicle.userId}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {getStatusBadge(vehicle.active)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(vehicle)}
                        className="p-1 text-gray-500 hover:text-blue-600 rounded"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleToggleActive(vehicle.id, vehicle.active)}
                        className={`p-1 rounded ${
                          vehicle.active 
                            ? 'text-gray-500 hover:text-yellow-600' 
                            : 'text-gray-500 hover:text-green-600'
                        }`}
                        title={vehicle.active ? 'Deactivate' : 'Activate'}
                      >
                        {vehicle.active ? <XCircle size={16} /> : <CheckCircle size={16} />}
                      </button>
                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="p-1 text-gray-500 hover:text-red-600 rounded"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedVehicles.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-gray-500">
                    No vehicles found.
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

      {/* Details Modal */}
      {showDetailsModal && selectedVehicle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowDetailsModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Vehicle Details</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-2 border-b">
                <img
                  src={selectedVehicle.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop'}
                  alt={selectedVehicle.name}
                  className="w-16 h-16 rounded object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800">{selectedVehicle.name}</p>
                  <p className="text-sm text-gray-600">ID: #{selectedVehicle.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-gray-500">Model</p>
                  <p className="text-sm font-medium">{selectedVehicle.model}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Year</p>
                  <p className="text-sm font-medium">{selectedVehicle.year}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">License Plate</p>
                  <p className="text-sm font-medium font-mono">{selectedVehicle.plate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Last Service</p>
                  <p className="text-sm font-medium">
                    {new Date(selectedVehicle.lastService).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">User ID</p>
                  <p className="text-sm font-medium">{selectedVehicle.userId}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Status</p>
                  {getStatusBadge(selectedVehicle.active)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageVehicles;