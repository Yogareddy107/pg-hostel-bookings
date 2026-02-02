import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import PropertyCard from '../components/PropertyCard';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);

  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    stayType: searchParams.get('type') || '',
    gender: '',
    amenities: [],
    rating: 0
  });

  const mockProperties = [
    {
      id: 1,
      name: 'Sunshine Premium PG',
      location: 'Koramangala, Bangalore',
      price: 8500,
      rating: 4.7,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Laundry', 'Power Backup'],
      gender: 'Male',
      images: [
        'https://image.pollinations.ai/prompt/modern%20pg%20room%20single%20bed%20clean%20interior%20bangalore?width=800&height=600&nologo=true',
        'https://image.pollinations.ai/prompt/pg%20common%20area%20sofa%20tv?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 2,
      name: 'Urban Nest Hostel',
      location: 'HSR Layout, Bangalore',
      price: 6000,
      rating: 4.3,
      type: 'Hostel',
      verified: true,
      amenities: ['WiFi', 'Shared Kitchen', 'Locker', 'CCTV'],
      gender: 'Unisex',
      images: [
        'https://image.pollinations.ai/prompt/hostel%20dormitory%20bunk%20beds%20modern?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 3,
      name: 'Green Valley PG',
      location: 'Whitefield, Bangalore',
      price: 9500,
      rating: 4.5,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Gym', 'Food', 'Parking'],
      gender: 'Female',
      images: [
        'https://image.pollinations.ai/prompt/ladies%20pg%20room%20cozy%20pink%20interior?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 4,
      name: 'Metro Stay for Men',
      location: 'Indiranagar, Bangalore',
      price: 10500,
      rating: 4.8,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Security', 'Housekeeping'],
      gender: 'Male',
      images: [
        'https://image.pollinations.ai/prompt/premium%20pg%20room%20modern%20furniture?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 5,
      name: 'Backpackers Hub',
      location: 'BTM Layout, Bangalore',
      price: 5500,
      rating: 4.1,
      type: 'Hostel',
      verified: false,
      amenities: ['WiFi', 'Common Area', 'Lockers'],
      gender: 'Unisex',
      images: [
        'https://image.pollinations.ai/prompt/budget%20hostel%20shared%20room?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 6,
      name: 'Elite Co-Living Space',
      location: 'Electronic City, Bangalore',
      price: 12000,
      rating: 4.6,
      type: 'Co-Living',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Gym', 'Swimming Pool', 'Workspace'],
      gender: 'Unisex',
      images: [
        'https://image.pollinations.ai/prompt/luxury%20coliving%20space%20modern%20amenities?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 7,
      name: 'Comfort Zone PG',
      location: 'Marathahalli, Bangalore',
      price: 7500,
      rating: 4.2,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'Food', 'Laundry', 'Power Backup'],
      gender: 'Male',
      images: [
        'https://image.pollinations.ai/prompt/comfortable%20pg%20room%20two%20beds?width=800&height=600&nologo=true'
      ]
    },
    {
      id: 8,
      name: 'Serenity Ladies PG',
      location: 'JP Nagar, Bangalore',
      price: 8000,
      rating: 4.4,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Security', 'CCTV'],
      gender: 'Female',
      images: [
        'https://image.pollinations.ai/prompt/safe%20ladies%20pg%20clean%20room?width=800&height=600&nologo=true'
      ]
    }
  ];

  const amenitiesList = [
    { id: 'wifi', name: 'WiFi', icon: 'Wifi' },
    { id: 'ac', name: 'AC', icon: 'Snowflake' },
    { id: 'food', name: 'Food', icon: 'UtensilsCrossed' },
    { id: 'laundry', name: 'Laundry', icon: 'Shirt' },
    { id: 'gym', name: 'Gym', icon: 'Dumbbell' },
    { id: 'parking', name: 'Parking', icon: 'Car' },
    { id: 'security', name: 'Security', icon: 'Shield' },
    { id: 'cctv', name: 'CCTV', icon: 'Camera' }
  ];

  const stayTypes = ['PG', 'Hostel', 'Co-Living'];
  const genderOptions = ['Male', 'Female', 'Unisex'];
  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/properties/search [POST]
    setLoading(true);
    setTimeout(() => {
      setProperties(mockProperties);
      setLoading(false);
    }, 800);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, sortBy, properties]);

  const applyFilters = () => {
    let result = [...properties];

    if (filters.location) {
      result = result.filter(p =>
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.minPrice) {
      result = result.filter(p => p.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      result = result.filter(p => p.price <= parseInt(filters.maxPrice));
    }

    if (filters.stayType) {
      result = result.filter(p => p.type === filters.stayType);
    }

    if (filters.gender) {
      result = result.filter(p => p.gender === filters.gender || p.gender === 'Unisex');
    }

    if (filters.amenities.length > 0) {
      result = result.filter(p =>
        filters.amenities.every(a =>
          p.amenities.some(pa => pa.toLowerCase().includes(a.toLowerCase()))
        )
      );
    }

    if (filters.rating > 0) {
      result = result.filter(p => p.rating >= filters.rating);
    }

    switch (sortBy) {
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFilteredProperties(result);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleAmenity = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      minPrice: '',
      maxPrice: '',
      stayType: '',
      gender: '',
      amenities: [],
      rating: 0
    });
  };

  const activeFiltersCount = [
    filters.location,
    filters.minPrice,
    filters.maxPrice,
    filters.stayType,
    filters.gender,
    filters.amenities.length > 0,
    filters.rating > 0
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Header */}
          <div className="py-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {filters.location ? `Properties in ${filters.location}` : 'All Properties'}
            </h1>
            <p className="text-gray-600 mt-1">
              {loading ? 'Searching...' : `${filteredProperties.length} properties found`}
            </p>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl w-full justify-center font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-300"
            >
              <Icon name="SlidersHorizontal" className="w-5 h-5" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="px-2 py-0.5 bg-[#FF6A13] text-white text-xs rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex gap-6">
            {/* Filter Sidebar - Desktop */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="bg-white rounded-3xl shadow-sm p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-[#FF6A13] hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Location */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <div className="relative">
                    <Icon name="MapPin" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={filters.location}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      placeholder="Enter area or city"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      placeholder="Min"
                      className="w-1/2 px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                    />
                    <input
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      placeholder="Max"
                      className="w-1/2 px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Stay Type */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stay Type</label>
                  <div className="flex flex-wrap gap-2">
                    {stayTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleFilterChange('stayType', filters.stayType === type ? '' : type)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                          filters.stayType === type
                            ? 'bg-[#FF6A13] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gender */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <div className="flex flex-wrap gap-2">
                    {genderOptions.map((gender) => (
                      <button
                        key={gender}
                        onClick={() => handleFilterChange('gender', filters.gender === gender ? '' : gender)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                          filters.gender === gender
                            ? 'bg-[#FF6A13] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {gender}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
                  <div className="grid grid-cols-2 gap-2">
                    {amenitiesList.map((amenity) => (
                      <button
                        key={amenity.id}
                        onClick={() => toggleAmenity(amenity.name)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-300 ${
                          filters.amenities.includes(amenity.name)
                            ? 'bg-[#FFF7F3] text-[#FF6A13] border border-[#FF6A13]'
                            : 'bg-gray-50 text-gray-700 border border-transparent hover:bg-gray-100'
                        }`}
                      >
                        <Icon name={amenity.icon} className="w-4 h-4" />
                        {amenity.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleFilterChange('rating', filters.rating === star ? 0 : star)}
                        className="p-1 transition-all duration-300"
                      >
                        <Icon
                          name="Star"
                          className={`w-6 h-6 ${
                            star <= filters.rating
                              ? 'text-[#FF6A13] fill-[#FF6A13]'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1">
              {/* Sort and View Options */}
              <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] text-sm"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-xl transition-all duration-300 ${
                      viewMode === 'grid'
                        ? 'bg-[#FF6A13] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon name="LayoutGrid" className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-xl transition-all duration-300 ${
                      viewMode === 'list'
                        ? 'bg-[#FF6A13] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon name="List" className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-xl transition-all duration-300 ${
                      viewMode === 'map'
                        ? 'bg-[#FF6A13] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon name="Map" className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Loading State */}
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-12 h-12 border-4 border-[#FF6A13] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : filteredProperties.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-sm p-12 text-center">
                  <Icon name="SearchX" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters or search criteria</p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-[#FF6A13] text-white font-medium rounded-xl hover:bg-[#E55A03] transition-all duration-300"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : viewMode === 'map' ? (
                <div className="bg-white rounded-3xl shadow-sm overflow-hidden h-[600px]">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <div className="text-center">
                      <Icon name="Map" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Map view coming soon</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {filteredProperties.length} properties in this area
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`grid gap-6 ${
                    viewMode === 'grid'
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                      : 'grid-cols-1'
                  }`}
                >
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              )}

              {/* Load More */}
              {!loading && filteredProperties.length > 0 && filteredProperties.length >= 6 && (
                <div className="mt-8 text-center">
                  <button className="px-8 py-3 border-2 border-[#FF6A13] text-[#FF6A13] font-medium rounded-xl hover:bg-[#FFF7F3] transition-all duration-300">
                    Load More Properties
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <Icon name="X" className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <div className="relative">
                  <Icon name="MapPin" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    placeholder="Enter area or city"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13]"
                  />
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    placeholder="Min"
                    className="w-1/2 px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13]"
                  />
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    placeholder="Max"
                    className="w-1/2 px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13]"
                  />
                </div>
              </div>

              {/* Stay Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stay Type</label>
                <div className="flex flex-wrap gap-2">
                  {stayTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleFilterChange('stayType', filters.stayType === type ? '' : type)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        filters.stayType === type
                          ? 'bg-[#FF6A13] text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <div className="flex flex-wrap gap-2">
                  {genderOptions.map((gender) => (
                    <button
                      key={gender}
                      onClick={() => handleFilterChange('gender', filters.gender === gender ? '' : gender)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        filters.gender === gender
                          ? 'bg-[#FF6A13] text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
                <div className="grid grid-cols-2 gap-2">
                  {amenitiesList.map((amenity) => (
                    <button
                      key={amenity.id}
                      onClick={() => toggleAmenity(amenity.name)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-300 ${
                        filters.amenities.includes(amenity.name)
                          ? 'bg-[#FFF7F3] text-[#FF6A13] border border-[#FF6A13]'
                          : 'bg-gray-50 text-gray-700 border border-transparent'
                      }`}
                    >
                      <Icon name={amenity.icon} className="w-4 h-4" />
                      {amenity.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 flex gap-3">
              <button
                onClick={clearFilters}
                className="flex-1 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="flex-1 py-3 bg-[#FF6A13] text-white font-medium rounded-xl hover:bg-[#E55A03] transition-all duration-300"
              >
                Show {filteredProperties.length} Results
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default SearchResults;