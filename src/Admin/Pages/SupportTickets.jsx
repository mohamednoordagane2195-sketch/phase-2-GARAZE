import React, { useState } from 'react';
import { 
  Ticket, Search, Filter, ChevronDown, ChevronLeft, ChevronRight,
  CheckCircle, XCircle, Clock, AlertCircle, MessageCircle, User,
  Tag, Eye, Edit, Trash2, MoreVertical, Send, X, Plus
} from 'lucide-react';

function SupportTickets() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [createForm, setCreateForm] = useState({
    subject: '',
    customer: '',
    email: '',
    priority: 'medium',
  });
  const itemsPerPage = 5;

  // Sample ticket data
  const [tickets, setTickets] = useState([
    {
      id: 'TKT-001',
      subject: 'Cannot book appointment',
      customer: 'John Mukasa',
      email: 'john@example.com',
      status: 'open',
      priority: 'high',
      created: '2024-03-15T10:30:00',
      lastUpdated: '2024-03-15T10:30:00',
      messages: [
        { from: 'customer', message: 'I am unable to book an oil change online. The calendar shows no slots.', timestamp: '2024-03-15T10:30:00' },
      ],
    },
    {
      id: 'TKT-002',
      subject: 'Invoice for service #1234',
      customer: 'Sarah Nabatanzi',
      email: 'sarah@example.com',
      status: 'in-progress',
      priority: 'medium',
      created: '2024-03-14T14:15:00',
      lastUpdated: '2024-03-15T09:20:00',
      messages: [
        { from: 'customer', message: 'Can you send me the invoice for my brake repair on March 10?', timestamp: '2024-03-14T14:15:00' },
        { from: 'support', message: 'We are processing your request. Please allow 24 hours.', timestamp: '2024-03-15T09:20:00' },
      ],
    },
    {
      id: 'TKT-003',
      subject: 'Vehicle not ready on time',
      customer: 'David Okello',
      email: 'david@example.com',
      status: 'resolved',
      priority: 'high',
      created: '2024-03-13T08:45:00',
      lastUpdated: '2024-03-14T16:30:00',
      messages: [
        { from: 'customer', message: 'My car was supposed to be ready yesterday but it\'s still not done.', timestamp: '2024-03-13T08:45:00' },
        { from: 'support', message: 'We apologize for the delay. We will expedite and update you.', timestamp: '2024-03-13T10:20:00' },
        { from: 'customer', message: 'Any update?', timestamp: '2024-03-14T08:00:00' },
        { from: 'support', message: 'Your car is ready for pickup. Sorry for the inconvenience.', timestamp: '2024-03-14T16:30:00' },
      ],
    },
    {
      id: 'TKT-004',
      subject: 'Change of service date',
      customer: 'Grace Achieng',
      email: 'grace@example.com',
      status: 'closed',
      priority: 'low',
      created: '2024-03-12T11:20:00',
      lastUpdated: '2024-03-12T15:45:00',
      messages: [
        { from: 'customer', message: 'I need to reschedule my tire rotation from March 15 to March 18.', timestamp: '2024-03-12T11:20:00' },
        { from: 'support', message: 'Changed successfully to March 18 at 10:00 AM.', timestamp: '2024-03-12T15:45:00' },
      ],
    },
    {
      id: 'TKT-005',
      subject: 'Payment not reflecting',
      customer: 'Peter Musoke',
      email: 'peter@example.com',
      status: 'open',
      priority: 'urgent',
      created: '2024-03-15T13:10:00',
      lastUpdated: '2024-03-15T13:10:00',
      messages: [
        { from: 'customer', message: 'I paid via mobile money but the booking still shows unpaid.', timestamp: '2024-03-15T13:10:00' },
      ],
    },
  ]);

  const statusColors = {
    open: 'bg-blue-100 text-blue-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-600',
    medium: 'bg-blue-100 text-blue-600',
    high: 'bg-orange-100 text-orange-600',
    urgent: 'bg-red-100 text-red-600',
  };

  // Stats
  const totalTickets = tickets.length;
  const openCount = tickets.filter(t => t.status === 'open').length;
  const inProgressCount = tickets.filter(t => t.status === 'in-progress').length;
  const resolvedCount = tickets.filter(t => t.status === 'resolved').length;

  // Filter tickets
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = 
      ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
      ticket.customer.toLowerCase().includes(search.toLowerCase()) ||
      ticket.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = filteredTickets.slice(startIndex, startIndex + itemsPerPage);

  const handleStatusChange = (id, newStatus) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus, lastUpdated: new Date().toISOString() } : t));
  };

  const openViewModal = (ticket) => {
    setSelectedTicket(ticket);
    setShowViewModal(true);
  };

  const openEditModal = (ticket) => {
    setSelectedTicket(ticket);
    setCreateForm({
      subject: ticket.subject,
      customer: ticket.customer,
      email: ticket.email,
      priority: ticket.priority,
    });
    setShowEditModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      setTickets(tickets.filter(t => t.id !== id));
    }
  };

  const handleReply = () => {
    if (!replyText.trim()) return;
    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        const newMessage = {
          from: 'support',
          message: replyText,
          timestamp: new Date().toISOString(),
        };
        return {
          ...t,
          messages: [...t.messages, newMessage],
          lastUpdated: new Date().toISOString(),
        };
      }
      return t;
    });
    setTickets(updatedTickets);
    setSelectedTicket(updatedTickets.find(t => t.id === selectedTicket.id));
    setReplyText('');
  };

  const handleCreateTicket = () => {
    if (!createForm.subject || !createForm.customer || !createForm.email) return;
    const newId = `TKT-${String(tickets.length + 1).padStart(3, '0')}`;
    const newTicket = {
      id: newId,
      ...createForm,
      status: 'open',
      created: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      messages: [{ from: 'customer', message: createForm.subject, timestamp: new Date().toISOString() }],
    };
    setTickets([newTicket, ...tickets]);
    setShowCreateModal(false);
    setCreateForm({ subject: '', customer: '', email: '', priority: 'medium' });
  };

  const handleEditTicket = () => {
    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        return {
          ...t,
          subject: createForm.subject,
          customer: createForm.customer,
          email: createForm.email,
          priority: createForm.priority,
          lastUpdated: new Date().toISOString(),
        };
      }
      return t;
    });
    setTickets(updatedTickets);
    setShowEditModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Support Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">Manage customer support requests.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Create Ticket</span>
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Ticket className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Tickets</p>
            <p className="text-xl font-bold text-gray-800">{totalTickets}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <AlertCircle className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Open</p>
            <p className="text-xl font-bold text-gray-800">{openCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-yellow-100 p-2 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">In Progress</p>
            <p className="text-xl font-bold text-gray-800">{inProgressCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Resolved</p>
            <p className="text-xl font-bold text-gray-800">{resolvedCount}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by ID, subject, customer..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-transparent border-none outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>

      {/* Tickets table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">ID</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Subject</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Customer</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Priority</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Created</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTickets.map((ticket) => (
                <tr key={ticket.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-mono text-gray-600">{ticket.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-800 max-w-xs truncate">{ticket.subject}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{ticket.customer}</td>
                  <td className="py-3 px-4">
                    <select
                      value={ticket.status}
                      onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                      className={`px-2 py-1 rounded-full text-xs font-medium border-0 ${statusColors[ticket.status]}`}
                    >
                      <option value="open">Open</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
                      {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(ticket.created).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openViewModal(ticket)}
                        className="p-1 text-gray-500 hover:text-blue-600 rounded"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => openEditModal(ticket)}
                        className="p-1 text-gray-500 hover:text-blue-600 rounded"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(ticket.id)}
                        className="p-1 text-gray-500 hover:text-red-600 rounded"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedTickets.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-gray-500">
                    No tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50"
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* View Ticket Modal */}
      {showViewModal && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal header */}
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{selectedTicket.subject}</h2>
                <p className="text-sm text-gray-500 mt-1">Ticket ID: {selectedTicket.id}</p>
              </div>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            {/* Customer info */}
            <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <User size={16} className="text-gray-500" />
                <span className="text-sm text-gray-700">{selectedTicket.customer}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-gray-500" />
                <span className="text-sm text-gray-700">{selectedTicket.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-gray-500" />
                <span className="text-sm text-gray-700">Created: {new Date(selectedTicket.created).toLocaleString()}</span>
              </div>
            </div>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selectedTicket.messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.from === 'support' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-lg p-3 ${
                    msg.from === 'support' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    <p className="text-sm">{msg.message}</p>
                    <p className={`text-xs mt-1 ${msg.from === 'support' ? 'text-blue-200' : 'text-gray-500'}`}>
                      {new Date(msg.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply area */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your reply..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleReply}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <Send size={16} />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Ticket Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Ticket</h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={createForm.subject}
                  onChange={(e) => setCreateForm({...createForm, subject: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input
                  type="text"
                  value={createForm.customer}
                  onChange={(e) => setCreateForm({...createForm, customer: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={createForm.email}
                  onChange={(e) => setCreateForm({...createForm, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={createForm.priority}
                  onChange={(e) => setCreateForm({...createForm, priority: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <button
                type="button"
                onClick={handleCreateTicket}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Create Ticket
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Ticket Modal */}
      {showEditModal && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Ticket</h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={createForm.subject}
                  onChange={(e) => setCreateForm({...createForm, subject: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input
                  type="text"
                  value={createForm.customer}
                  onChange={(e) => setCreateForm({...createForm, customer: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={createForm.email}
                  onChange={(e) => setCreateForm({...createForm, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={createForm.priority}
                  onChange={(e) => setCreateForm({...createForm, priority: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <button
                type="button"
                onClick={handleEditTicket}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Update Ticket
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SupportTickets;