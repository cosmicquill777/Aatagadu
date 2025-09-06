import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { ArrowLeft, MapPin, Truck, Calculator } from 'lucide-react';

interface AddressPageProps {
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
  };
  deliveryFee: number;
  onUpdate: (address: any, deliveryFee: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function AddressPage({ address, deliveryFee, onUpdate, onNext, onBack }: AddressPageProps) {
  const [formAddress, setFormAddress] = useState(address);
  const [calculatedFee, setCalculatedFee] = useState(deliveryFee);

  const calculateDeliveryFee = (pincode: string, state: string) => {
    // Basic delivery fee calculation based on location
    const baseFee = 50;
    const stateFees: { [key: string]: number } = {
      'maharashtra': 50,
      'delhi': 60,
      'karnataka': 70,
      'tamil nadu': 80,
      'west bengal': 75,
      'gujarat': 65,
      'rajasthan': 85,
      'uttar pradesh': 70,
      'punjab': 90,
      'haryana': 65
    };
    
    const stateNormalized = state.toLowerCase();
    const stateFee = stateFees[stateNormalized] || 100; // Default fee for other states
    
    // Add extra fee for remote pincodes (simplified logic)
    const remoteAreas = ['6', '7', '8', '9']; // Pincodes starting with these are considered remote
    const isRemote = remoteAreas.some(prefix => pincode.startsWith(prefix));
    const remoteFee = isRemote ? 50 : 0;
    
    return baseFee + stateFee + remoteFee;
  };

  const handleInputChange = (field: string, value: string) => {
    const newAddress = { ...formAddress, [field]: value };
    setFormAddress(newAddress);
    
    // Recalculate delivery fee when pincode or state changes
    if (field === 'pincode' || field === 'state') {
      if (newAddress.pincode && newAddress.state) {
        const newFee = calculateDeliveryFee(newAddress.pincode, newAddress.state);
        setCalculatedFee(newFee);
      }
    }
  };

  const handleNext = () => {
    const fullAddress = `${formAddress.street}, ${formAddress.city}, ${formAddress.state} - ${formAddress.pincode}`;
    const updatedAddress = { ...formAddress, fullAddress };
    onUpdate(updatedAddress, calculatedFee);
    onNext();
  };

  const isFormValid = formAddress.street && formAddress.city && formAddress.state && formAddress.pincode;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-4 sm:px-6 py-8">
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Button
            onClick={onBack}
            variant="outline"
            size="icon"
            className="border-purple-200 hover:bg-purple-50"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Delivery Address</h1>
            <p className="text-gray-600">Where should we deliver your painting?</p>
          </div>
        </div>

        {/* Address Form */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              <span>Delivery Address</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="street">Street Address</Label>
              <Textarea
                id="street"
                placeholder="Enter your full street address"
                value={formAddress.street}
                onChange={(e) => handleInputChange('street', e.target.value)}
                className="bg-white/90 border-purple-200 focus:border-purple-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="City"
                  value={formAddress.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className="bg-white/90 border-purple-200 focus:border-purple-400"
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  placeholder="State"
                  value={formAddress.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="bg-white/90 border-purple-200 focus:border-purple-400"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="pincode"
                placeholder="Enter 6-digit pincode"
                value={formAddress.pincode}
                onChange={(e) => handleInputChange('pincode', e.target.value)}
                maxLength={6}
                className="bg-white/90 border-purple-200 focus:border-purple-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* Delivery Fee Calculation */}
        <Card className="bg-gradient-to-r from-purple-100 to-pink-100 border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Delivery Information</h3>
                <p className="text-sm text-gray-600">Calculated based on your location</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Base delivery fee</span>
                <span className="font-medium">₹50</span>
              </div>
              
              {formAddress.state && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">State: {formAddress.state}</span>
                  <span className="font-medium">₹{calculateDeliveryFee('', formAddress.state) - 50}</span>
                </div>
              )}
              
              {formAddress.pincode && formAddress.pincode.length === 6 && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Location charges</span>
                  <span className="font-medium">
                    ₹{calculatedFee - calculateDeliveryFee('', formAddress.state || '')}
                  </span>
                </div>
              )}

              <div className="border-t pt-3 flex items-center justify-between">
                <span className="font-bold text-gray-800">Total Delivery Fee</span>
                <span className="text-xl font-bold text-purple-600">₹{calculatedFee}</span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-blue-600" />
                <p className="text-sm text-blue-800">
                  Delivery fee varies by location. Remote areas may have additional charges.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Button
          onClick={handleNext}
          disabled={!isFormValid}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 text-lg font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Terms & Conditions
        </Button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Your painting will be delivered within 15-30 days
        </p>
      </div>
    </div>
  );
}
