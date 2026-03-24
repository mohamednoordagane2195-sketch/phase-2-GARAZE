// src/js/users.js

const API_URL = 'http://localhost:3001/users';

/**
 * Register a new user
 * @param {Object} userData - The user data (fullName, email, phone, password, role, etc.)
 * @returns {Promise<Object>} - The created user object from the server
 */
export const registerUser = async (userData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Registration failed. Please try again.');
    }

    return await response.json();
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

/**
 * Check if an email already exists in the database
 * @param {string} email - The email to check
 * @returns {Promise<boolean>} - True if email exists, false otherwise
 */
export const checkEmailExists = async (email) => {
  try {
    const response = await fetch(`${API_URL}?email=${encodeURIComponent(email)}`);
    if (!response.ok) {
      throw new Error('Failed to check email availability');
    }
    const users = await response.json();
    return users.length > 0;
  } catch (error) {
    console.error('Email check error:', error);
    return false;
  }
};

/**
 * Login user with email and password
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<Object>} - The user object (without password) if credentials are valid
 * @throws {Error} - If user not found or password incorrect
 */
export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}?email=${encodeURIComponent(email)}`);
    if (!response.ok) {
      throw new Error('Login failed. Please try again.');
    }
    const users = await response.json();

    if (users.length === 0) {
      throw new Error('Invalid email or password');
    }

    const user = users[0];

    if (user.password !== password) {
      throw new Error('Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

/**
 * Update user profile (fullName, email, phone)
 * @param {string} userId - The user's ID
 * @param {Object} updatedData - { fullName, email, phone }
 * @returns {Promise<Object>} - Updated user object (without password)
 */
export const updateUser = async (userId, updatedData) => {
  try {
    const response = await fetch(`${API_URL}/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to update profile');
    }

    const updatedUser = await response.json();
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  } catch (error) {
    console.error('Update profile error:', error);
    throw error;
  }
};

/**
 * Change user password
 * @param {string} userId - The user's ID
 * @param {string} currentPassword - Current password for verification
 * @param {string} newPassword - New password
 * @returns {Promise<Object>} - Success message
 */
export const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    // First fetch the user to verify current password
    const response = await fetch(`${API_URL}/${userId}`);
    if (!response.ok) throw new Error('User not found');
    const user = await response.json();

    if (user.password !== currentPassword) {
      throw new Error('Current password is incorrect');
    }

    // Update password
    const updateResponse = await fetch(`${API_URL}/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password: newPassword }),
    });

    if (!updateResponse.ok) {
      const errorData = await updateResponse.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to change password');
    }

    return { success: true, message: 'Password changed successfully' };
  } catch (error) {
    console.error('Change password error:', error);
    throw error;
  }
};

// ---------- ADMIN FUNCTIONS ----------

/**
 * Get all users (admin only)
 * @returns {Promise<Array>} - Array of all users (without passwords)
 */
export const getAllUsers = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    const users = await response.json();
    // Remove passwords for security
    return users.map(({ password, ...user }) => user);
  } catch (error) {
    console.error('Get all users error:', error);
    throw error;
  }
};

/**
 * Delete a user permanently
 * @param {string} userId - The user's ID
 * @returns {Promise<void>}
 */
export const deleteUser = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/${userId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete user');
    }
  } catch (error) {
    console.error('Delete user error:', error);
    throw error;
  }
};

/**
 * Update user status (active/inactive) or any field
 * @param {string} userId - The user's ID
 * @param {Object} updates - e.g., { status: 'active' } or { role: 'admin' }
 * @returns {Promise<Object>} - Updated user object (without password)
 */
export const updateUserStatus = async (userId, updates) => {
  // Reuse updateUser, but we'll create a separate function for clarity
  return updateUser(userId, updates);
};