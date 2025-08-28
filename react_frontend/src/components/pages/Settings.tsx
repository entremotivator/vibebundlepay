import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  CreditCard, 
  Shield, 
  Bell, 
  Globe, 
  Palette,
  Save,
  Edit,
  Check,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const settingsSections = [
  {
    id: 'profile',
    title: 'Profile Settings',
    icon: User,
    description: 'Manage your account information'
  },
  {
    id: 'billing',
    title: 'Billing & Cards',
    icon: CreditCard,
    description: 'Payment methods and billing preferences'
  },
  {
    id: 'security',
    title: 'Security',
    icon: Shield,
    description: 'Password, 2FA, and security settings'
  },
  {
    id: 'notifications',
    title: 'Notifications',
    icon: Bell,
    description: 'Email and push notification preferences'
  },
  {
    id: 'integrations',
    title: 'Integrations',
    icon: Globe,
    description: 'Connect with accounting and other tools'
  },
  {
    id: 'appearance',
    title: 'Appearance',
    icon: Palette,
    description: 'Theme and display preferences'
  }
];

export function Settings() {
  const [activeSection, setActiveSection] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const { settings, updateSettings, resetToDefaults } = useTheme();
  const [formData, setFormData] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@bundlpay.com',
    company: 'BundlPay Inc.',
    phone: '+1 (555) 123-4567',
    timezone: 'America/New_York'
  });

  const renderProfileSettings = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Profile Information</h3>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center space-x-2 px-4 py-2 text-indigo-600 hover:text-indigo-700 transition-colors duration-200"
        >
          <Edit className="w-4 h-4" />
          <span>{isEditing ? 'Cancel' : 'Edit'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
            disabled={!isEditing}
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
            disabled={!isEditing}
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            disabled={!isEditing}
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            disabled={!isEditing}
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">Company</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
            disabled={!isEditing}
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200"
          />
        </div>
      </div>

      {isEditing && (
        <div className="flex space-x-3">
          <button
            onClick={() => setIsEditing(false)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="px-6 py-3 border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      )}
    </motion.div>
  );

  const renderNotificationSettings = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h3 className="text-lg font-semibold text-slate-900">Notification Preferences</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
          <div>
            <h4 className="font-medium text-slate-900">Bill Approvals</h4>
            <p className="text-sm text-slate-600">Get notified when bills need approval</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
          <div>
            <h4 className="font-medium text-slate-900">Payment Confirmations</h4>
            <p className="text-sm text-slate-600">Receive confirmation when payments are processed</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
          <div>
            <h4 className="font-medium text-slate-900">Budget Alerts</h4>
            <p className="text-sm text-slate-600">Alert when spending exceeds budget limits</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
          <div>
            <h4 className="font-medium text-slate-900">Weekly Reports</h4>
            <p className="text-sm text-slate-600">Get weekly spending and analytics reports</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>
      </div>
    </motion.div>
  );

  const renderSecuritySettings = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h3 className="text-lg font-semibold text-slate-900">Security Settings</h3>

      <div className="space-y-4">
        <div className="p-4 border border-slate-200 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-slate-900">Two-Factor Authentication</h4>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              <Check className="w-3 h-3 mr-1" />
              Enabled
            </span>
          </div>
          <p className="text-sm text-slate-600 mb-3">
            Add an extra layer of security to your account
          </p>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
            Manage 2FA
          </button>
        </div>

        <div className="p-4 border border-slate-200 rounded-lg">
          <h4 className="font-medium text-slate-900 mb-3">Password</h4>
          <p className="text-sm text-slate-600 mb-3">
            Last changed 30 days ago
          </p>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
            Change Password
          </button>
        </div>

        <div className="p-4 border border-slate-200 rounded-lg">
          <h4 className="font-medium text-slate-900 mb-3">Active Sessions</h4>
          <p className="text-sm text-slate-600 mb-3">
            Manage where you're signed in
          </p>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
            View Sessions
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderAppearanceSettings = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h3 className="text-lg font-semibold text-slate-900">Appearance Settings</h3>

      {/* Theme Selection */}
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-slate-900 mb-3">Theme</h4>
          <div className="grid grid-cols-3 gap-4">
            <button 
              onClick={() => updateSettings({ theme: 'light' })}
              className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                settings.theme === 'light' 
                  ? 'accent-border bg-indigo-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="w-full h-16 bg-white rounded border mb-3 flex items-center justify-center">
                <div className="w-8 h-8 bg-slate-100 rounded"></div>
              </div>
              <p className="font-medium text-sm">Light</p>
              <p className="text-xs text-slate-600">Default theme</p>
            </button>
            
            <button 
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                settings.theme === 'dark' 
                  ? 'accent-border bg-indigo-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="w-full h-16 bg-slate-800 rounded border mb-3 flex items-center justify-center">
                <div className="w-8 h-8 bg-slate-600 rounded"></div>
              </div>
              <p className="font-medium text-sm">Dark</p>
              <p className="text-xs text-slate-600">Easy on the eyes</p>
            </button>
            
            <button 
              onClick={() => updateSettings({ theme: 'auto' })}
              className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                settings.theme === 'auto' 
                  ? 'accent-border bg-indigo-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="w-full h-16 bg-gradient-to-br from-blue-50 to-indigo-100 rounded border mb-3 flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded shadow-sm"></div>
              </div>
              <p className="font-medium text-sm">Auto</p>
              <p className="text-xs text-slate-600">System preference</p>
            </button>
          </div>
        </div>

        {/* Color Scheme */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3">Accent Color</h4>
          <div className="flex space-x-3">
            <button 
              onClick={() => updateSettings({ accentColor: 'indigo' })}
              className={`w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full border-2 border-white shadow-lg transition-all duration-200 ${
                settings.accentColor === 'indigo' ? 'ring-2 ring-indigo-500 ring-offset-2' : 'hover:ring-2 hover:ring-indigo-500 hover:ring-offset-2'
              }`}
            ></button>
            <button 
              onClick={() => updateSettings({ accentColor: 'emerald' })}
              className={`w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full border-2 border-white shadow-lg transition-all duration-200 ${
                settings.accentColor === 'emerald' ? 'ring-2 ring-emerald-500 ring-offset-2' : 'hover:ring-2 hover:ring-emerald-500 hover:ring-offset-2'
              }`}
            ></button>
            <button 
              onClick={() => updateSettings({ accentColor: 'blue' })}
              className={`w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full border-2 border-white shadow-lg transition-all duration-200 ${
                settings.accentColor === 'blue' ? 'ring-2 ring-blue-500 ring-offset-2' : 'hover:ring-2 hover:ring-blue-500 hover:ring-offset-2'
              }`}
            ></button>
            <button 
              onClick={() => updateSettings({ accentColor: 'amber' })}
              className={`w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full border-2 border-white shadow-lg transition-all duration-200 ${
                settings.accentColor === 'amber' ? 'ring-2 ring-amber-500 ring-offset-2' : 'hover:ring-2 hover:ring-amber-500 hover:ring-offset-2'
              }`}
            ></button>
            <button 
              onClick={() => updateSettings({ accentColor: 'pink' })}
              className={`w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full border-2 border-white shadow-lg transition-all duration-200 ${
                settings.accentColor === 'pink' ? 'ring-2 ring-pink-500 ring-offset-2' : 'hover:ring-2 hover:ring-pink-500 hover:ring-offset-2'
              }`}
            ></button>
            <button 
              onClick={() => updateSettings({ accentColor: 'violet' })}
              className={`w-8 h-8 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full border-2 border-white shadow-lg transition-all duration-200 ${
                settings.accentColor === 'violet' ? 'ring-2 ring-violet-500 ring-offset-2' : 'hover:ring-2 hover:ring-violet-500 hover:ring-offset-2'
              }`}
            ></button>
          </div>
        </div>

        {/* Display Preferences */}
        <div className="space-y-4">
          <h4 className="font-medium text-slate-900">Display Preferences</h4>
          
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <h5 className="font-medium text-slate-900">Compact Mode</h5>
              <p className="text-sm text-slate-600">Reduce spacing and padding for more content</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.compactMode}
                onChange={(e) => updateSettings({ compactMode: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <h5 className="font-medium text-slate-900">High Contrast</h5>
              <p className="text-sm text-slate-600">Increase contrast for better accessibility</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.highContrast}
                onChange={(e) => updateSettings({ highContrast: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <h5 className="font-medium text-slate-900">Reduced Motion</h5>
              <p className="text-sm text-slate-600">Minimize animations and transitions</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.reducedMotion}
                onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>

        {/* Font Size */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3">Font Size</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Small</span>
              <span className="text-lg text-slate-600">Large</span>
            </div>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="2"
                value={settings.fontSize === 'small' ? 0 : settings.fontSize === 'medium' ? 1 : 2}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  const fontSize = value === 0 ? 'small' : value === 1 ? 'medium' : 'large';
                  updateSettings({ fontSize });
                }}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Small</span>
                <span>Medium</span>
                <span>Large</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Preferences */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3">Sidebar</h4>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => updateSettings({ sidebarMode: 'expanded' })}
              className={`p-3 border-2 rounded-lg transition-all duration-200 ${
                settings.sidebarMode === 'expanded' 
                  ? 'accent-border bg-indigo-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-4 h-8 bg-slate-300 rounded"></div>
                <div className="flex-1 h-8 bg-slate-100 rounded"></div>
              </div>
              <p className="text-sm font-medium">Expanded</p>
            </button>
            
            <button 
              onClick={() => updateSettings({ sidebarMode: 'collapsed' })}
              className={`p-3 border-2 rounded-lg transition-all duration-200 ${
                settings.sidebarMode === 'collapsed' 
                  ? 'accent-border bg-indigo-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-8 bg-slate-300 rounded"></div>
                <div className="flex-1 h-8 bg-slate-100 rounded"></div>
              </div>
              <p className="text-sm font-medium">Collapsed</p>
            </button>
          </div>
        </div>

        {/* Preview Section */}
        <div className="border-t border-slate-200 pt-6">
          <h4 className="font-medium text-slate-900 mb-3">Preview</h4>
          <div className="p-4 border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 accent-bg rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold text-sm">B</span>
              </div>
              <div>
                <h5 className="font-semibold text-slate-900">BundlPay Dashboard</h5>
                <p className="text-sm text-slate-600">Preview of your customized interface</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white rounded border border-slate-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                  <span className="text-sm font-medium">Active Bills</span>
                </div>
                <p className="text-lg font-bold text-slate-900">23</p>
              </div>
              <div className="p-3 bg-white rounded border border-slate-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 accent-bg rounded"></div>
                  <span className="text-sm font-medium">Total Spend</span>
                </div>
                <p className="text-lg font-bold text-slate-900">$127k</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="flex justify-between items-center pt-6 border-t border-slate-200">
          <button 
            onClick={resetToDefaults}
            className="text-sm text-slate-600 hover:text-slate-900 transition-colors duration-200"
          >
            Reset to defaults
          </button>
          <button className="px-6 py-2 accent-bg text-white rounded-lg font-medium hover:opacity-90 transition-all duration-200">
            Save Changes
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'security':
        return renderSecuritySettings();
      case 'appearance':
        return renderAppearanceSettings();
      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              {settingsSections.find(s => s.id === activeSection)?.title}
            </h3>
            <p className="text-slate-600">This section is coming soon!</p>
          </div>
        );
    }
  };

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Settings</h1>
        <p className="text-slate-600">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {settingsSections.map((section, index) => (
              <motion.button
                key={section.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <section.icon className="w-5 h-5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-medium">{section.title}</p>
                  <p className="text-xs text-slate-500 truncate">{section.description}</p>
                </div>
              </motion.button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}