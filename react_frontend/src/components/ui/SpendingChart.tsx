import React from 'react';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

export function SpendingChart() {
  const monthlyData = [
    { month: 'Jan', amount: 85000 },
    { month: 'Feb', amount: 92000 },
    { month: 'Mar', amount: 78000 },
    { month: 'Apr', amount: 95000 },
    { month: 'May', amount: 110000 },
    { month: 'Jun', amount: 127000 }
  ];

  const maxAmount = Math.max(...monthlyData.map(d => d.amount));

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Monthly Spending</h3>
          <p className="text-slate-600 text-sm">Track your business expenses over time</p>
        </div>
        <div className="flex items-center space-x-2 text-emerald-600">
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm font-medium">+18.2%</span>
        </div>
      </div>

      <div className="space-y-4">
        {monthlyData.map((data, index) => (
          <div key={data.month} className="flex items-center space-x-4 group">
            <div className="w-12 text-sm font-medium text-slate-600">
              {data.month}
            </div>
            <div className="flex-1 relative">
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000 ease-out group-hover:from-indigo-600 group-hover:to-purple-700"
                  style={{
                    width: `${(data.amount / maxAmount) * 100}%`,
                    animationDelay: `${index * 150}ms`
                  }}
                />
              </div>
            </div>
            <div className="w-20 text-right text-sm font-semibold text-slate-900">
              ${(data.amount / 1000).toFixed(0)}k
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-slate-900">$127,450</p>
            <p className="text-slate-600 text-sm">Total this month</p>
          </div>
          <button className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition-colors duration-200">
            <span className="text-sm font-medium">View details</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}