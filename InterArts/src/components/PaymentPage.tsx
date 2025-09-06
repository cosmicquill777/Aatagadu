import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { ArrowLeft, CreditCard, Smartphone, Building, Shield } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PaymentPageProps {
  price: number;
  paintingPrice?: number;
  deliveryFee?: number;
  onPaymentSuccess: () => void;
  onBack: () => void;
}

export default function PaymentPage({ price, paintingPrice, deliveryFee, onPaymentSuccess, onBack }: PaymentPageProps) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);

  const calculatedDeliveryFee = deliveryFee || 150; // Use provided delivery fee or default
  const platformFee = 20;
  const totalAmount = price + platformFee;

  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI',
      description: 'Pay using UPI apps like GPay, PhonePe, Paytm',
      icon: <Smartphone className="w-5 h-5" />
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, RuPay cards accepted',
      icon: <CreditCard className="w-5 h-5" />
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      description: 'Pay directly from your bank account',
      icon: <Building className="w-5 h-5" />
    }
  ];

  const handlePayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would integrate with a payment gateway here
      toast.success('Payment successful!');
      onPaymentSuccess();
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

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
        <h1 className="text-xl font-bold text-gray-800 ml-4">Payment</h1>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl space-y-6">
        {/* Order Summary */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-lg text-gray-800">
              Order Summary
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Artwork Price</span>
                <span className="font-semibold">₹{price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-semibold">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Platform Fee</span>
                <span className="font-semibold">₹{platformFee}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">Total Amount</span>
                  <span className="text-xl font-bold text-purple-600">₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-lg text-gray-800">
              Select Payment Method
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="flex items-center space-x-3 p-4 rounded-xl border-2 border-gray-100 hover:border-purple-200 transition-colors">
                    <RadioGroupItem
                      value={method.id}
                      id={method.id}
                      className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                    />
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="text-purple-600">
                        {method.icon}
                      </div>
                      <div>
                        <Label htmlFor={method.id} className="font-semibold text-gray-800 cursor-pointer">
                          {method.name}
                        </Label>
                        <p className="text-sm text-gray-600">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <Card className="bg-green-50 border border-green-200 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm text-green-800">
                  <strong>Secure Payment:</strong> Your payment information is encrypted and secure. We don't store your payment details.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pay Button */}
        <Button
          onClick={handlePayment}
          disabled={processing}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {processing ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing Payment...</span>
            </div>
          ) : (
            `Pay ₹${totalAmount.toLocaleString()} Now`
          )}
        </Button>

        {/* Terms Notice */}
        <p className="text-xs text-gray-500 text-center leading-relaxed">
          By clicking "Pay Now", you agree to our terms of service and confirm that you have read and understood all the conditions mentioned earlier.
        </p>
      </div>
    </div>
  );
}
