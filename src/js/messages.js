// src/js/messages.js

const API_URL = 'http://localhost:3001/messages';

/**
 * Send a new message
 * @param {Object} messageData - { name, email, phone, message, status, createdAt }
 */
export const sendMessage = async (messageData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData),
    });
    if (!response.ok) throw new Error('Failed to send message');
    return await response.json();
  } catch (error) {
    console.error('Send message error:', error);
    throw error;
  }
};

/**
 * Get all messages (for admin)
 */
export const getAllMessages = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch messages');
    return await response.json();
  } catch (error) {
    console.error('Get messages error:', error);
    throw error;
  }
};

/**
 * Update message status or reply
 * @param {string} messageId
 * @param {Object} updates - { status, adminReply }
 */
export const updateMessage = async (messageId, updates) => {
  try {
    const response = await fetch(`${API_URL}/${messageId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update message');
    return await response.json();
  } catch (error) {
    console.error('Update message error:', error);
    throw error;
  }
};

/**
 * Delete a message
 */
export const deleteMessage = async (messageId) => {
  try {
    const response = await fetch(`${API_URL}/${messageId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete message');
  } catch (error) {
    console.error('Delete message error:', error);
    throw error;
  }
};