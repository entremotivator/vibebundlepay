import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  LayoutDashboard, 
  FileText, 
  CreditCard, 
  Users, 
  BarChart3, 
  ArrowUpDown,
  Settings,
  Zap,
  Bot
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Bills', href: '/bills', icon: FileText },
  { name: 'Payments', href: '/payments', icon: ArrowUpDown },
  { name: 'Vendors', href: '/vendors', icon: Users },
  { name: 'Cards', href: '/cards', icon: CreditCard },
  { name: 'Insights', href: '/insights', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const { settings } = useTheme();
  const isCollapsed = settings.sidebarMode === 'collapsed';

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-6 border-b border-slate-200">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
          <div className="w-8 h-8 accent-bg rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && (
            <span className="sidebar-text text-xl font-bold accent-text">
              BundlPay
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className={`flex-1 py-6 space-y-2 ${isCollapsed ? 'px-2' : 'px-6'}`}>
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `group flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-3'} py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-50 accent-text border border-indigo-100'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`
            }
            title={isCollapsed ? item.name : undefined}
          >
            <item.icon className={`h-5 w-5 flex-shrink-0 transition-colors duration-200 ${isCollapsed ? '' : 'mr-3'}`} />
            {!isCollapsed && <span className="sidebar-text">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      {/* AI Assistant Button */}
      <div className={`border-t border-slate-200 ${isCollapsed ? 'p-2' : 'p-6'}`}>
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('openAIAssistant'))}
          className={`w-full flex items-center justify-center ${isCollapsed ? 'px-2 py-2' : 'px-4 py-3'} bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl`}
          title={isCollapsed ? 'AI Assistant' : undefined}
        >
          <Bot className="w-5 h-5 mr-2" />
          {!isCollapsed && <span className="sidebar-text">AI Assistant</span>}
        </button>
      </div>
    </div>
  );
}