import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  index: number;
}

export function MetricCard({ title, value, change, changeType, icon: Icon, index }: MetricCardProps) {
  const getChangeColor = () => {
    switch (changeType) {
      case 'positive':
        return 'text-emerald-600';
      case 'negative':
        return 'text-red-600';
      default:
        return 'text-slate-600';
    }
  };

  return (
    <div 
      className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
      style={{
        animationDelay: `${index * 100}ms`
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center group-hover:bg-indigo-100 transition-colors duration-200">
          <Icon className="w-6 h-6 text-indigo-600" />
        </div>
      </div>
      
      <div className="space-y-1">
        <p className="text-slate-600 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className={`text-sm font-medium ${getChangeColor()}`}>
          {change}
        </p>
      </div>
    </div>
  );
}