// src/js/services.js

const API_URL = 'http://localhost:3001/services';

/**
 * Get all services
 * @returns {Promise<Array>} - Array of service objects
 */
export const getAllServices = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch services');
    return await response.json();
  } catch (error) {
    console.error('Get services error:', error);
    throw error;
  }
};

/**
 * Create a new service
 * @param {Object} serviceData - { name, description, price, duration, category, status, featured }
 * @returns {Promise<Object>} - Created service object
 */
export const createService = async (serviceData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(serviceData),
    });
    if (!response.ok) throw new Error('Failed to create service');
    return await response.json();
  } catch (error) {
    console.error('Create service error:', error);
    throw error;
  }
};

/**
 * Update an existing service
 * @param {string} serviceId
 * @param {Object} updatedData
 * @returns {Promise<Object>} - Updated service object
 */
export const updateService = async (serviceId, updatedData) => {
  try {
    const response = await fetch(`${API_URL}/${serviceId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) throw new Error('Failed to update service');
    return await response.json();
  } catch (error) {
    console.error('Update service error:', error);
    throw error;
  }
};

/**
 * Delete a service
 * @param {string} serviceId
 * @returns {Promise<void>}
 */
export const deleteService = async (serviceId) => {
  try {
    const response = await fetch(`${API_URL}/${serviceId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete service');
  } catch (error) {
    console.error('Delete service error:', error);
    throw error;
  }
};