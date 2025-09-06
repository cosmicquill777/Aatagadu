import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { LogOut, Check, X, Eye, Clock, User, FileText, Palette } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner@2.0.3';

interface PaintingRequest {
  id: string;
  user_id: string;
  description: string;
  reference_image?: string;
  work_type: string;
  price: number;
  status: 'pending' | 'accepted' | 'rejected' | 'in-progress' | 'completed';
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
  user_email?: string;
}

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [requests, setRequests] = useState<PaintingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<PaintingRequest | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const { projectId, publicAnonKey } = await import('../utils/supabase/info');
      const { data: sessionData } = await supabase.auth.getSession();
      const jwt = sessionData.session?.access_token || publicAnonKey;
      const headers = {
        apikey: publicAnonKey,
        Authorization: `Bearer ${jwt}`,
        'Content-Type': 'application/json',
      } as const;

      const url = `https://${projectId}.supabase.co/rest/v1/painting_requests?select=*&order=created_at.desc`;
      const res = await fetch(url, { headers });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const rows = await res.json();
      const mapped = (rows || []).map((r: any) => ({
        ...r,
        status: r.status || 'pending',
        user_email: r.user?.email || r.user_email || 'Unknown',
        price: r.price ?? r.amount ?? 0,
        work_type: r.work_type ?? r.type ?? 'custom',
        created_at: r.created_at || r.inserted_at || new Date().toISOString(),
      }));
      setRequests(mapped);
    } catch (error: any) {
      toast.error('Failed to fetch requests: ' + (error?.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId: string) => {
    setActionLoading(requestId);
    try {
      const { error } = await supabase
        .from('painting_requests')
        .update({ 
          status: 'accepted',
          updated_at: new Date().toISOString()
        })
        .eq('id', requestId);

      if (error) throw error;

      toast.success('Request accepted successfully!');
      fetchRequests();
    } catch (error: any) {
      toast.error('Failed to accept request: ' + error.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleUpdateStage = async (requestId: string, stage: 'order_placed'|'drawing_started'|'order_delivered') => {
    try {
      const { error } = await supabase
        .from('painting_requests')
        .update({ tracking_stage: stage, updated_at: new Date().toISOString() })
        .eq('id', requestId);
      if (error) throw error;
      toast.success('Tracking stage updated');
      fetchRequests();
    } catch (e: any) {
      toast.error(e.message || 'Failed to update stage');
    }
  };

  const handleReject = async () => {
    if (!selectedRequest || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    setActionLoading(selectedRequest.id);
    try {
      const { error } = await supabase
        .from('painting_requests')
        .update({ 
          status: 'rejected',
          rejection_reason: rejectionReason,
          updated_at: new Date().toISOString()
        })
        .eq('id', selectedRequest.id);

      if (error) throw error;

      toast.success('Request rejected with reason');
      setShowRejectDialog(false);
      setRejectionReason('');
      setSelectedRequest(null);
      fetchRequests();
    } catch (error: any) {
      toast.error('Failed to reject request: ' + error.message);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getWorkTypeIcon = (workType: string) => {
    switch (workType) {
      case 'portrait':
        return '👤';
      case 'landscape':
        return '🏞️';
      case 'abstract':
        return '🎨';
      case 'still-life':
        return '🌺';
      case 'custom':
        return '✨';
      case 'digital':
        return '💻';
      default:
        return '🎨';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-4 sm:px-6 py-8">
      <div className="mx-auto w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-5xl xl:max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Manage painting requests</p>
        </div>
        
        <Button
          onClick={onLogout}
          variant="outline"
          className="flex items-center space-x-2 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {requests.filter(r => r.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-600">Pending</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {requests.filter(r => r.status === 'accepted').length}
            </div>
            <div className="text-sm text-gray-600">Accepted</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {requests.filter(r => r.status === 'in-progress').length}
            </div>
            <div className="text-sm text-gray-600">In Progress</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {requests.filter(r => r.status === 'completed').length}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </CardContent>
        </Card>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {requests.length === 0 ? (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <Palette className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No painting requests yet</p>
            </CardContent>
          </Card>
        ) : (
          requests.map((request) => (
            <Card key={request.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">
                      {getWorkTypeIcon(request.work_type)}
                    </div>
                    <div>
                      <CardTitle className="text-lg capitalize">
                        {request.work_type.replace('-', ' ')} Painting
                      </CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {request.user_email}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(request.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <Badge className={`${getStatusColor(request.status)} border`}>
                    {request.status.replace('-', ' ')}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    Description
                  </h4>
                  <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg">
                    {request.description}
                  </p>
                </div>

                {request.reference_image && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Reference Image</h4>
                    <img
                      src={request.reference_image}
                      alt="Reference"
                      className="w-full max-w-xs h-32 object-cover rounded-lg border"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <div className="text-lg font-bold text-purple-600">
                    ₹{request.price.toLocaleString()}
                  </div>
                  
                  {request.status === 'pending' && (
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleAccept(request.id)}
                        disabled={actionLoading === request.id}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Accept
                      </Button>
                      <Button
                        onClick={() => {
                          setSelectedRequest(request);
                          setShowRejectDialog(true);
                        }}
                        disabled={actionLoading === request.id}
                        variant="destructive"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}

                  {request.status === 'accepted' && (
                    <div className="flex items-center space-x-2">
                      <label className="text-sm text-gray-700">Tracking:</label>
                      <select
                        className="border rounded-md px-2 py-1"
                        value={(request as any).tracking_stage || 'order_placed'}
                        onChange={(e) => handleUpdateStage(request.id, e.target.value as any)}
                      >
                        <option value="order_placed">Order Placed</option>
                        <option value="drawing_started">Drawing Started</option>
                        <option value="order_delivered">Order Delivered</option>
                      </select>
                    </div>
                  )}

                  {request.status === 'rejected' && request.rejection_reason && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 max-w-xs">
                      <p className="text-sm text-red-800">
                        <strong>Rejection Reason:</strong> {request.rejection_reason}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reject Request</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Please provide a reason for rejecting this painting request. This will be shown to the customer.
            </p>
            
            <Textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="min-h-24 resize-none"
              maxLength={500}
            />
            
            <div className="text-right text-xs text-gray-500">
              {rejectionReason.length}/500 characters
            </div>
            
            <div className="flex space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowRejectDialog(false);
                  setRejectionReason('');
                  setSelectedRequest(null);
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleReject}
                disabled={!rejectionReason.trim() || actionLoading === selectedRequest?.id}
                variant="destructive"
                className="flex-1"
              >
                Reject Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
}
