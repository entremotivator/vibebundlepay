import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Building2, 
  Mail, 
  Phone, 
  MapPin,
  Star,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const vendors = [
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
  }
];

export function Vendors() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showAddVendor, setShowAddVendor] = useState(false);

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

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || vendor.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  const totalVendors = vendors.length;
  const activeVendors = vendors.filter(v => v.status === 'active').length;
  const totalSpent = vendors.reduce((sum, v) => sum + v.totalSpent, 0);

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Vendors</h1>
            <p className="text-slate-600">
              Manage your supplier relationships and payment terms
            </p>
          </div>
          <button
            onClick={() => navigate('/vendors/add')}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            <span>Add Vendor</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">{totalVendors}</p>
            <p className="text-sm text-slate-600">Total Vendors</p>
            <p className="text-xs text-emerald-600 mt-1">{activeVendors} active</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">
              ${totalSpent.toLocaleString()}
            </p>
            <p className="text-sm text-slate-600">Total Spent</p>
            <p className="text-xs text-emerald-600 mt-1">This year</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">4.2</p>
            <p className="text-sm text-slate-600">Avg. Rating</p>
            <div className="flex mt-1">
              {renderStars(4)}
            </div>
          </div>
        </motion.div>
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
            <button className="flex items-center space-x-2 px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors duration-200">
              <Filter className="w-5 h-5 text-slate-600" />
              <span className="text-slate-600">More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredVendors.map((vendor, index) => (
          <motion.div
            key={vendor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center overflow-hidden">
                  {vendor.logo ? (
                    <img 
                      src={vendor.logo} 
                      alt={`${vendor.name} logo`}
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <Building2 className="w-6 h-6 text-white" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                    {vendor.name}
                  </h3>
                  <p className="text-sm text-slate-600">{vendor.category}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(vendor.status)}`}>
                {vendor.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Mail className="w-4 h-4" />
                <span>{vendor.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Phone className="w-4 h-4" />
                <span>{vendor.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                <span>{vendor.address}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div>
                <p className="text-lg font-bold text-slate-900">
                  ${vendor.totalSpent.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600">Total spent</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-1">
                  {renderStars(vendor.rating)}
                </div>
                <p className="text-xs text-slate-600">{vendor.paymentTerms}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}