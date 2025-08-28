import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowUpRight,
  Plus,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { MetricCard } from '../ui/MetricCard';
import { QuickActions } from '../ui/QuickActions';
import { RecentActivity } from '../ui/RecentActivity';
import { UpcomingPayments } from '../ui/UpcomingPayments';
import { SpendingChart } from '../ui/SpendingChart';
import { useDashboardMetrics } from '../../hooks/useApi';
import { useAuth } from '../../contexts/AuthContext';

export function Dashboard() {
  const { data: dashboardData, loading, error } = useDashboardMetrics();
  const { user } = useAuth();
  
  // Default metrics (will be replaced with API data when loaded)
  const defaultMetrics = [
    {
      title: 'Total Spend',
      value: '$127,450',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: DollarSign
    },
    {
      title: 'Pending Bills',
      value: '23',
      change: '-8 from yesterday',
      changeType: 'neutral' as const,
      icon: FileText
    },
    {
      title: 'Active Vendors',
      value: '156',
      change: '+3 this month',
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: 'Avg. Processing Time',
      value: '47s',
      change: '-13s improved',
      changeType: 'positive' as const,
      icon: Clock
    }
  ];
  
  // Metrics from API data when available
  const metrics = dashboardData?.data ? [
    {
      title: 'Total Spend',
      value: `$${dashboardData.data.total_amount?.toLocaleString() || '127,450'}`,
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: DollarSign
    },
    {
      title: 'Pending Bills',
      value: dashboardData.data.total_bills?.toString() || '23',
      change: '-8 from yesterday',
      changeType: 'neutral' as const,
      icon: FileText
    },
    {
      title: 'Active Vendors',
      value: dashboardData.data.active_vendors?.toString() || '156',
      change: '+3 this month',
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: 'Avg. Processing Time',
      value: '47s',
      change: '-13s improved',
      changeType: 'positive' as const,
      icon: Clock
    }
  ] : defaultMetrics;

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
          Welcome back, {user?.first_name || 'Nelson'}
        </h1>
        <p className="text-slate-600">
          Here's what's happening with your business finances today.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <QuickActions />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.title} {...metric} index={index} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Spending Chart */}
        <div className="lg:col-span-2">
          <SpendingChart />
        </div>

        {/* Upcoming Payments */}
        <div>
          <UpcomingPayments />
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <RecentActivity />
      </div>
    </div>
  );
}

