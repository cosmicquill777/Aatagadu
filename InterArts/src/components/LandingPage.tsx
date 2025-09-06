import React from 'react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="px-6 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
            InterArts
          </h1>
          <p className="text-gray-600 mt-2">Custom Paintings Made Easy</p>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        <div className="max-w-sm w-full text-center space-y-8">
          {/* Hero Image */}
          <div className="relative">
            <div className="w-80 h-80 mx-auto rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1717758220144-aae8c59dbd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwcGFpbnRpbmclMjBhcnR8ZW58MXx8fHwxNzU3MTM4Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Beautiful artistic painting"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-70"></div>
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full opacity-50"></div>
          </div>

          {/* Hero Text */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              Find Amazing <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Artists</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Connect with talented painters who will create custom artwork just for you. From portraits to landscapes, bring your vision to life.
            </p>
          </div>

          {/* CTA Button */}
          <Button
            onClick={onGetStarted}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 text-white py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Get Started
          </Button>
        </div>
      </main>

      {/* Features */}
      <div className="px-6 pb-8">
        <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
          <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm">
            <div className="w-8 h-8 bg-purple-100 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-purple-600">🎨</span>
            </div>
            <p className="text-xs text-gray-600">Custom Art</p>
          </div>
          <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm">
            <div className="w-8 h-8 bg-pink-100 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-pink-600">👨‍🎨</span>
            </div>
            <p className="text-xs text-gray-600">Expert Artists</p>
          </div>
          <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm">
            <div className="w-8 h-8 bg-orange-100 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-orange-600">🚚</span>
            </div>
            <p className="text-xs text-gray-600">Fast Delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
}