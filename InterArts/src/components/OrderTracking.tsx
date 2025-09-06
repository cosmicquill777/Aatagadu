import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle, Clock, Palette, Truck, Package, ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Order {
  id: string;
  description: string;
  work_type: string;
  price: number;
  delivery_fee: number;
  address: string;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'delivered' | 'rejected';
  tracking_stage: 'order_placed' | 'drawing_started' | 'order_delivered';
  created_at: string;
  rejection_reason?: string;
}

interface OrderTrackingProps {
  userId: string;
  onBack: () => void;
  onNewOrder: () => void;
}

export default function OrderTracking({ userId, onBack, onNewOrder }: OrderTrackingProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    if (!userId) return;
    const channel = supabase
      .channel('painting_requests_realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'painting_requests', filter: `user_id=eq.${userId}` }, () => {
        fetchOrders();
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('painting_requests')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrackingStages = (status: string, trackingStage: string) => {
    const stages = [
      { id: 'order_placed', label: 'Order Placed', icon: Package },
      { id: 'drawing_started', label: 'Drawing Started', icon: Palette },
      { id: 'order_delivered', label: 'Order Delivered', icon: Truck }
    ];

    const currentStageIndex = stages.findIndex(stage => stage.id === trackingStage);
    
    return stages.map((stage, index) => ({
      ...stage,
      completed: index <= currentStageIndex && status !== 'rejected',
      current: stage.id === trackingStage && status !== 'rejected'
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'accepted':
        return 'bg-blue-100 text-blue-700';
      case 'in-progress':
        return 'bg-orange-100 text-orange-700';
      case 'completed':
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-4 sm:px-6 py-8">
        <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        </div>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-gray-800">Your Orders</h1>
            <p className="text-gray-600">Track your painting requests</p>
          </div>
        </div>

        {/* New Order Button */}
        <Button
          onClick={onNewOrder}
          className="w-full mb-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"
        >
          <Palette className="w-4 h-4 mr-2" />
          Order New Painting
        </Button>

        {/* Orders List */}
        {orders.length === 0 ? (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Package className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">No orders yet</h3>
              <p className="text-gray-600 mb-4">Start by ordering your first custom painting!</p>
              <Button
                onClick={onNewOrder}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                Order Your First Painting
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const trackingStages = getTrackingStages(order.status, order.tracking_stage);
              
              return (
                <Card key={order.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg text-gray-800">
                        {order.work_type.charAt(0).toUpperCase() + order.work_type.slice(1)} Painting
                      </CardTitle>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">Ordered on {formatDate(order.created_at)}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Order Details */}
                    <div className="p-3 bg-gray-50 rounded-lg space-y-2">
                      <p className="text-sm text-gray-700">
                        <strong>Description:</strong> {order.description}
                      </p>
                      {order.reference_image && (
                        <img src={order.reference_image} alt="Reference" className="w-full max-w-xs h-32 object-cover rounded-md border" />
                      )}
                      <p className="text-sm text-gray-700">
                        <strong>Address:</strong> {order.address}
                      </p>
                      <div className="flex justify-between text-sm">
                        <span>Painting Price: ₹{order.price}</span>
                        <span>Delivery Fee: ₹{order.delivery_fee || 50}</span>
                      </div>
                      <div className="text-right font-bold text-purple-600">
                        Total: ₹{order.price + (order.delivery_fee || 50)}
                      </div>
                    </div>

                    {/* Rejection Reason */}
                    {order.status === 'rejected' && order.rejection_reason && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-800">
                          <strong>Rejection Reason:</strong> {order.rejection_reason}
                        </p>
                      </div>
                    )}

                    {/* Tracking Stages */}
                    {order.status !== 'rejected' && order.status !== 'pending' && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-gray-800">Order Progress</h4>
                        <div className="space-y-3">
                          {trackingStages.map((stage, index) => {
                            const Icon = stage.icon;
                            return (
                              <div
                                key={stage.id}
                                className={`flex items-center space-x-3 ${
                                  stage.completed ? 'text-green-600' : 'text-gray-400'
                                }`}
                              >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  stage.completed
                                    ? 'bg-green-100'
                                    : stage.current
                                    ? 'bg-blue-100'
                                    : 'bg-gray-100'
                                }`}>
                                  {stage.completed ? (
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                  ) : stage.current ? (
                                    <Clock className="w-5 h-5 text-blue-600" />
                                  ) : (
                                    <Icon className="w-5 h-5 text-gray-400" />
                                  )}
                                </div>
                                <span className={`font-medium ${
                                  stage.completed ? 'text-green-800' : 
                                  stage.current ? 'text-blue-800' : 'text-gray-500'
                                }`}>
                                  {stage.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
