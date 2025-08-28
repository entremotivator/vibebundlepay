import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { AIAssistant } from './components/ai/AIAssistant';

// Import all pages
import { Dashboard } from './components/pages/Dashboard';
import { Bills } from './components/pages/Bills';
import { Payments } from './components/pages/Payments';
import { NewPayment } from './components/pages/NewPayment';
import { AllPayments } from './components/pages/AllPayments';
import { Vendors } from './components/pages/Vendors';
import { AddVendor } from './components/pages/AddVendor';
import { AllVendors } from './components/pages/AllVendors';
import { Cards } from './components/pages/Cards';
import { RequestCard } from './components/pages/RequestCard';
import { Insights } from './components/pages/Insights';
import { Settings } from './components/pages/Settings';
import { Login } from './components/pages/Login';

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return <>{children}</>;
};

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  // Listen for AI Assistant events
  useEffect(() => {
    const handleOpenAI = () => setAiAssistantOpen(true);
    window.addEventListener('openAIAssistant', handleOpenAI);
    return () => window.removeEventListener('openAIAssistant', handleOpenAI);
  }, []);

  return (
    <Router>
      {isAuthenticated ? (
        <div className="min-h-screen bg-slate-50 transition-colors duration-200">
          <div className="flex h-screen">
            {/* Desktop Sidebar */}
            <div className="hidden lg:flex lg:flex-shrink-0">
              <div className="sidebar-container flex flex-col w-72 transition-all duration-200">
                <div className="flex flex-col flex-grow bg-white border-r border-slate-200 overflow-y-auto transition-colors duration-200">
                  <Sidebar />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden">
              {/* Mobile Navigation */}
              <MobileNav 
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                onAIAssistant={() => setAiAssistantOpen(true)}
              />

              {/* Page Content */}
              <main className="flex-1 overflow-y-auto">
                <Routes>
                  <Route path="/" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/bills" element={
                    <ProtectedRoute>
                      <Bills />
                    </ProtectedRoute>
                  } />
                  <Route path="/payments" element={
                    <ProtectedRoute>
                      <Payments />
                    </ProtectedRoute>
                  } />
                  <Route path="/payments/new" element={
                    <ProtectedRoute>
                      <NewPayment />
                    </ProtectedRoute>
                  } />
                  <Route path="/payments/all" element={
                    <ProtectedRoute>
                      <AllPayments />
                    </ProtectedRoute>
                  } />
                  <Route path="/vendors" element={
                    <ProtectedRoute>
                      <Vendors />
                    </ProtectedRoute>
                  } />
                  <Route path="/vendors/add" element={
                    <ProtectedRoute>
                      <AddVendor />
                    </ProtectedRoute>
                  } />
                  <Route path="/vendors/all" element={
                    <ProtectedRoute>
                      <AllVendors />
                    </ProtectedRoute>
                  } />
                  <Route path="/cards" element={
                    <ProtectedRoute>
                      <Cards />
                    </ProtectedRoute>
                  } />
                  <Route path="/cards/request" element={
                    <ProtectedRoute>
                      <RequestCard />
                    </ProtectedRoute>
                  } />
                  <Route path="/insights" element={
                    <ProtectedRoute>
                      <Insights />
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  } />
                  <Route path="/login" element={<Login />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          </div>

          {/* AI Assistant */}
          <AIAssistant 
            isOpen={aiAssistantOpen}
            onClose={() => setAiAssistantOpen(false)}
            webhookUrl="https://api.bundlpay.com/webhook/ai-chat"
          />
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

