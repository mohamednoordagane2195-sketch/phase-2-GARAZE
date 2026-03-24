import React, { useState } from 'react';
import { CreditCard, Plus, Trash2, Edit, CheckCircle, Calendar, DollarSign, X } from 'lucide-react';

function PaymentMethods() {
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    type: 'visa',
    cardNumber: '',
    cardHolder: '',
    expiry: '',
    isDefault: false,
  });

  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'visa',
      last4: '4242',
      cardHolder: 'John Mukasa',
      expiry: '12/25',
      isDefault: true,
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8888',
      cardHolder: 'John Mukasa',
      expiry: '08/24',
      isDefault: false,
    },
    {
      id: 3,
      type: 'mobilemoney',
      provider: 'MTN',
      phone: '+256 700 123 456',
      isDefault: false,
    },
  ]);

  const [transactions] = useState([
    { id: 1, date: '2024-03-18', description: 'Oil Change', amount: 45, status: 'completed' },
    { id: 2, date: '2024-03-12', description: 'Tire Rotation', amount: 60, status: 'completed' },
    { id: 3, date: '2024-03-05', description: 'Engine Diagnostics', amount: 120, status: 'completed' },
  ]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this payment method?')) {
      setPaymentMethods(paymentMethods.filter(p => p.id !== id));
    }
  };

  const setDefault = (id) => {
    setPaymentMethods(paymentMethods.map(p => ({
      ...p,
      isDefault: p.id === id,
    })));
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      type: 'visa',
      cardNumber: '',
      cardHolder: '',
      expiry: '',
      isDefault: false,
    });
    setShowModal(true);
  };

  const openEditModal = (method) => {
    setEditingId(method.id);
    setFormData({
      type: method.type,
      cardNumber: method.last4 ? `**** **** **** ${method.last4}` : '',
      cardHolder: method.cardHolder || '',
      expiry: method.expiry || '',
      isDefault: method.isDefault || false,
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSave = () => {
    if (editingId) {
      // Update existing
      setPaymentMethods(paymentMethods.map(p =>
        p.id === editingId ? { ...p, ...formData, last4: formData.cardNumber.slice(-4) } : p
      ));
    } else {
      // Add new
      const newId = paymentMethods.length + 1;
      setPaymentMethods([...paymentMethods, {
        id: newId,
        type: formData.type,
        last4: formData.cardNumber.slice(-4),
        cardHolder: formData.cardHolder,
        expiry: formData.expiry,
        isDefault: formData.isDefault,
      }]);
    }
    setShowModal(false);
  };

  const getCardIcon = (type) => {
    switch(type) {
      case 'visa': return <CreditCard className="w-8 h-8 text-blue-600" />;
      case 'mastercard': return <CreditCard className="w-8 h-8 text-orange-500" />;
      case 'mobilemoney': return <Phone className="w-8 h-8 text-green-600" />;
      default: return <CreditCard className="w-8 h-8 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Payment Methods</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your saved payment methods and view transaction history.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Add Payment Method</span>
        </button>
      </div>

      {/* Payment Methods List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paymentMethods.map((method) => (
          <div key={method.id} className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                {getCardIcon(method.type)}
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-800 capitalize">{method.type}</p>
                    {method.isDefault && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle size={12} />
                        Default
                      </span>
                    )}
                  </div>
                  {method.type === 'mobilemoney' ? (
                    <p className="text-sm text-gray-600">{method.provider} • {method.phone}</p>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600">**** **** **** {method.last4}</p>
                      <p className="text-sm text-gray-500">{method.cardHolder} • Expires {method.expiry}</p>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1">
                {!method.isDefault && (
                  <button
                    onClick={() => setDefault(method.id)}
                    className="p-2 text-gray-400 hover:text-green-600 rounded"
                    title="Set as default"
                  >
                    <CheckCircle size={16} />
                  </button>
                )}
                <button
                  onClick={() => openEditModal(method)}
                  className="p-2 text-gray-400 hover:text-blue-600 rounded"
                  title="Edit"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDelete(method.id)}
                  className="p-2 text-gray-400 hover:text-red-600 rounded"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h2>
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{tx.description}</p>
                  <p className="text-xs text-gray-500">{new Date(tx.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="font-semibold text-gray-800">${tx.amount}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {editingId ? 'Edit Payment Method' : 'Add Payment Method'}
            </h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="visa">Visa</option>
                  <option value="mastercard">Mastercard</option>
                  <option value="mobilemoney">Mobile Money</option>
                </select>
              </div>
              {formData.type !== 'mobilemoney' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Holder Name</label>
                    <input
                      type="text"
                      name="cardHolder"
                      value={formData.cardHolder}
                      onChange={handleInputChange}
                      placeholder="John Mukasa"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date (MM/YY)</label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      placeholder="12/25"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
                    <select
                      name="provider"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option>MTN</option>
                      <option>Airtel</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      placeholder="+256 700 123 456"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </>
              )}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label className="text-sm text-gray-700">Set as default payment method</label>
              </div>
              <button
                type="button"
                onClick={handleSave}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                {editingId ? 'Update' : 'Add'} Payment Method
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentMethods;