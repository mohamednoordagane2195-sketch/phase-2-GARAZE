import React, { useState, useEffect } from 'react';
import { Car, Plus, Edit, Trash2, Calendar, X, CheckCircle, AlertCircle, ImageOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getUserVehicles, createVehicle, updateVehicle, deleteVehicle } from '../../js/vehicles';

// Helper for unique IDs (used only temporarily before API returns real ID)
const generateId = () => Date.now() + Math.floor(Math.random() * 1000);

const MyVehicles = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    year: '',
    plate: '',
    lastService: '',
    image: '',
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [user, setUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageErrors, setImageErrors] = useState({});

  // Default car images by brand/category
  const defaultCarImages = {
    default: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop',
    toyota: 'https://images.unsplash.com/photo-1623869675781-80aa31012e6c?w=400&h=300&fit=crop',
    honda: 'https://images.unsplash.com/photo-1607861716497-e65d2d7e4e8a?w=400&h=300&fit=crop',
    bmw: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop',
    mercedes: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop',
    audi: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
    ford: 'https://images.unsplash.com/photo-1551830820-330a71b99659?w=400&h=300&fit=crop',
  };

  const getDefaultImageForVehicle = (vehicleName) => {
    const name = vehicleName?.toLowerCase() || '';
    if (name.includes('toyota')) return defaultCarImages.toyota;
    if (name.includes('honda')) return defaultCarImages.honda;
    if (name.includes('bmw')) return defaultCarImages.bmw;
    if (name.includes('mercedes') || name.includes('benz')) return defaultCarImages.mercedes;
    if (name.includes('audi')) return defaultCarImages.audi;
    if (name.includes('ford')) return defaultCarImages.ford;
    return defaultCarImages.default;
  };

  const handleImageError = (vehicleId) => {
    setImageErrors(prev => ({ ...prev, [vehicleId]: true }));
  };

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

  // Fetch vehicles when user is loaded
  useEffect(() => {
    if (!user) return;
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const data = await getUserVehicles(user.id);
        setVehicles(data);
        // Reset image errors for new vehicles
        setImageErrors({});
      } catch (error) {
        showNotification('error', 'Failed to load vehicles');
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, [user]);

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => setNotification({ show: false, type: '', message: '' }), 3000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this vehicle?')) return;
    try {
      await deleteVehicle(id);
      setVehicles(prev => prev.filter(v => v.id !== id));
      showNotification('success', 'Vehicle removed successfully');
    } catch (error) {
      showNotification('error', error.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // If name is 'image', update preview
    if (name === 'image') {
      setImagePreview(value);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      name: '',
      model: '',
      year: '',
      plate: '',
      lastService: '',
      image: '',
    });
    setImagePreview(null);
    setShowModal(true);
  };

  const openEditModal = (vehicle) => {
    setEditingId(vehicle.id);
    setFormData({
      name: vehicle.name,
      model: vehicle.model,
      year: vehicle.year,
      plate: vehicle.plate,
      lastService: vehicle.lastService,
      image: vehicle.image || '',
    });
    setImagePreview(vehicle.image || null);
    setShowModal(true);
  };

  const handleSave = async () => {
    // Validation
    if (!formData.name || !formData.model || !formData.year || !formData.plate || !formData.lastService) {
      showNotification('error', 'Please fill all required fields');
      return;
    }

    setSubmitting(true);
    try {
      // Use provided image URL or get default based on vehicle name
      let vehicleImage = formData.image;
      if (!vehicleImage || vehicleImage.trim() === '') {
        vehicleImage = getDefaultImageForVehicle(formData.name);
      }

      const vehiclePayload = {
        userId: user.id,
        name: formData.name,
        model: formData.model,
        year: formData.year,
        plate: formData.plate,
        lastService: formData.lastService,
        image: vehicleImage,
      };

      if (editingId) {
        // Update existing vehicle
        const updated = await updateVehicle(editingId, vehiclePayload);
        setVehicles(prev => prev.map(v => v.id === editingId ? updated : v));
        showNotification('success', 'Vehicle updated successfully');
      } else {
        // Create new vehicle
        const created = await createVehicle(vehiclePayload);
        setVehicles(prev => [...prev, created]);
        showNotification('success', 'Vehicle added successfully');
      }

      setShowModal(false);
    } catch (error) {
      showNotification('error', error.message);
    } finally {
      setSubmitting(false);
    }
  };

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
      {/* Notification */}
      {notification.show && (
        <div className={`flex items-center gap-2 p-4 rounded-lg ${
          notification.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {notification.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">My Vehicles</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Add Vehicle</span>
        </button>
      </div>

      <p className="text-sm text-gray-500">
        You have {vehicles.length} vehicle{vehicles.length !== 1 ? 's' : ''} registered.
      </p>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => {
          const imageUrl = vehicle.image && !imageErrors[vehicle.id] 
            ? vehicle.image 
            : getDefaultImageForVehicle(vehicle.name);
          
          return (
            <div key={vehicle.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition flex flex-col">
              {/* Image Container with better error handling */}
              <div className="relative w-full h-48 bg-gray-100">
                <img
                  src={imageUrl}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(vehicle.id)}
                  loading="lazy"
                />
                {/* Fallback icon if image fails to load */}
                {imageErrors[vehicle.id] && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100">
                    <Car className="w-12 h-12 text-gray-400 mb-2" />
                    <p className="text-xs text-gray-500">Image not available</p>
                  </div>
                )}
              </div>
              
              <div className="bg-blue-50 p-4 flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Car className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{vehicle.name}</h3>
                  <p className="text-sm text-gray-500">{vehicle.model} • {vehicle.year}</p>
                </div>
              </div>
              
              <div className="p-4 space-y-3 flex-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">License Plate</span>
                  <span className="font-mono font-medium text-gray-800">{vehicle.plate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Last Service</span>
                  <span className="flex items-center gap-1 text-gray-800">
                    <Calendar size={14} className="text-gray-400" />
                    {vehicle.lastService ? new Date(vehicle.lastService).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    }) : 'Not recorded'}
                  </span>
                </div>
              </div>
              
              <div className="bg-gray-50 px-4 py-3 flex justify-end gap-2 border-t border-gray-100">
                <button
                  onClick={() => openEditModal(vehicle)}
                  className="p-2 text-gray-500 hover:bg-white hover:text-blue-600 rounded-lg transition"
                  title="Edit"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(vehicle.id)}
                  className="p-2 text-gray-500 hover:bg-white hover:text-red-600 rounded-lg transition"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          );
        })}

        {/* Quick add card */}
        <div
          onClick={openAddModal}
          className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 p-6 flex flex-col items-center justify-center text-center hover:border-blue-300 transition cursor-pointer min-h-[400px]"
        >
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Plus className="w-6 h-6 text-blue-600" />
          </div>
          <p className="font-medium text-gray-700">Add New Vehicle</p>
          <p className="text-sm text-gray-500 mt-1">Click to register another car</p>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {editingId ? 'Edit Vehicle' : 'Add New Vehicle'}
            </h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Toyota Corolla"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">This will determine the default car image</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Model *</label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., LE"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 2020"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">License Plate *</label>
                <input
                  type="text"
                  name="plate"
                  value={formData.plate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., ABC 123"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Service Date *</label>
                <input
                  type="date"
                  name="lastService"
                  value={formData.lastService}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Image URL (Optional)</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/car.jpg"
                />
                {imagePreview && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500 mb-1">Preview:</p>
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="w-20 h-20 rounded object-cover border"
                      onError={() => setImagePreview(null)}
                    />
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty to use auto-generated image based on vehicle name
                </p>
              </div>
              <button
                type="button"
                onClick={handleSave}
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>{editingId ? 'Update Vehicle' : 'Add Vehicle'}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyVehicles;