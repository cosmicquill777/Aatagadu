import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Check } from 'lucide-react';

interface WorkType {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  icon: string;
}

const workTypes: WorkType[] = [
  {
    id: 'portrait',
    name: 'Portrait',
    description: 'Personal portraits, family photos, pet portraits',
    basePrice: 2500,
    icon: '👤'
  },
  {
    id: 'landscape',
    name: 'Landscape',
    description: 'Nature scenes, cityscapes, scenic views',
    basePrice: 3000,
    icon: '🏞️'
  },
  {
    id: 'abstract',
    name: 'Abstract',
    description: 'Modern abstract art, contemporary designs',
    basePrice: 2000,
    icon: '🎨'
  },
  {
    id: 'still-life',
    name: 'Still Life',
    description: 'Objects, flowers, food compositions',
    basePrice: 2200,
    icon: '🌺'
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'Unique custom artwork based on your vision',
    basePrice: 3500,
    icon: '✨'
  },
  {
    id: 'digital',
    name: 'Digital Art',
    description: 'Digital illustrations, concept art',
    basePrice: 1800,
    icon: '💻'
  }
];

interface WorkTypeSelectionProps {
  selectedType: string;
  onSelect: (workType: string, price: number) => void;
  onBack: () => void;
}

export default function WorkTypeSelection({ selectedType, onSelect, onBack }: WorkTypeSelectionProps) {
  const [localSelectedType, setLocalSelectedType] = useState(selectedType);

  const handleSelect = (workType: WorkType) => {
    setLocalSelectedType(workType.id);
    onSelect(workType.id, workType.basePrice);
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
        <h1 className="text-xl font-bold text-gray-800 ml-4">Select Work Type</h1>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl space-y-4">
        <div className="text-center mb-6">
          <h2 className="text-lg text-gray-800 mb-2">Choose Your Painting Style</h2>
          <p className="text-sm text-gray-600">
            Select the type of artwork you'd like our artists to create
          </p>
        </div>

        {/* Work Type Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {workTypes.map((workType) => {
            const isSelected = localSelectedType === workType.id;
            
            return (
              <Card
                key={workType.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  isSelected
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-xl scale-105'
                    : 'bg-white/80 backdrop-blur-sm border-0 shadow-md hover:shadow-lg'
                }`}
                onClick={() => handleSelect(workType)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`text-2xl p-2 rounded-full ${
                        isSelected ? 'bg-white/20' : 'bg-gray-100'
                      }`}>
                        {workType.icon}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          isSelected ? 'text-white' : 'text-gray-800'
                        }`}>
                          {workType.name}
                        </h3>
                        <p className={`text-sm ${
                          isSelected ? 'text-white/80' : 'text-gray-600'
                        }`}>
                          {workType.description}
                        </p>
                        <p className={`text-sm font-semibold mt-1 ${
                          isSelected ? 'text-white' : 'text-purple-600'
                        }`}>
                          Starting from ₹{workType.basePrice.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    
                    {isSelected && (
                      <div className="bg-white/20 rounded-full p-1">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Final price may vary based on size, complexity, and additional requirements. You'll get a detailed quote before payment.
          </p>
        </div>
      </div>
    </div>
  );
}
