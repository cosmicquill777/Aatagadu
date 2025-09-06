import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Palette, Sparkles, Clock, Shield, Users } from 'lucide-react';

interface HomePageProps {
  onOrderPainting: () => void;
  onLogout: () => void;
  userName?: string;
}

export default function HomePage({ onOrderPainting, userName }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-6 py-8">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome to InterArts
          </h1>
          <p className="text-gray-600 mt-1">Discover amazing art and connect with talented painters</p>
        </div>

        {/* Hero Section */}
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 shadow-xl mb-8">
          <CardContent className="p-8 text-center text-white">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-4 flex items-center justify-center">
              <Palette className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-xl font-bold mb-2">
              Custom Paintings Made Easy
            </h2>
            <p className="text-white/90 mb-6 leading-relaxed">
              Transform your ideas into beautiful artwork with our talented artists
            </p>
            <Button
              onClick={onOrderPainting}
              className="bg-white text-purple-600 hover:bg-gray-50 py-3 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Order a Painting
            </Button>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="space-y-4 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Expert Artists</h3>
                  <p className="text-sm text-gray-600">Professional artists ready to bring your vision to life</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-100 to-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Fast Delivery</h3>
                  <p className="text-sm text-gray-600">Minimum 15-day delivery with quality guaranteed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-100 to-orange-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Secure Payment</h3>
                  <p className="text-sm text-gray-600">Safe and secure payment processing with ₹20 platform fee</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="bg-gradient-to-r from-orange-50 to-pink-50 border border-orange-200 shadow-lg">
          <CardContent className="p-6">
            <h3 className="font-bold text-gray-800 mb-4">How It Works</h3>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Describe Your Vision</p>
                  <p className="text-sm text-gray-600">Tell us what you want painted</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Choose Style & Pay</p>
                  <p className="text-sm text-gray-600">Select artwork type and complete payment</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Receive Your Art</p>
                  <p className="text-sm text-gray-600">Get your custom painting delivered</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}