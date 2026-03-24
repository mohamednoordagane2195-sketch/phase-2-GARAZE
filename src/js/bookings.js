// src/js/bookings.js

const API_URL = 'http://localhost:3001/bookings';

/**
 * Get all bookings for a specific user
 * @param {string} userId - The user's ID
 * @returns {Promise<Array>} - Array of bookings
 */
export const getUserBookings = async (userId) => {
  try {
    const response = await fetch(`${API_URL}?userId=${userId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch bookings');
    }
    return await response.json();
  } catch (error) {
    console.error('Get bookings error:', error);
    throw error;
  }
};

/**
 * Get all bookings (admin only)
 * @returns {Promise<Array>} - Array of all bookings
 */
export const getAllBookings = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch bookings');
    }
    return await response.json();
  } catch (error) {
    console.error('Get all bookings error:', error);
    throw error;
  }
};

/**
 * Create a new booking
 * @param {Object} bookingData - The booking data (userId, service, vehicle, plate, date, time, location, price, status)
 * @returns {Promise<Object>} - The created booking object
 */
export const createBooking = async (bookingData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to create booking');
    }

    return await response.json();
  } catch (error) {
    console.error('Create booking error:', error);
    throw error;
  }
};

/**
 * Update an existing booking
 * @param {string} bookingId - The booking ID
 * @param {Object} updatedData - The fields to update
 * @returns {Promise<Object>} - The updated booking object
 */
export const updateBooking = async (bookingId, updatedData) => {
  try {
    const response = await fetch(`${API_URL}/${bookingId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to update booking');
    }

    return await response.json();
  } catch (error) {
    console.error('Update booking error:', error);
    throw error;
  }
};

/**
 * Delete a booking permanently
 * @param {string} bookingId - The booking ID
 * @returns {Promise<void>}
 */
export const deleteBooking = async (bookingId) => {
  try {
    const response = await fetch(`${API_URL}/${bookingId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to delete booking');
    }

    return;
  } catch (error) {
    console.error('Delete booking error:', error);
    throw error;
  }
};