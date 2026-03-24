// src/js/vehicles.js

const API_URL = 'http://localhost:3001/vehicles';

/**
 * Get all vehicles for a specific user
 * @param {string} userId - The user's ID
 * @returns {Promise<Array>} - Array of vehicles
 */
export const getUserVehicles = async (userId) => {
  try {
    const response = await fetch(`${API_URL}?userId=${userId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch vehicles');
    }
    return await response.json();
  } catch (error) {
    console.error('Get vehicles error:', error);
    throw error;
  }
};

/**
 * Get all vehicles (admin only)
 * @returns {Promise<Array>} - Array of all vehicles
 */
export const getAllVehicles = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch vehicles');
    }
    return await response.json();
  } catch (error) {
    console.error('Get all vehicles error:', error);
    throw error;
  }
};

/**
 * Create a new vehicle
 * @param {Object} vehicleData - The vehicle data (userId, name, model, year, plate, lastService, image, active)
 * @returns {Promise<Object>} - The created vehicle object
 */
export const createVehicle = async (vehicleData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(vehicleData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to create vehicle');
    }

    return await response.json();
  } catch (error) {
    console.error('Create vehicle error:', error);
    throw error;
  }
};

/**
 * Update an existing vehicle
 * @param {string} vehicleId - The vehicle ID
 * @param {Object} updatedData - The fields to update
 * @returns {Promise<Object>} - The updated vehicle object
 */
export const updateVehicle = async (vehicleId, updatedData) => {
  try {
    const response = await fetch(`${API_URL}/${vehicleId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to update vehicle');
    }

    return await response.json();
  } catch (error) {
    console.error('Update vehicle error:', error);
    throw error;
  }
};

/**
 * Delete a vehicle permanently
 * @param {string} vehicleId - The vehicle ID
 * @returns {Promise<void>}
 */
export const deleteVehicle = async (vehicleId) => {
  try {
    const response = await fetch(`${API_URL}/${vehicleId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to delete vehicle');
    }
  } catch (error) {
    console.error('Delete vehicle error:', error);
    throw error;
  }
};