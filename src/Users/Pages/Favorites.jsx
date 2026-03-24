import React, { useState } from 'react';
import { Heart, Wrench, User, Star, X, Search } from 'lucide-react';

function Favorites() {
  const [activeTab, setActiveTab] = useState('services');
  const [search, setSearch] = useState('');

  const favoriteServices = [
    {
      id: 1,
      name: 'Oil Change',
      price: '$45',
      duration: '30-45 min',
      description: 'Premium oil change with filter replacement',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Brake System Service',
      price: '$80',
      duration: '1-2 hours',
      description: 'Brake pad replacement, rotor resurfacing, and inspection',
      rating: 4.9,
    },
    {
      id: 3,
      name: 'Engine Diagnostics',
      price: '$120',
      duration: '2-3 hours',
      description: 'Complete engine diagnostics and repair services',
      rating: 4.7,
    },
  ];

  const favoriteMechanics = [
    {
      id: 1,
      name: 'John Mukasa',
      specialty: 'Engine Specialist',
      experience: '15+ years',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3771070/pexels-photo-3771070.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    },
    {
      id: 2,
      name: 'Sarah Nabatanzi',
      specialty: 'Brake Specialist',
      experience: '8+ years',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    },
    {
      id: 3,
      name: 'David Okello',
      specialty: 'Electrical Systems',
      experience: '12+ years',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/3771080/pexels-photo-3771080.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    },
  ];

  const handleRemove = (type, id) => {
    // In real app, you'd call an API
    alert(`Removed from ${type === 'services' ? 'services' : 'mechanics'}`);
  };

  const filteredServices = favoriteServices.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );
  const filteredMechanics = favoriteMechanics.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Favorites</h1>
        <p className="text-sm text-gray-500 mt-1">
          Your saved services and mechanics.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b pb-2">
        <button
          onClick={() => setActiveTab('services')}
          className={`px-4 py-1 text-sm font-medium ${
            activeTab === 'services'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Services
        </button>
        <button
          onClick={() => setActiveTab('mechanics')}
          className={`px-4 py-1 text-sm font-medium ${
            activeTab === 'mechanics'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Mechanics
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white rounded-lg border border-gray-200 px-3 py-2 max-w-md">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search favorites..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 ml-2 outline-none text-sm"
        />
      </div>

      {/* Content */}
      {activeTab === 'services' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              No favorite services found.
            </div>
          ) : (
            filteredServices.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition">
                <div className="p-5">
                  <div className="flex justify-between items-start">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Wrench className="w-6 h-6 text-blue-600" />
                    </div>
                    <button
                      onClick={() => handleRemove('services', service.id)}
                      className="text-gray-400 hover:text-red-500 transition"
                      title="Remove from favorites"
                    >
                      <Heart size={18} fill="currentColor" className="text-red-500" />
                    </button>
                  </div>
                  <h3 className="mt-3 font-semibold text-gray-800">{service.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <div>
                      <span className="text-lg font-bold text-blue-600">{service.price}</span>
                      <span className="text-gray-500 ml-1">• {service.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{service.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'mechanics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMechanics.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              No favorite mechanics found.
            </div>
          ) : (
            filteredMechanics.map((mechanic) => (
              <div key={mechanic.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition">
                <div className="p-5">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img
                        src={mechanic.image}
                        alt={mechanic.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-800">{mechanic.name}</h3>
                        <p className="text-sm text-gray-500">{mechanic.specialty}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemove('mechanics', mechanic.id)}
                      className="text-gray-400 hover:text-red-500 transition"
                      title="Remove from favorites"
                    >
                      <Heart size={18} fill="currentColor" className="text-red-500" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-gray-600">{mechanic.experience}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{mechanic.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Favorites;