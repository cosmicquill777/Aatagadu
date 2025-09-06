import React from 'react';
import { Home, Palette, Image, Star, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  userName?: string;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Layout({ children, userName, currentPage, onNavigate }: LayoutProps) {
  const navigationItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'order', icon: Palette, label: 'Order' },
    { id: 'gallery', icon: Image, label: 'Gallery' },
    { id: 'reviews', icon: Star, label: 'Reviews' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const handleNavigation = (pageId: string) => {
    if (pageId === 'order') {
      onNavigate('artwork-description');
    } else {
      onNavigate(pageId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex flex-col">
      {/* Top Name Bar */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200/50 px-6 py-4 shadow-sm">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              InterArts
            </h1>
            {userName && (
              <p className="text-sm text-gray-600">Hello, {userName}!</p>
            )}
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 pb-20">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-purple-200/50 px-4 py-2 shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-around">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id || 
                (item.id === 'home' && currentPage === 'home') ||
                (item.id === 'order' && ['artwork-description', 'work-type', 'terms', 'payment'].includes(currentPage));
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}