
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'user' | 'admin';
  setActiveTab: (tab: 'user' | 'admin') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-red-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <i className="fas fa-shield-alt text-2xl"></i>
            <h1 className="text-xl font-bold tracking-tight">SafeRoute</h1>
          </div>
          
          <nav className="flex space-x-1 bg-red-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('user')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'user' ? 'bg-white text-red-700 shadow' : 'hover:bg-red-600'
              }`}
            >
              <i className="fas fa-user-circle mr-2"></i> User View
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'admin' ? 'bg-white text-red-700 shadow' : 'hover:bg-red-600'
              }`}
            >
              <i className="fas fa-lock mr-2"></i> Admin Panel
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-6">
        {children}
      </main>

      <footer className="bg-gray-100 border-t py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>&copy; 2024 SafeRoute Disaster Management System. Hackathon Edition.</p>
        </div>
      </footer>
    </div>
  );
};
