import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { ArrowLeft, Clock, Truck, CreditCard, Calendar, IndianRupee } from 'lucide-react';

interface TermsConditionsProps {
  onAccept: () => void;
  onBack: () => void;
}

export default function TermsConditions({ onAccept, onBack }: TermsConditionsProps) {
  const [agreed, setAgreed] = useState(false);

  const handleAccept = () => {
    if (agreed) {
      onAccept();
    }
  };

  const terms = [
    {
      icon: <Clock className="w-5 h-5 text-purple-600" />,
      title: 'Minimum Timeline',
      description: 'All custom paintings require a minimum of 15 days to complete from the date of confirmation.'
    },
    {
      icon: <Truck className="w-5 h-5 text-pink-600" />,
      title: 'Delivery Charges',
      description: 'Delivery fee will be paid by the customer and calculated based on location during checkout.'
    },
    {
      icon: <CreditCard className="w-5 h-5 text-orange-600" />,
      title: 'Full Payment Required',
      description: 'Complete payment must be made before the artist begins work on your custom painting.'
    },
    {
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      title: 'Delivery Timeline',
      description: 'Delivery date may be extended based on the complexity and difficulty of the artwork requested.'
    },
    {
      icon: <IndianRupee className="w-5 h-5 text-green-600" />,
      title: 'Platform Fee',
      description: 'A platform fee of ₹20 will be added to your total order amount.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="p-2 hover:bg-white/50 rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold text-gray-800 ml-4">Terms & Conditions</h1>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-lg text-gray-800 mb-2">Please Review Our Terms</h2>
          <p className="text-sm text-gray-600">
            Understanding these terms helps ensure a smooth experience
          </p>
        </div>

        {/* Terms List */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-lg text-gray-800">
              Service Terms
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {terms.map((term, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50/50 rounded-xl">
                <div className="flex-shrink-0 mt-1">
                  {term.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {term.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {term.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Additional Terms */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-800 mb-3">Additional Information</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Revisions may be possible during the initial sketch phase</p>
              <p>• Final artwork will be photographed and sent for approval before shipping</p>
              <p>• Paintings are carefully packaged to prevent damage during transit</p>
              <p>• Customer satisfaction is our priority - we'll work with you to ensure you love your artwork</p>
            </div>
          </CardContent>
        </Card>

        {/* Agreement Checkbox */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start space-x-3">
              <Checkbox
                id="agree-terms"
                checked={agreed}
                onCheckedChange={setAgreed}
                className="mt-1 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
              />
              <div>
                <label 
                  htmlFor="agree-terms" 
                  className="text-sm text-gray-700 leading-relaxed cursor-pointer"
                >
                  I have read and agree to the terms and conditions mentioned above. I understand the minimum timeline, payment requirements, and delivery policies.
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Button
          onClick={handleAccept}
          disabled={!agreed}
          className={`w-full py-4 rounded-xl shadow-lg transition-all duration-300 ${
            agreed
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white hover:shadow-xl'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {agreed ? 'Continue to Payment' : 'Please accept terms to continue'}
        </Button>
      </div>
    </div>
  );
}
