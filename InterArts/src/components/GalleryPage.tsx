import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { Heart, Eye, Plus, Search, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  artist: string;
  category: string;
  likes: number;
  views: number;
  price: number;
  createdAt: string;
}

export default function GalleryPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [filteredArtworks, setFilteredArtworks] = useState<Artwork[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAddingArtwork, setIsAddingArtwork] = useState(false);
  const [newArtwork, setNewArtwork] = useState({
    title: '',
    description: '',
    category: 'portrait',
    price: 0
  });

  const categories = ['all', 'portrait', 'landscape', 'abstract', 'digital', 'traditional'];

  useEffect(() => {
    loadSampleArtworks();
  }, []);

  useEffect(() => {
    filterArtworks();
  }, [searchTerm, selectedCategory, artworks]);

  const loadSampleArtworks = () => {
    // Sample artworks with placeholder images
    const sampleArtworks: Artwork[] = [
      {
        id: 'artwork-1',
        title: 'Sunset Portrait',
        description: 'Beautiful portrait painting with warm sunset colors',
        imageUrl: 'https://images.unsplash.com/photo-1701958213864-2307a737e853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBhaW50aW5nJTIwYXJ0fGVufDF8fHx8MTc1NzA1MDMyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        artist: 'Artist Priya',
        category: 'portrait',
        likes: 45,
        views: 234,
        price: 3500,
        createdAt: '2024-01-20'
      },
      {
        id: 'artwork-2',
        title: 'Mountain Landscape',
        description: 'Serene mountain landscape with flowing river',
        imageUrl: 'https://images.unsplash.com/photo-1700404837925-ad013953a624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGUlMjBwYWludGluZyUyMGFydHxlbnwxfHx8fDE3NTcwODQ1MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        artist: 'Artist Raj',
        category: 'landscape',
        likes: 67,
        views: 456,
        price: 4200,
        createdAt: '2024-01-18'
      },
      {
        id: 'artwork-3',
        title: 'Abstract Dreams',
        description: 'Colorful abstract piece representing dreams and emotions',
        imageUrl: 'https://images.unsplash.com/photo-1681235014294-588fea095706?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nJTIwYXJ0fGVufDF8fHx8MTc1NzEwMzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        artist: 'Artist Meera',
        category: 'abstract',
        likes: 89,
        views: 567,
        price: 2800,
        createdAt: '2024-01-15'
      },
      {
        id: 'artwork-4',
        title: 'Digital Art Fusion',
        description: 'Modern digital artwork with vibrant colors',
        imageUrl: 'https://via.placeholder.com/300x300/8B5CF6/FFFFFF?text=Digital+Art',
        artist: 'Artist Kavya',
        category: 'digital',
        likes: 34,
        views: 189,
        price: 1800,
        createdAt: '2024-01-12'
      },
      {
        id: 'artwork-5',
        title: 'Traditional Watercolor',
        description: 'Classic watercolor painting of flowers',
        imageUrl: 'https://via.placeholder.com/300x300/EC4899/FFFFFF?text=Watercolor',
        artist: 'Artist Arjun',
        category: 'traditional',
        likes: 56,
        views: 345,
        price: 2200,
        createdAt: '2024-01-10'
      },
      {
        id: 'artwork-6',
        title: 'Urban Cityscape',
        description: 'Dynamic cityscape with modern architecture',
        imageUrl: 'https://via.placeholder.com/300x300/F97316/FFFFFF?text=Cityscape',
        artist: 'Artist Neha',
        category: 'landscape',
        likes: 78,
        views: 423,
        price: 3800,
        createdAt: '2024-01-08'
      }
    ];

    setArtworks(sampleArtworks);
  };

  const filterArtworks = () => {
    let filtered = artworks;

    if (searchTerm) {
      filtered = filtered.filter(artwork =>
        artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artwork.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artwork.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(artwork => artwork.category === selectedCategory);
    }

    setFilteredArtworks(filtered);
  };

  const handleAddArtwork = () => {
    if (!newArtwork.title || !newArtwork.description) return;

    const artwork: Artwork = {
      id: `artwork-${Date.now()}`,
      title: newArtwork.title,
      description: newArtwork.description,
      imageUrl: `https://via.placeholder.com/300x300/8B5CF6/FFFFFF?text=${encodeURIComponent(newArtwork.title)}`,
      artist: 'You',
      category: newArtwork.category,
      likes: 0,
      views: 0,
      price: newArtwork.price,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setArtworks(prev => [artwork, ...prev]);
    setNewArtwork({ title: '', description: '', category: 'portrait', price: 0 });
    setIsAddingArtwork(false);
  };

  const handleLike = (artworkId: string) => {
    setArtworks(prev =>
      prev.map(artwork =>
        artwork.id === artworkId
          ? { ...artwork, likes: artwork.likes + 1 }
          : artwork
      )
    );
  };

  return (
    <div className="px-4 sm:px-6 py-6">
      <div className="mx-auto w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-5xl xl:max-w-6xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Art Gallery</h1>
          <p className="text-gray-600">Discover amazing artworks from talented painters</p>
        </div>

        {/* Search and Filter */}
        <div className="space-y-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search artworks, artists..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80 backdrop-blur-sm border-purple-200"
            />
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-gray-600 flex-shrink-0" />
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                className={`capitalize flex-shrink-0 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'border-purple-200 text-gray-600 hover:bg-purple-50'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Add Artwork Button */}
        <Dialog open={isAddingArtwork} onOpenChange={setIsAddingArtwork}>
          <DialogTrigger asChild>
            <Button className="w-full mb-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Add Your Artwork
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white/95 backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle>Add New Artwork</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Artwork title"
                value={newArtwork.title}
                onChange={(e) => setNewArtwork(prev => ({ ...prev, title: e.target.value }))}
              />
              <Textarea
                placeholder="Describe your artwork..."
                value={newArtwork.description}
                onChange={(e) => setNewArtwork(prev => ({ ...prev, description: e.target.value }))}
              />
              <select
                value={newArtwork.category}
                onChange={(e) => setNewArtwork(prev => ({ ...prev, category: e.target.value }))}
                className="w-full p-2 border rounded-md"
              >
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              <Input
                type="number"
                placeholder="Price (₹)"
                value={newArtwork.price}
                onChange={(e) => setNewArtwork(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
              />
              <Button onClick={handleAddArtwork} className="w-full">
                Add Artwork
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Artworks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredArtworks.map((artwork) => (
            <Card key={artwork.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  className="w-full h-48 md:h-56 object-cover"
                />
                <Badge className="absolute top-2 right-2 bg-white/90 text-purple-600">
                  {artwork.category}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-gray-800 mb-1">{artwork.title}</h3>
                <p className="text-sm text-gray-600 mb-2">by {artwork.artist}</p>
                <p className="text-sm text-gray-700 mb-3 line-clamp-2">{artwork.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-purple-600">₹{artwork.price.toLocaleString()}</span>
                  <div className="flex items-center space-x-3 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{artwork.views}</span>
                    </div>
                    <button
                      onClick={() => handleLike(artwork.id)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span>{artwork.likes}</span>
                    </button>
                  </div>
                </div>

                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">No artworks found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
