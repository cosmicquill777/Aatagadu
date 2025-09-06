import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { Heart, Eye, Plus, Search, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { unsplash_tool } from '../utils/unsplash';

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

  const loadSampleArtworks = async () => {
    // Sample artworks with real images from Unsplash
    const sampleData = [
      { title: 'Sunset Portrait', category: 'portrait', description: 'Beautiful portrait painting with warm sunset colors' },
      { title: 'Mountain Landscape', category: 'landscape', description: 'Serene mountain landscape with flowing river' },
      { title: 'Abstract Dreams', category: 'abstract', description: 'Colorful abstract piece representing dreams and emotions' },
      { title: 'Digital Art Fusion', category: 'digital', description: 'Modern digital artwork with vibrant colors' },
      { title: 'Traditional Watercolor', category: 'traditional', description: 'Classic watercolor painting of flowers' },
      { title: 'Urban Cityscape', category: 'landscape', description: 'Dynamic cityscape with modern architecture' }
    ];

    const artworksWithImages = await Promise.all(
      sampleData.map(async (item, index) => {
        try {
          const imageUrl = await unsplash_tool({ query: `${item.category} painting art` });
          return {
            id: `artwork-${index + 1}`,
            title: item.title,
            description: item.description,
            imageUrl: imageUrl,
            artist: `Artist ${index + 1}`,
            category: item.category,
            likes: Math.floor(Math.random() * 100) + 10,
            views: Math.floor(Math.random() * 500) + 50,
            price: Math.floor(Math.random() * 5000) + 1000,
            createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
          };
        } catch (error) {
          return {
            id: `artwork-${index + 1}`,
            title: item.title,
            description: item.description,
            imageUrl: 'https://via.placeholder.com/300x300/8B5CF6/FFFFFF?text=Artwork',
            artist: `Artist ${index + 1}`,
            category: item.category,
            likes: Math.floor(Math.random() * 100) + 10,
            views: Math.floor(Math.random() * 500) + 50,
            price: Math.floor(Math.random() * 5000) + 1000,
            createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
          };
        }
      })
    );

    setArtworks(artworksWithImages);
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

  const handleAddArtwork = async () => {
    if (!newArtwork.title || !newArtwork.description) return;

    try {
      const imageUrl = await unsplash_tool({ query: `${newArtwork.category} painting art` });
      
      const artwork: Artwork = {
        id: `artwork-${Date.now()}`,
        title: newArtwork.title,
        description: newArtwork.description,
        imageUrl: imageUrl,
        artist: 'You',
        category: newArtwork.category,
        likes: 0,
        views: 0,
        price: newArtwork.price,
        createdAt: new Date().toISOString()
      };

      setArtworks(prev => [artwork, ...prev]);
      setNewArtwork({ title: '', description: '', category: 'portrait', price: 0 });
      setIsAddingArtwork(false);
    } catch (error) {
      console.error('Error adding artwork:', error);
    }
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
    <div className="px-6 py-6">
      <div className="max-w-md mx-auto">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredArtworks.map((artwork) => (
            <Card key={artwork.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  className="w-full h-48 object-cover"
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