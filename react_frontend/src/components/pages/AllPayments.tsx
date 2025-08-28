import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Download, Calendar, ArrowUpRight, ArrowDownLeft, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const allPayments = [
  {
    id: '1',
    type: 'outgoing',
    vendor: 'Microsoft Corporation',
    amount: 2450.00,
    date: '2024-01-12',
    status: 'completed',
    method: 'ACH',
    reference: 'PAY-2024-001',
    category: 'Software'
  },
  {
    id: '2',
    type: 'incoming',
    vendor: 'Client Payment - Acme Corp',
    amount: 15000.00,
    date: '2024-01-11',
    status: 'completed',
    method: 'Wire Transfer',
    reference: 'REC-2024-001',
    category: 'Revenue'
  },
  {
    id: '3',
    type: 'outgoing',
    vendor: 'Netflix',
    amount: 150.00,
    date: '2024-01-11',
    status: 'completed',
    method: 'Credit Card',
    reference: 'PAY-2024-003',
    category: 'Software'
  },
  {
    id: '4',
    type: 'outgoing',
    vendor: 'Spotify',
    amount: 200.00,
    date: '2024-01-13',
    status: 'completed',
    method: 'Credit Card',
    reference: 'PAY-2024-004',
    category: 'Software'
  },
  {
    id: '5',
    type: 'outgoing',
    vendor: 'AWS (Amazon Web Services)',
    amount: 3200.00,
    date: '2024-01-10',
    status: 'processing',
    method: 'Credit Card',
    reference: 'PAY-2024-002',
    category: 'Infrastructure'
  },
  {
    id: '6',
    type: 'outgoing',
    vendor: 'Slack Technologies',
    amount: 890.00,
    date: '2024-01-09',
    status: 'completed',
    method: 'ACH',
    reference: 'PAY-2024-005',
    category: 'Software'
  },
  {
    id: '7',
    type: 'outgoing',
    vendor: 'Google Workspace',
    amount: 720.00,
    date: '2024-01-08',
    status: 'scheduled',
    method: 'ACH',
    reference: 'PAY-2024-006',
    category: 'Software'
  },
  {
    id: '8',
    type: 'outgoing',
    vendor: 'Office Depot',
    amount: 156.78,
    date: '2024-01-07',
    status: 'completed',
    method: 'Credit Card',
    reference: 'PAY-2024-007',
    category: 'Office Supplies'
  },
  {
    id: '9',
    type: 'incoming',
    vendor: 'Client Payment - TechStart LLC',
    amount: 8500.00,
    date: '2024-01-06',
    status: 'completed',
    method: 'ACH',
    reference: 'REC-2024-002',
    category: 'Revenue'
  },
  {
    id: '10',
    type: 'outgoing',
    vendor: 'Adobe Creative Cloud',
    amount: 599.88,
    date: '2024-01-05',
    status: 'completed',
    method: 'Credit Card',
    reference: 'PAY-2024-008',
    category: 'Software'
  }
];

export function AllPayments() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'scheduled':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'processing':
        return <Clock className="w-4 h-4" />;
      case 'scheduled':
        return <Calendar className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const filteredPayments = allPayments.filter(payment => {
    const matchesSearch = payment.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === 'all' || payment.type === filterType;
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => navigate('/payments')}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-200"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">All Payments</h1>
            <p className="text-slate-600">Complete payment history and transactions</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search payments, vendors, or references..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Types</option>
              <option value="outgoing">Outgoing</option>
              <option value="incoming">Incoming</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="scheduled">Scheduled</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Payment</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Amount</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Date</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Method</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Reference</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Category</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredPayments.map((payment, index) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 transition-colors duration-200 group cursor-pointer"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        payment.type === 'outgoing' 
                          ? 'bg-red-100 text-red-600' 
                          : 'bg-emerald-100 text-emerald-600'
                      }`}>
                        {payment.type === 'outgoing' ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownLeft className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                          {payment.vendor}
                        </p>
                        <p className="text-sm text-slate-600 capitalize">{payment.type} Payment</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4 text-slate-400" />
                      <span className={`font-semibold ${
                        payment.type === 'outgoing' ? 'text-red-600' : 'text-emerald-600'
                      }`}>
                        {payment.type === 'outgoing' ? '-' : '+'}
                        {payment.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-slate-900">
                      {new Date(payment.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-slate-600">{payment.method}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                      <span className="capitalize">{payment.status}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-slate-600 font-mono">{payment.reference}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-slate-600">{payment.category}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No payments found</h3>
            <p className="text-slate-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}