import { React, useState } from 'react';
import { X } from 'lucide-react';
import { Dialog, DialogContent } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

const hobbiesData = {
  photography: {
    name: "Photography",
    categories: [
      {
        name: "Sunsets", 
        description: "Golden hour magic captured at its finest",
        photos: [
          {
            id: 1,
            src: "/sunset-1.jpg",
            title: "Sunset 1"
          },
          {
            id: 2,
            src: "/sunset-2.jpg",
            title: "Sunset 2"
          },
          {
            id: 3,
            src: "/sunset-3.jpg",
            title: "Sunset 3"
          }
        ]
      },
      {
        name: "Nature",
        description: "The beauty of the natural world",
        photos: [
          {
            id: 4,
            src: "/flower-1.jpg",
            title: "Flower 1"
          },
          {
            id: 5,
            src: "/flower-2.jpg",
            title: "Flower 2"
          },
          {
            id: 6,
            src: "/flower-3.jpg",
            title: "Flower 3"
          }
        ]
      },
      {
        name: "Hamster",
        description: "Adorable moments with my little hamster, Hammie",
        photos: [
          {
            id: 7,
            src: "/hammie-1.jpg",
            title: "Hamster 1"
          },
          {
            id: 8,
            src: "/hammie-2.jpg",
            title: "Hamster 2"
          },
          {
            id: 9,
            src: "/hammie-3.jpg",
            title: "Hamster 3"
          }
        ]
      }
    ]
  },
  artwork: {
    name: "Artwork",
    categories: [
      {
        name: "Digital Art",
        description: "Creative expressions using digital tools and techniques",
        photos: [
          {
            id: 10,
            src: "/digital-1.jpg",
            title: "Digital 1"
          }
        ]
      },
      {
        name: "Traditional",
        description: "Artwork using classic mediums and techniques",
        photos: [
          {
            id: 11,
            src: "/art-1.jpg",
            title: "Art 1"
          },
          {
            id: 12,
            src: "/art-2.jpg",
            title: "Art 2"
          },
          {
            id: 13,
            src: "/art-3.jpg",
            title: "Art 3"
          }
        ]
      }
    ]
  }
};

export function HobbiesSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; title: string } | null>(null);
  const [activeHobby, setActiveHobby] = useState<'photography' | 'artwork'>('photography');
  const [activeCategory, setActiveCategory] = useState('Sunsets');

  const currentHobby = hobbiesData[activeHobby];
  const activePhotos = currentHobby.categories.find(cat => cat.name === activeCategory)?.photos || [];

  const handleHobbyChange = (hobby: 'photography' | 'artwork') => {
    setActiveHobby(hobby);
    setActiveCategory(hobbiesData[hobby].categories[0].name);
  };

  const currentCategory = currentHobby.categories.find(cat => cat.name === activeCategory);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">My Hobbies</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Beyond coding, I express my creativity through photography and artwork. 
          </p>
        </div>

        {/* Hobby Type Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-4 p-1 bg-muted rounded-lg">
            {Object.entries(hobbiesData).map(([key, hobby]) => (
              <button
                key={key}
                onClick={() => handleHobbyChange(key as 'photography' | 'artwork')}
                className={`px-8 py-3 rounded-md transition-colors ${
                  activeHobby === key
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-background'
                }`}
              >
                {hobby.name}
              </button>
            ))}
          </div>
        </div>



        {/* Category Filter */}
        <div className="flex justify-center mb-6">
          <div className="flex gap-2 p-1 bg-muted/50 rounded-lg">
            {currentHobby.categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`px-4 py-2 text-sm rounded-md transition-colors ${
                  activeCategory === category.name
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-background'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Category Description */}
        {currentCategory && (
          <div className="text-center mb-8">
            <p className="text-muted-foreground text-sm italic">
              {currentCategory.description}
            </p>
          </div>
        )}

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePhotos.map((photo) => (
            <div
              key={photo.id}
              className="aspect-square overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setSelectedPhoto(photo)}
            >
              <ImageWithFallback
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Modal for full-size image */}
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
            {selectedPhoto && (
              <div className="relative">
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <ImageWithFallback
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}