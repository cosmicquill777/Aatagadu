import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Upload, X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ArtworkDescriptionProps {
  description: string;
  referenceImage?: string;
  onUpdate: (updates: { description?: string; referenceImage?: string }) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ArtworkDescription({ 
  description, 
  referenceImage, 
  onUpdate, 
  onNext, 
  onBack 
}: ArtworkDescriptionProps) {
  const [localDescription, setLocalDescription] = useState(description);
  const [localReferenceImage, setLocalReferenceImage] = useState(referenceImage);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        setLocalReferenceImage(imageUrl);
        onUpdate({ referenceImage: imageUrl });
      };
      reader.readAsDataURL(file);
      toast.success('Image uploaded successfully!');
    }
  };

  const removeImage = () => {
    setLocalReferenceImage(undefined);
    onUpdate({ referenceImage: undefined });
  };

  const handleNext = () => {
    if (!localDescription.trim()) {
      toast.error('Please describe your painting idea');
      return;
    }
    onUpdate({ description: localDescription });
    onNext();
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
        <h1 className="text-xl font-bold text-gray-800 ml-4">Describe Your Artwork</h1>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl space-y-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-xl text-gray-800">
              Tell us about your painting
            </CardTitle>
            <p className="text-center text-gray-600 text-sm">
              Describe your vision in detail to help artists understand your requirements
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Description Input */}
            <div className="space-y-3">
              <Label htmlFor="description" className="text-gray-700">
                Detailed Description *
              </Label>
              <Textarea
                id="description"
                value={localDescription}
                onChange={(e) => setLocalDescription(e.target.value)}
                placeholder="Describe your painting idea in detail... 

For example:
- What should be the main subject?
- What style do you prefer?
- What colors would you like?
- What size should it be?
- Any specific details or elements?"
                className="min-h-32 rounded-xl border-gray-200 focus:border-purple-400 focus:ring-purple-400 resize-none"
                maxLength={1000}
              />
              <div className="text-right text-xs text-gray-500">
                {localDescription.length}/1000 characters
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-3">
              <Label className="text-gray-700">
                Reference Image (Optional)
              </Label>
              <p className="text-xs text-gray-600 mb-3">
                Upload a reference image to help artists better understand your vision
              </p>
              
              {localReferenceImage ? (
                <div className="relative">
                  <img
                    src={localReferenceImage}
                    alt="Reference"
                    className="w-full h-48 md:h-56 object-cover rounded-xl border-2 border-gray-200"
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1 h-auto w-auto rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <label className="block">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 cursor-pointer transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">
                      Click to upload reference image
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PNG, JPG up to 5MB
                    </p>
                  </div>
                </label>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Next Button */}
        <Button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
