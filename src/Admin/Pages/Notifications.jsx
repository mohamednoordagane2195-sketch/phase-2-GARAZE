import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Send, 
  Mail, 
  Phone, 
  User,
  AlertCircle,
  MessageSquare,
  X
} from 'lucide-react';
import { getAllMessages, updateMessage, deleteMessage } from '../../js/messages';

const Notifications = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [replyModal, setReplyModal] = useState({
    isOpen: false,
    messageId: null,
    replyText: ''
  });

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await getAllMessages();
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await updateMessage(id, { status: 'approved' });
      setMessages(messages.map(m => m.id === id ? { ...m, status: 'approved' } : m));
    } catch (error) {
      alert('Failed to approve message');
    }
  };

  const handleReject = async (id) => {
    try {
      await updateMessage(id, { status: 'rejected' });
      setMessages(messages.map(m => m.id === id ? { ...m, status: 'rejected' } : m));
    } catch (error) {
      alert('Failed to reject message');
    }
  };

  const openReplyModal = (id, currentReply = '') => {
    setReplyModal({
      isOpen: true,
      messageId: id,
      replyText: currentReply
    });
  };

  const closeReplyModal = () => {
    setReplyModal({
      isOpen: false,
      messageId: null,
      replyText: ''
    });
  };

  const handleReplySend = async () => {
    if (!replyModal.replyText.trim()) return;
    try {
      await updateMessage(replyModal.messageId, { 
        adminReply: replyModal.replyText, 
        status: 'replied' 
      });
      setMessages(messages.map(m => 
        m.id === replyModal.messageId 
          ? { ...m, adminReply: replyModal.replyText, status: 'replied' } 
          : m
      ));
      closeReplyModal();
    } catch (error) {
      alert('Failed to send reply');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await deleteMessage(id);
      setMessages(messages.filter(m => m.id !== id));
    } catch (error) {
      alert('Failed to delete message');
    }
  };

  const filteredMessages = filter === 'all' 
    ? messages 
    : messages.filter(m => m.status === filter);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Pending</span>;
      case 'approved': return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Approved</span>;
      case 'replied': return <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">Replied</span>;
      case 'rejected': return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">Rejected</span>;
      default: return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Contact Notifications</h1>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'replied', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1 rounded-lg text-sm capitalize ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List */}
      {filteredMessages.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center text-gray-500">
          <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
          <p>No messages found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => (
            <div key={msg.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{msg.name}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Mail size={14} /> {msg.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={14} /> {msg.phone}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(msg.status)}
                  <span className="text-xs text-gray-400">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Message Content */}
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700">{msg.message}</p>
              </div>

              {/* Admin Reply (if any) */}
              {msg.adminReply && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-blue-800 mb-1">Your Reply:</p>
                  <p className="text-gray-700">{msg.adminReply}</p>
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {/* Reply Button (opens modal) */}
                <button
                  onClick={() => openReplyModal(msg.id, msg.adminReply || '')}
                  disabled={msg.status === 'replied' || msg.status === 'rejected'}
                  className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  <Send size={16} />
                  <span>Reply</span>
                </button>

                {/* Other actions */}
                {msg.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(msg.id)}
                      className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                    >
                      <CheckCircle size={16} />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleReject(msg.id)}
                      className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                    >
                      <XCircle size={16} />
                      <span>Reject</span>
                    </button>
                  </>
                )}
                <button
                  onClick={() => handleDelete(msg.id)}
                  className="flex items-center gap-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition text-sm"
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reply Modal */}
      {replyModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 relative">
            <button
              onClick={closeReplyModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Reply to Message</h2>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="4"
              placeholder="Type your reply..."
              value={replyModal.replyText}
              onChange={(e) => setReplyModal({ ...replyModal, replyText: e.target.value })}
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={closeReplyModal}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleReplySend}
                disabled={!replyModal.replyText.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send size={16} />
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;