import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { CheckCircle, Palette, Clock, ArrowRight, Sparkles, Home } from 'lucide-react';

interface ConfirmationPageProps {
  onGoHome: () => void;
}

export default function ConfirmationPage({ onGoHome }: ConfirmationPageProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Countdown timer
    const countdownTimer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownTimer);
          onGoHome();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, [onGoHome]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-4 sm:px-6 py-8 flex items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl text-center relative z-10">
        {/* Large Success Circle */}
        <div className="mb-8">
          <div className="relative">
            {/* Main Success Circle */}
            <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-2xl animate-pulse">
              <CheckCircle className="w-16 h-16 text-white drop-shadow-lg" />
            </div>
            
            {/* Floating sparkles */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-purple-400 rounded-full animate-ping"></div>
            <div className="absolute top-4 -left-4 w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
          </div>
          
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Your painting request has been submitted!
          </h1>
          
          <p className="text-lg text-gray-600 mb-2">
            Payment successful! We're excited to create your masterpiece.
          </p>
          
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-100 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-green-700">Order Confirmed</span>
          </div>
        </div>

        {/* Details Card */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl mb-8">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-800">Request Submitted</h3>
                  <p className="text-sm text-gray-600">Our talented artists will review your request</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-800">What's Next?</h3>
                  <p className="text-sm text-gray-600">You'll receive updates within 24 hours</p>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                <p className="text-sm text-purple-800 font-medium">
                  🎨 Estimated delivery: 15-30 days
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button
            onClick={onGoHome}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 text-lg font-bold shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <Home className="w-5 h-5 mr-2" />
            Go to Home
          </Button>
          
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            <span>Redirecting automatically in {countdown} seconds...</span>
          </div>
        </div>

        {/* Order ID */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Order ID: <span className="font-mono font-semibold">IA{Date.now().toString().slice(-6)}</span>
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Made with ❤️ by RudraCore
          </p>
        </div>
      </div>
    </div>
  );
}
