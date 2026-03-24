// src/js/admin.js

const API_URL = 'http://localhost:3001/admin';

/**
 * Get admin user (assuming there is only one)
 * @returns {Promise<Object>} Admin user object
 */
export const getAdmin = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch admin');
    const data = await response.json();
    // If the response is an array, take the first element
    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    console.error('Get admin error:', error);
    throw error;
  }
};

/**
 * Admin login
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} Admin user data (without password)
 */
export const adminLogin = async (email, password) => {
  try {
    const admin = await getAdmin();
    if (!admin) throw new Error('Admin account not found');
    if (admin.email !== email || admin.password !== password) {
      throw new Error('Invalid email or password');
    }
    // Remove password before returning
    const { password: _, ...adminWithoutPassword } = admin;
    return adminWithoutPassword;
  } catch (error) {
    console.error('Admin login error:', error);
    throw error;
  }
};

/**
 * Update admin email/password
 * @param {Object} updates - { email, password } (both optional)
 * @returns {Promise<Object>} Updated admin (without password)
 */
export const updateAdmin = async (updates) => {
  try {
    const admin = await getAdmin();
    const adminId = admin.id;
    const response = await fetch(`${API_URL}/${adminId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update admin');
    const updated = await response.json();
    const { password, ...adminWithoutPassword } = updated;
    return adminWithoutPassword;
  } catch (error) {
    console.error('Update admin error:', error);
    throw error;
  }
};