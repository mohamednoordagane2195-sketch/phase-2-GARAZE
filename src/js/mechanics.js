// src/js/mechanics.js

const API_URL = 'http://localhost:3001/mechanics';

/**
 * Get all mechanics
 * @returns {Promise<Array>} - Array of mechanic objects
 */
export const getAllMechanics = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch mechanics');
    return await response.json();
  } catch (error) {
    console.error('Get mechanics error:', error);
    throw error;
  }
};

/**
 * Create a new mechanic
 * @param {Object} mechanicData - { name, email, phone, specialty, experience, status, avatar }
 * @returns {Promise<Object>} - Created mechanic object
 */
export const createMechanic = async (mechanicData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mechanicData),
    });
    if (!response.ok) throw new Error('Failed to create mechanic');
    return await response.json();
  } catch (error) {
    console.error('Create mechanic error:', error);
    throw error;
  }
};

/**
 * Update an existing mechanic
 * @param {string} mechanicId
 * @param {Object} updatedData
 * @returns {Promise<Object>} - Updated mechanic object
 */
export const updateMechanic = async (mechanicId, updatedData) => {
  try {
    const response = await fetch(`${API_URL}/${mechanicId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) throw new Error('Failed to update mechanic');
    return await response.json();
  } catch (error) {
    console.error('Update mechanic error:', error);
    throw error;
  }
};

/**
 * Delete a mechanic
 * @param {string} mechanicId
 * @returns {Promise<void>}
 */
export const deleteMechanic = async (mechanicId) => {
  try {
    const response = await fetch(`${API_URL}/${mechanicId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete mechanic');
  } catch (error) {
    console.error('Delete mechanic error:', error);
    throw error;
  }
};