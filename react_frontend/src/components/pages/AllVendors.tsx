import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Download, Building2, Mail, Phone, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const allVendors = [
  {
    id: '1',
    name: 'Microsoft Corporation',
    category: 'Software & Subscriptions',
    email: 'billing@microsoft.com',
    phone: '+1 (800) 642-7676',
    address: 'Redmond, WA, USA',
    status: 'active',
    totalSpent: 24500.00,
    lastPayment: '2024-01-12',
    rating: 5,
    paymentTerms: 'Net 30'
  },
  {
    id: '2',
    name: 'AWS (Amazon Web Services)',
    category: 'Infrastructure',
    email: 'billing@aws.amazon.com',
    phone: '+1 (206) 266-4064',
    address: 'Seattle, WA, USA',
    status: 'active',
    totalSpent: 38200.00,
    lastPayment: '2024-01-10',
    rating: 5,
    paymentTerms: 'Net 15'
  },
  {
    id: '3',
    name: 'Slack Technologies',
    category: 'Software & Subscriptions',
    email: 'billing@slack.com',
    phone: '+1 (415) 630-7943',
    address: 'San Francisco, CA, USA',
    status: 'active',
    totalSpent: 8900.00,
    lastPayment: '2024-01-09',
    rating: 4,
    paymentTerms: 'Net 30'
  },
  {
    id: '4',
    name: 'Netflix',
    category: 'Software & Subscriptions',
    email: 'billing@netflix.com',
    phone: '+1 (408) 540-3700',
    address: 'Los Gatos, CA, USA',
    status: 'active',
    totalSpent: 1800.00,
    lastPayment: '2024-01-11',
    rating: 5,
    paymentTerms: 'Net 30',
    logo: 'https://cdn.brandfetch.io/idQD16GSD8/w/400/h/400/theme/dark/icon.jpeg?c=1dxbfHSJFAPEGdCLU4o5B'
  },
  {
    id: '5',
    name: 'Spotify',
    category: 'Software & Subscriptions',
    email: 'billing@spotify.com',
    phone: '+1 (212) 500-2000',
    address: 'New York, NY, USA',
    status: 'active',
    totalSpent: 2400.00,
    lastPayment: '2024-01-13',
    rating: 5,
    paymentTerms: 'Net 30',
    logo: 'https://cdn.brandfetch.io/id20mQyGeY/theme/dark/symbol.svg?c=1dxbfHSJFAPEGdCLU4o5B'
  },
  {
    id: '6',
    name: 'Office Depot',
    category: 'Office Supplies',
    email: 'corporate@officedepot.com',
    phone: '+1 (561) 438-4800',
    address: 'Boca Raton, FL, USA',
    status: 'active',
    totalSpent: 2156.78,
    lastPayment: '2024-01-05',
    rating: 3,
    paymentTerms: 'Net 30'
  },
  {
    id: '7',
    name: 'Google Workspace',
    category: 'Software & Subscriptions',
    email: 'workspace-billing@google.com',
    phone: '+1 (650) 253-0000',
    address: 'Mountain View, CA, USA',
    status: 'active',
    totalSpent: 7200.00,
    lastPayment: '2024-01-08',
    rating: 5,
    paymentTerms: 'Net 15'
  },
  {
    id: '8',
    name: 'Adobe Systems',
    category: 'Software & Subscriptions',
    email: 'billing@adobe.com',
    phone: '+1 (408) 536-6000',
    address: 'San Jose, CA, USA',
    status: 'active',
    totalSpent: 5999.88,
    lastPayment: '2024-01-05',
    rating: 4,
    paymentTerms: 'Net 30'
  },
  {
    id: '9',
    name: 'Salesforce',
    category: 'Software & Subscriptions',
    email: 'billing@salesforce.com',
    phone: '+1 (415) 901-7000',
    address: 'San Francisco, CA, USA',
    status: 'inactive',
    totalSpent: 12000.00,
    lastPayment: '2023-12-15',
    rating: 4,
    paymentTerms: 'Net 30'
  },
  {
    id: '10',
    name: 'Zoom Video Communications',
    category: 'Software & Subscriptions',
    email: 'billing@zoom.us',
    phone: '+1 (888) 799-9666',
    address: 'San Jose, CA, USA',
    status: 'active',
    totalSpent: 3600.00,
    lastPayment: '2024-01-01',
    rating: 5,
    paymentTerms: 'Net 30'
  }
];

export function AllVendors() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'inactive':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-amber-400 fill-current' : 'text-slate-300'
        }`}
      />
    ));
  };

  const filteredVendors = allVendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || vendor.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || vendor.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => navigate('/vendors')}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-200"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">All Vendors</h1>
            <p className="text-slate-600">Complete vendor directory and management</p>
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
              placeholder="Search vendors, categories, or contact details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Categories</option>
              <option value="Software & Subscriptions">Software & Subscriptions</option>
              <option value="Infrastructure">Infrastructure</option>
              <option value="Office Supplies">Office Supplies</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Vendors Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Vendor</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Contact</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Category</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Total Spent</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Rating</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-slate-900">Terms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredVendors.map((vendor, index) => (
                <motion.tr
                  key={vendor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 transition-colors duration-200 group cursor-pointer"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center overflow-hidden">
                        {vendor.logo ? (
                          <img 
                            src={vendor.logo} 
                            alt={`${vendor.name} logo`}
                            className="w-6 h-6 object-contain"
                          />
                        ) : (
                          <Building2 className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                          {vendor.name}
                        </p>
                        <p className="text-sm text-slate-600">{vendor.address}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <Mail className="w-4 h-4" />
                        <span>{vendor.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <Phone className="w-4 h-4" />
                        <span>{vendor.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-slate-600">{vendor.category}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-semibold text-slate-900">
                      ${vendor.totalSpent.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-1">
                      {renderStars(vendor.rating)}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(vendor.status)}`}>
                      {vendor.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-slate-600">{vendor.paymentTerms}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No vendors found</h3>
            <p className="text-slate-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}