import React from 'react';
import { Check, Clock, X, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const activities = [
  {
    type: 'payment',
    description: 'Payment processed to Microsoft Corp',
    amount: '$2,450',
    time: '2 minutes ago',
    status: 'completed',
    icon: Check
  },
  {
    type: 'approval',
    description: 'Bill approved by Finance Team',
    amount: '$890',
    time: '15 minutes ago',
    status: 'approved',
    icon: Check
  },
  {
    type: 'upload',
    description: 'New invoice uploaded from AWS',
    amount: '$1,200',
    time: '1 hour ago',
    status: 'pending',
    icon: Clock
  },
  {
    type: 'vendor',
    description: 'New vendor added: TechStart LLC',
    amount: '',
    time: '2 hours ago',
    status: 'completed',
    icon: Check
  },
  {
    type: 'rejected',
    description: 'Payment rejected - insufficient funds',
    amount: '$5,500',
    time: '3 hours ago',
    status: 'rejected',
    icon: X
  }
];

export function RecentActivity() {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-600';
      case 'approved':
        return 'bg-blue-100 text-blue-600';
      case 'pending':
        return 'bg-amber-100 text-amber-600';
      case 'rejected':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
          <p className="text-slate-600 text-sm">Latest transactions and updates</p>
        </div>
        <button 
          onClick={() => navigate('/payments/all')}
          className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-700 transition-colors duration-200"
        >
          <span className="text-sm font-medium">View all</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200 cursor-pointer group"
            style={{
              animationDelay: `${index * 50}ms`
            }}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
              <activity.icon className="w-5 h-5" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                {activity.description}
              </p>
              <p className="text-xs text-slate-600">{activity.time}</p>
            </div>
            
            {activity.amount && (
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900">{activity.amount}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}