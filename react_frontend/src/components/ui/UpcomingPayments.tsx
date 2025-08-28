import React from 'react';
import { Calendar, DollarSign, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const payments = [
  {
    vendor: 'Acme Corp',
    amount: '$12,500',
    dueDate: 'Today',
    status: 'pending',
    priority: 'high'
  },
  {
    vendor: 'TechStart LLC',
    amount: '$3,200',
    dueDate: 'Tomorrow',
    status: 'approved',
    priority: 'medium'
  },
  {
    vendor: 'Global Supplies',
    amount: '$8,750',
    dueDate: 'Dec 18',
    status: 'pending',
    priority: 'low'
  },
  {
    vendor: 'Cloud Services',
    amount: '$1,890',
    dueDate: 'Dec 20',
    status: 'scheduled',
    priority: 'medium'
  }
];

export function UpcomingPayments() {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800';
      case 'approved':
        return 'bg-emerald-100 text-emerald-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-amber-500';
      case 'low':
        return 'border-l-emerald-500';
      default:
        return 'border-l-slate-300';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Upcoming Payments</h3>
          <p className="text-slate-600 text-sm">Bills requiring attention</p>
        </div>
        <Calendar className="w-5 h-5 text-slate-400" />
      </div>

      <div className="space-y-4">
        {payments.map((payment, index) => (
          <div
            key={payment.vendor}
            className={`border-l-4 ${getPriorityColor(payment.priority)} bg-slate-50 rounded-r-lg p-4 hover:bg-slate-100 transition-all duration-200 transform hover:scale-[1.02] cursor-pointer group`}
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                {payment.vendor}
              </h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                {payment.status}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-slate-600">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold">{payment.amount}</span>
                </div>
                <div className="flex items-center space-x-1 text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{payment.dueDate}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => navigate('/payments/all')}
        className="w-full mt-4 py-3 bg-indigo-50 text-indigo-600 rounded-lg font-medium hover:bg-indigo-100 transition-colors duration-200"
      >
        View All Payments
      </button>
    </div>
  );
}