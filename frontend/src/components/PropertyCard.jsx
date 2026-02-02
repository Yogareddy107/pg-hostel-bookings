import { useState } from 'react';
import Icon from './Icon';

const PropertyCard = ({ property }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[currentImageIndex]}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Property+Image';
          }}
        />

        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white active:scale-95"
            >
              <Icon name="ChevronLeft" className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white active:scale-95"
            >
              <Icon name="ChevronRight" className="w-5 h-5 text-gray-700" />
            </button>
          </>
        )}

        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300 active:scale-95"
        >
          <Icon
            name="Heart"
            className={`w-5 h-5 transition-colors duration-300 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-600'}`}
          />
        </button>

        {property.verified && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#FF6A13] text-white text-xs font-semibold rounded-full flex items-center gap-1">
            <Icon name="BadgeCheck" className="w-3.5 h-3.5" />
            Verified
          </div>
        )}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
          {property.images.map((_, idx) => (
            <div
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 line-clamp-1">{property.name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <Icon name="Star" className="w-4 h-4 text-[#FF6A13] fill-[#FF6A13]" />
            <span className="text-sm font-medium text-gray-900">{property.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <Icon name="MapPin" className="w-4 h-4" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {property.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
              {amenity}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
              +{property.amenities.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-lg font-bold text-gray-900">₹{property.price.toLocaleString()}</span>
            <span className="text-gray-500 text-sm">/month</span>
          </div>
          <span className={`px-2 py-1 text-xs font-medium rounded-lg ${property.type === 'PG' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
            {property.type}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;