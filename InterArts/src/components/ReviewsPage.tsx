import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { Star, Plus, User, Calendar, ThumbsUp, MessageSquare } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Review {
  id: string;
  customerName: string;
  artistName: string;
  rating: number;
  comment: string;
  projectType: string;
  date: string;
  likes: number;
  verified: boolean;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isAddingReview, setIsAddingReview] = useState(false);
  const [newReview, setNewReview] = useState({
    artistName: '',
    rating: 5,
    comment: '',
    projectType: 'portrait'
  });
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'popular'>('recent');

  const projectTypes = ['portrait', 'landscape', 'abstract', 'digital', 'traditional'];

  useEffect(() => {
    fetchReviews();
  }, []);

  const loadSampleReviews = () => {
    const sampleReviews: Review[] = [
      {
        id: '1',
        customerName: 'Sarah Johnson',
        artistName: 'Artist Priya',
        rating: 5,
        comment: 'Absolutely stunning portrait! The artist captured every detail perfectly. The colors are vibrant and the technique is flawless. Highly recommend!',
        projectType: 'portrait',
        date: '2024-01-15',
        likes: 24,
        verified: true
      },
      {
        id: '2',
        customerName: 'Michael Chen',
        artistName: 'Artist Raj',
        rating: 4,
        comment: 'Beautiful landscape painting of our family vacation spot. The artist really understood our vision and delivered beyond expectations.',
        projectType: 'landscape',
        date: '2024-01-12',
        likes: 18,
        verified: true
      },
      {
        id: '3',
        customerName: 'Emma Davis',
        artistName: 'Artist Meera',
        rating: 5,
        comment: 'The abstract piece for our living room is perfect! Creative, colorful, and exactly what we wanted. Professional service throughout.',
        projectType: 'abstract',
        date: '2024-01-10',
        likes: 31,
        verified: false
      },
      {
        id: '4',
        customerName: 'David Wilson',
        artistName: 'Artist Kavya',
        rating: 5,
        comment: 'Exceptional digital artwork! Modern style with traditional elements. The artist was very communicative and delivered on time.',
        projectType: 'digital',
        date: '2024-01-08',
        likes: 15,
        verified: true
      },
      {
        id: '5',
        customerName: 'Lisa Brown',
        artistName: 'Artist Arjun',
        rating: 4,
        comment: 'Traditional watercolor painting turned out beautifully. Great attention to detail and wonderful customer service.',
        projectType: 'traditional',
        date: '2024-01-05',
        likes: 22,
        verified: true
      },
      {
        id: '6',
        customerName: 'James Miller',
        artistName: 'Artist Priya',
        rating: 5,
        comment: 'Second time ordering from this artist. Consistent quality and professional approach. The portrait of our dog is amazing!',
        projectType: 'portrait',
        date: '2024-01-03',
        likes: 28,
        verified: true
      }
    ];

    setReviews(sampleReviews);
  };

  const getSortedReviews = () => {
    const sorted = [...reviews];
    switch (sortBy) {
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'popular':
        return sorted.sort((a, b) => b.likes - a.likes);
      case 'recent':
      default:
        return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
  };

  const handleAddReview = async () => {
    if (!newReview.artistName || !newReview.comment) return;

    try {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData.user?.id || null;
      const row = {
        user_id: userId,
        customer_name: 'You',
        artist_name: newReview.artistName,
        rating: newReview.rating,
        comment: newReview.comment,
        project_type: newReview.projectType,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        verified: false,
      };
      const { error } = await supabase.from('reviews').insert([row]);
      if (error) throw error;
      toast.success('Review submitted');
      setNewReview({ artistName: '', rating: 5, comment: '', projectType: 'portrait' });
      setIsAddingReview(false);
      fetchReviews();
    } catch (e: any) {
      toast.error(e.message || 'Failed to submit review');
    }
  };

  const handleLike = async (reviewId: string) => {
    const current = reviews.find(r => r.id === reviewId);
    if (!current) return;
    const nextLikes = current.likes + 1;
    try {
      const { error } = await supabase.from('reviews').update({ likes: nextLikes }).eq('id', reviewId);
      if (error) throw error;
      setReviews(prev => prev.map(r => (r.id === reviewId ? { ...r, likes: nextLikes } : r)));
    } catch (e: any) {
      toast.error(e.message || 'Failed to like');
    }
  };

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => interactive && onRate && onRate(star)}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : ''} transition-transform`}
            disabled={!interactive}
          >
            <Star
              className={`w-4 h-4 ${
                star <= rating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  const distribution = getRatingDistribution();

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('date', { ascending: false });
      if (error) throw error;
      const mapped: Review[] = (data || []).map((r: any) => ({
        id: r.id?.toString(),
        customerName: r.customer_name || r.customerName || 'User',
        artistName: r.artist_name || r.artistName || '',
        rating: r.rating || 0,
        comment: r.comment || '',
        projectType: r.project_type || r.projectType || 'portrait',
        date: r.date || new Date().toISOString().split('T')[0],
        likes: r.likes || 0,
        verified: !!(r.verified ?? true),
      }));
      setReviews(mapped);
    } catch (e: any) {
      // Fallback to samples if table not present yet
      loadSampleReviews();
    }
  };

  return (
    <div className="px-4 sm:px-6 py-6">
      <div className="mx-auto w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-5xl xl:max-w-6xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Reviews & Ratings</h1>
          <p className="text-gray-600">See what our customers say about our artists</p>
        </div>

        {/* Rating Summary */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-gray-800 mb-1">{getAverageRating()}</div>
              <div className="flex items-center justify-center mb-1">
                {renderStars(Math.round(parseFloat(getAverageRating())))}
              </div>
              <p className="text-sm text-gray-600">Based on {reviews.length} reviews</p>
            </div>

            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center space-x-3">
                  <span className="text-sm font-medium w-4">{rating}</span>
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full"
                      style={{
                        width: `${reviews.length > 0 ? (distribution[rating as keyof typeof distribution] / reviews.length) * 100 : 0}%`
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-6">{distribution[rating as keyof typeof distribution]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sort Options */}
        <div className="flex items-center space-x-2 mb-4 overflow-x-auto pb-2">
          <span className="text-sm text-gray-600 flex-shrink-0">Sort by:</span>
          {[
            { key: 'recent', label: 'Recent' },
            { key: 'rating', label: 'Rating' },
            { key: 'popular', label: 'Popular' }
          ].map((option) => (
            <Button
              key={option.key}
              onClick={() => setSortBy(option.key as typeof sortBy)}
              variant={sortBy === option.key ? "default" : "outline"}
              size="sm"
              className={`flex-shrink-0 ${
                sortBy === option.key
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'border-purple-200 text-gray-600 hover:bg-purple-50'
              }`}
            >
              {option.label}
            </Button>
          ))}
        </div>

        {/* Add Review Button */}
        <Dialog open={isAddingReview} onOpenChange={setIsAddingReview}>
          <DialogTrigger asChild>
            <Button className="w-full mb-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Write a Review
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white/95 backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle>Write a Review</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Artist name"
                value={newReview.artistName}
                onChange={(e) => setNewReview(prev => ({ ...prev, artistName: e.target.value }))}
              />
              
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                {renderStars(newReview.rating, true, (rating) => 
                  setNewReview(prev => ({ ...prev, rating }))
                )}
              </div>

              <select
                value={newReview.projectType}
                onChange={(e) => setNewReview(prev => ({ ...prev, projectType: e.target.value }))}
                className="w-full p-2 border rounded-md"
              >
                {projectTypes.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>

              <Textarea
                placeholder="Share your experience..."
                value={newReview.comment}
                onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
              />

              <Button onClick={handleAddReview} className="w-full">
                Submit Review
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Reviews List */}
        <div className="space-y-4">
          {getSortedReviews().map((review) => (
            <Card key={review.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      {review.customerName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-bold text-gray-800">{review.customerName}</h3>
                          {review.verified && (
                            <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">for {review.artistName}</p>
                      </div>
                      <div className="text-right">
                        {renderStars(review.rating)}
                        <div className="flex items-center space-x-1 text-xs text-gray-500 mt-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(review.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <Badge variant="outline" className="mb-3 text-xs">
                      {review.projectType}
                    </Badge>

                    <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleLike(review.id)}
                        className="flex items-center space-x-2 text-sm text-gray-500 hover:text-purple-600 transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{review.likes} helpful</span>
                      </button>
                      
                      <Button variant="ghost" size="sm" className="text-purple-600 hover:bg-purple-50">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reviews.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Star className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">No reviews yet</h3>
            <p className="text-gray-600">Be the first to write a review!</p>
          </div>
        )}
      </div>
    </div>
  );
}
