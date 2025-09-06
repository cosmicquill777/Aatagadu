import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { User, Edit3, Phone, Mail, MapPin, Calendar, Palette, Star, LogOut, Settings, Help } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

interface ProfilePageProps {
  userName?: string;
  onLogout: () => void;
}

export default function ProfilePage({ userName = 'User', onLogout }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: userName,
    email: 'user@example.com',
    phone: '+91 9876543210',
    location: 'Mumbai, India',
    joinDate: '2024-01-01',
    bio: 'Art enthusiast who loves collecting unique paintings and supporting local artists.'
  });

  const [editProfile, setEditProfile] = useState(profile);

  const stats = [
    { label: 'Orders Placed', value: '12', icon: Palette },
    { label: 'Reviews Given', value: '8', icon: Star },
    { label: 'Artists Worked With', value: '5', icon: User },
  ];

  const recentOrders = [
    { id: '1', title: 'Abstract Sunset', artist: 'Artist Priya', status: 'Completed', date: '2024-01-20' },
    { id: '2', title: 'Family Portrait', artist: 'Artist Raj', status: 'In Progress', date: '2024-01-15' },
    { id: '3', title: 'Landscape Painting', artist: 'Artist Meera', status: 'Pending Review', date: '2024-01-10' },
  ];

  const handleSaveProfile = () => {
    setProfile(editProfile);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditProfile(profile);
    setIsEditing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-700';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700';
      case 'Pending Review':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="px-6 py-6">
      <div className="max-w-md mx-auto">
        {/* Profile Header */}
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 shadow-xl mb-6 text-white">
          <CardContent className="p-6 text-center">
            <Avatar className="w-20 h-20 mx-auto mb-4 bg-white/20 backdrop-blur-sm">
              <AvatarFallback className="bg-white/20 text-white text-xl">
                {profile.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            {isEditing ? (
              <div className="space-y-3">
                <Input
                  value={editProfile.name}
                  onChange={(e) => setEditProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-white/20 border-white/30 text-white placeholder-white/70 text-center"
                />
                <div className="flex space-x-2">
                  <Button
                    onClick={handleSaveProfile}
                    size="sm"
                    className="bg-white text-purple-600 hover:bg-gray-100"
                  >
                    Save
                  </Button>
                  <Button
                    onClick={handleCancelEdit}
                    size="sm"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <h1 className="text-xl font-bold mb-1">{profile.name}</h1>
                <p className="text-white/90 mb-4">{profile.bio}</p>
                <Button
                  onClick={() => setIsEditing(true)}
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 border-white/30"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-lg font-bold text-gray-800">{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Profile Information */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Personal Information</h2>
            
            {isEditing ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <Input
                    value={editProfile.email}
                    onChange={(e) => setEditProfile(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Email"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <Input
                    value={editProfile.phone}
                    onChange={(e) => setEditProfile(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="Phone"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <Input
                    value={editProfile.location}
                    onChange={(e) => setEditProfile(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Location"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{profile.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{profile.location}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">Joined {new Date(profile.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Orders</h2>
            
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{order.title}</h3>
                    <p className="text-sm text-gray-600">by {order.artist}</p>
                    <p className="text-xs text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                    {order.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Settings & Actions */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Settings</h2>
            
            <div className="space-y-3">
              <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-purple-50">
                <Settings className="w-5 h-5 mr-3" />
                Account Settings
              </Button>
              
              <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-purple-50">
                <Help className="w-5 h-5 mr-3" />
                Help & Support
              </Button>
              
              <Separator />
              
              <Button
                onClick={onLogout}
                variant="ghost"
                className="w-full justify-start text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-5 h-5 mr-3" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center text-sm text-gray-500">
          <p>InterArts App v1.0</p>
          <p>Made with ❤️ for art lovers</p>
        </div>
      </div>
    </div>
  );
}