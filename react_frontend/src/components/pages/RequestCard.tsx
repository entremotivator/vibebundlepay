import React, { useState } from 'react';
import { ArrowLeft, CreditCard, User, Building2, DollarSign, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export function RequestCard() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cardType: 'physical',
    cardName: '',
    holderName: '',
    department: '',
    spendingLimit: '',
    purpose: '',
    justification: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Request card logic here
    console.log('Requesting card:', formData);
    navigate('/cards');
  };

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => navigate('/cards')}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-200"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Request New Card</h1>
            <p className="text-slate-600">Request a new corporate card for your team</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Card Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Card Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, cardType: 'physical' }))}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    formData.cardType === 'physical'
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <p className="font-medium">Physical Card</p>
                  <p className="text-sm text-slate-600">Shipped to your address</p>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, cardType: 'virtual' }))}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    formData.cardType === 'virtual'
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <p className="font-medium">Virtual Card</p>
                  <p className="text-sm text-slate-600">Instant digital access</p>
                </button>
              </div>
            </div>

            {/* Card Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Card Name
                </label>
                <input
                  type="text"
                  value={formData.cardName}
                  onChange={(e) => setFormData(prev => ({ ...prev, cardName: e.target.value }))}
                  placeholder="e.g., Marketing Team Card"
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Cardholder Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={formData.holderName}
                    onChange={(e) => setFormData(prev => ({ ...prev, holderName: e.target.value }))}
                    placeholder="Full name on card"
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Department
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select department...</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="engineering">Engineering</option>
                    <option value="operations">Operations</option>
                    <option value="finance">Finance</option>
                    <option value="hr">Human Resources</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Monthly Spending Limit
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    value={formData.spendingLimit}
                    onChange={(e) => setFormData(prev => ({ ...prev, spendingLimit: e.target.value }))}
                    placeholder="5000"
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Primary Purpose
              </label>
              <select
                value={formData.purpose}
                onChange={(e) => setFormData(prev => ({ ...prev, purpose: e.target.value }))}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                required
              >
                <option value="">Select purpose...</option>
                <option value="software">Software & Subscriptions</option>
                <option value="marketing">Marketing & Advertising</option>
                <option value="travel">Travel & Entertainment</option>
                <option value="office">Office Supplies</option>
                <option value="equipment">Equipment & Hardware</option>
                <option value="general">General Business Expenses</option>
              </select>
            </div>

            {/* Justification */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Business Justification
              </label>
              <textarea
                value={formData.justification}
                onChange={(e) => setFormData(prev => ({ ...prev, justification: e.target.value }))}
                placeholder="Explain why this card is needed and how it will be used..."
                rows={4}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            {/* Actions */}
            <div className="flex space-x-4 pt-6">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Submit Request
              </button>
              <button
                type="button"
                onClick={() => navigate('/cards')}
                className="px-6 py-3 border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}