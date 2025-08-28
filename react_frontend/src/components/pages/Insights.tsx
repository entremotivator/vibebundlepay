import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Calendar, 
  Download,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, BarChart, Bar } from 'recharts';
import { useNavigate } from 'react-router-dom';

const spendingData = [
  { month: 'Jan', amount: 85000, forecast: 88000 },
  { month: 'Feb', amount: 92000, forecast: 91000 },
  { month: 'Mar', amount: 78000, forecast: 82000 },
  { month: 'Apr', amount: 95000, forecast: 93000 },
  { month: 'May', amount: 110000, forecast: 108000 },
  { month: 'Jun', amount: 127000, forecast: 125000 },
];

const categoryData = [
  { name: 'Software & Subscriptions', value: 45000, color: '#6366F1' },
  { name: 'Infrastructure', value: 32000, color: '#10B981' },
  { name: 'Marketing', value: 28000, color: '#F59E0B' },
  { name: 'Office Supplies', value: 12000, color: '#EF4444' },
  { name: 'Travel', value: 10000, color: '#8B5CF6' },
];

const vendorData = [
  { name: 'AWS', amount: 38200, growth: 12 },
  { name: 'Microsoft', amount: 24500, growth: -5 },
  { name: 'Google', amount: 18900, growth: 8 },
  { name: 'Slack', amount: 8900, growth: 15 },
  { name: 'Adobe', amount: 6200, growth: -2 },
];

const insights = [
  {
    type: 'warning',
    icon: AlertTriangle,
    title: 'Budget Alert',
    description: 'Software spending is 15% over budget this month',
    action: 'Review subscriptions'
  },
  {
    type: 'success',
    icon: CheckCircle,
    title: 'Cost Optimization',
    description: 'Saved $2,400 by consolidating vendors last month',
    action: 'View details'
  },
  {
    type: 'info',
    icon: TrendingUp,
    title: 'Spending Trend',
    description: 'Overall spending increased 18% compared to last quarter',
    action: 'Analyze trend'
  }
];

export function Insights() {
  const navigate = useNavigate();

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Insights</h1>
            <p className="text-slate-600">
              AI-powered financial insights and spending analytics
            </p>
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors duration-200">
              <Calendar className="w-4 h-4" />
              <span>This Month</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl border border-slate-200 p-6"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                insight.type === 'warning' ? 'bg-amber-100' :
                insight.type === 'success' ? 'bg-emerald-100' :
                'bg-blue-100'
              }`}>
                <insight.icon className={`w-6 h-6 ${
                  insight.type === 'warning' ? 'text-amber-600' :
                  insight.type === 'success' ? 'text-emerald-600' :
                  'text-blue-600'
                }`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-2">{insight.title}</h3>
                <p className="text-sm text-slate-600 mb-3">{insight.description}</p>
                <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
                  {insight.action}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Spending Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Spending Trend</h3>
              <p className="text-sm text-slate-600">Monthly spending vs forecast</p>
            </div>
            <BarChart3 className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, '']}
                  labelFormatter={(label) => `Month: ${label}`}
                />
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="#cbd5e1"
                  fill="#f1f5f9"
                  strokeDasharray="5 5"
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#6366f1"
                  fill="url(#colorGradient)"
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Spending by Category</h3>
              <p className="text-sm text-slate-600">This month's breakdown</p>
            </div>
            <PieChart className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-sm text-slate-600 truncate">{category.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Vendors */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl border border-slate-200 p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Top Vendors</h3>
            <p className="text-sm text-slate-600">Highest spending vendors this month</p>
          </div>
          <button 
            onClick={() => navigate('/vendors/all')}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200"
          >
            View All Vendors
          </button>
        </div>
        
        <div className="space-y-4">
          {vendorData.map((vendor, index) => (
            <motion.div
              key={vendor.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {vendor.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{vendor.name}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">
                      ${vendor.amount.toLocaleString()}
                    </span>
                    <div className={`flex items-center space-x-1 ${
                      vendor.growth >= 0 ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {vendor.growth >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span className="text-xs font-medium">
                        {Math.abs(vendor.growth)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-24 bg-slate-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(vendor.amount / Math.max(...vendorData.map(v => v.amount))) * 100}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}