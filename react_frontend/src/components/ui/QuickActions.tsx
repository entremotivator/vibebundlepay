import React from 'react';
import { Plus, Upload, Zap, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const actions = [
  {
    title: 'Pay Bill',
    description: 'Upload or email invoice',
    icon: Plus,
    gradient: 'from-indigo-500 to-purple-600',
    hoverGradient: 'from-indigo-600 to-purple-700',
    route: '/payments/new'
  },
  {
    title: 'Quick Upload',
    description: 'Drag & drop invoices',
    icon: Upload,
    gradient: 'from-emerald-500 to-teal-600',
    hoverGradient: 'from-emerald-600 to-teal-700',
    route: '/bills'
  },
  {
    title: 'Auto-Pay',
    description: 'Set up recurring payments',
    icon: Zap,
    gradient: 'from-amber-500 to-orange-600',
    hoverGradient: 'from-amber-600 to-orange-700',
    route: '/payments'
  },
  {
    title: 'Add Vendor',
    description: 'Onboard new supplier',
    icon: Users,
    gradient: 'from-pink-500 to-rose-600',
    hoverGradient: 'from-pink-600 to-rose-700',
    route: '/vendors/add'
  }
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <button
            key={action.title}
            onClick={() => navigate(action.route)}
            className={`group relative overflow-hidden bg-gradient-to-br ${action.gradient} hover:${action.hoverGradient} text-white rounded-lg p-4 transition-all duration-300 transform hover:scale-105 hover:shadow-xl`}
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <action.icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
              <div>
                <p className="font-semibold text-sm">{action.title}</p>
                <p className="text-xs opacity-90">{action.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}