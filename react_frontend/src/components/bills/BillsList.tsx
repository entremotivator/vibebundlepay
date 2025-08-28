import React from 'react';
import { Eye, Check, X, Clock, DollarSign, User, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface BillsListProps {
  searchQuery: string;
  filterStatus: string;
}

const mockBills = [
  {
    id: '1',
    vendor: 'Microsoft Corporation',
    amount: 2450.00,
    dueDate: '2024-01-15',
    status: 'pending',
    invoiceNumber: 'MS-2024-001',
    uploadDate: '2024-01-10',
    category: 'Software & Subscriptions'
  },
  {
    id: '2', 
    vendor: 'AWS (Amazon Web Services)',
    amount: 3200.00,
    dueDate: '2024-01-12',
    status: 'approved',
    invoiceNumber: 'AWS-INV-789',
    uploadDate: '2024-01-08',
    category: 'Infrastructure'
  },
  {
    id: '3',
    vendor: 'Netflix',
    amount: 150.00,
    dueDate: '2024-01-16',
    status: 'approved',
    invoiceNumber: 'NFLX-2024-001',
    uploadDate: '2024-01-11',
    category: 'Software & Subscriptions'
  },
  {
    id: '4',
    vendor: 'Spotify',
    amount: 200.00,
    dueDate: '2024-01-17',
    status: 'pending',
    invoiceNumber: 'SPOT-2024-001',
    uploadDate: '2024-01-13',
    category: 'Software & Subscriptions'
  },
  {
    id: '5',
    vendor: 'Slack Technologies',
    amount: 890.00,
    dueDate: '2024-01-20',
    status: 'processing',
    invoiceNumber: 'SLACK-2024-Q1',
    uploadDate: '2024-01-09',
    category: 'Software & Subscriptions'
  },
  {
    id: '6',
    vendor: 'Office Depot',
    amount: 156.78,
    dueDate: '2024-01-18',
    status: 'rejected',
    invoiceNumber: 'OD-45632',
    uploadDate: '2024-01-05',
    category: 'Office Supplies'
  },
  {
    id: '7',
    vendor: 'Google Workspace',
    amount: 720.00,
    dueDate: '2024-01-25',
    status: 'scheduled',
    invoiceNumber: 'GWS-2024-JAN',
    uploadDate: '2024-01-11',
    category: 'Software & Subscriptions'
  }
];

export function BillsList({ searchQuery, filterStatus }: BillsListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'approved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'scheduled':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'approved':
        return <Check className="w-4 h-4" />;
      case 'processing':
        return <Clock className="w-4 h-4" />;
      case 'rejected':
        return <X className="w-4 h-4" />;
      case 'scheduled':
        return <Calendar className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const filteredBills = mockBills.filter(bill => {
    const matchesSearch = bill.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bill.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bill.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || bill.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left py-4 px-6 font-semibold text-slate-900">Vendor</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-900">Amount</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-900">Due Date</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-900">Status</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-900">Category</th>
              <th className="text-right py-4 px-6 font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredBills.map((bill, index) => (
              <motion.tr
                key={bill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-slate-50 transition-colors duration-200 group"
              >
                <td className="py-4 px-6">
                  <div>
                    <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                      {bill.vendor}
                    </p>
                    <p className="text-sm text-slate-600">{bill.invoiceNumber}</p>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4 text-slate-400" />
                    <span className="font-semibold text-slate-900">
                      {bill.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-900">
                      {new Date(bill.dueDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(bill.status)}`}>
                    {getStatusIcon(bill.status)}
                    <span className="capitalize">{bill.status}</span>
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm text-slate-600">{bill.category}</span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-end space-x-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200">
                      <Eye className="w-5 h-5" />
                    </button>
                    {bill.status === 'pending' && (
                      <>
                        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200">
                          <Check className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200">
                          <X className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredBills.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No bills found</h3>
          <p className="text-slate-600">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}