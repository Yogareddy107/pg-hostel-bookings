import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import SearchBox from '../components/SearchBox';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  const [currentHeadlineIndex, setCurrentHeadlineIndex] = useState(0);
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const headlines = [
    'Find Your Perfect Stay',
    'Verified PGs & Hostels',
    'Home Away From Home',
    'Safe & Affordable Living',
  ];

  const mockProperties = [
    {
      id: 1,
      name: 'Sunshine PG for Men',
      location: 'Koramangala, Bangalore',
      price: 8500,
      rating: 4.5,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Laundry', 'Power Backup'],
      images: [
        'https://image.pollinations.ai/prompt/modern%20pg%20accommodation%20bedroom%20with%20single%20bed%20clean%20interiors?width=800&height=600&nologo=true',
        'https://image.pollinations.ai/prompt/pg%20common%20area%20with%20sofas%20and%20tv?width=800&height=600&nologo=true',
      ],
    },
    {
      id: 2,
      name: 'Urban Nest Hostel',
      location: 'HSR Layout, Bangalore',
      price: 6000,
      rating: 4.2,
      type: 'Hostel',
      verified: true,
      amenities: ['WiFi', 'Shared Kitchen', 'Locker', 'CCTV'],
      images: [
        'https://image.pollinations.ai/prompt/modern%20hostel%20dormitory%20bunk%20beds%20clean?width=800&height=600&nologo=true',
        'https://image.pollinations.ai/prompt/hostel%20kitchen%20shared%20space?width=800&height=600&nologo=true',
      ],
    },
    {
      id: 3,
      name: 'Green Valley PG',
      location: 'Whitefield, Bangalore',
      price: 9500,
      rating: 4.7,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Gym', 'Food', 'Parking'],
      images: [
        'https://image.pollinations.ai/prompt/premium%20pg%20room%20with%20balcony%20modern%20furniture?width=800&height=600&nologo=true',
      ],
    },
    {
      id: 4,
      name: 'Metro Stay for Women',
      location: 'Indiranagar, Bangalore',
      price: 10500,
      rating: 4.8,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Security', 'Housekeeping'],
      images: [
        'https://image.pollinations.ai/prompt/ladies%20pg%20room%20cozy%20interiors%20pink%20accents?width=800&height=600&nologo=true',
        'https://image.pollinations.ai/prompt/pg%20dining%20area%20clean%20modern?width=800&height=600&nologo=true',
      ],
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
      images: [
        'https://image.pollinations.ai/prompt/budget%20hostel%20shared%20room%20backpackers?width=800&height=600&nologo=true',
      ],
    },
    {
      id: 6,
      name: 'Elite Co-Living Space',
      location: 'Electronic City, Bangalore',
      price: 12000,
      rating: 4.6,
      type: 'PG',
      verified: true,
      amenities: ['WiFi', 'AC', 'Food', 'Gym', 'Swimming Pool', 'Workspace'],
      images: [
        'https://image.pollinations.ai/prompt/luxury%20coliving%20space%20modern%20amenities?width=800&height=600&nologo=true',
        'https://image.pollinations.ai/prompt/coliving%20workspace%20laptops%20modern?width=800&height=600&nologo=true',
      ],
    },
  ];

  const howItWorks = [
    {
      icon: 'Search',
      title: 'Search',
      description: 'Browse through hundreds of verified PGs and hostels in your preferred location',
    },
    {
      icon: 'CalendarCheck',
      title: 'Book a Visit',
      description: 'Schedule a free visit to check the property and meet the owner',
    },
    {
      icon: 'KeyRound',
      title: 'Move In',
      description: 'Complete the paperwork and move into your new home hassle-free',
    },
  ];

  const trustIndicators = [
    { icon: 'BadgeCheck', value: '10,000+', label: 'Verified Properties' },
    { icon: 'Users', value: '50,000+', label: 'Happy Tenants' },
    { icon: 'MapPin', value: '50+', label: 'Cities' },
    { icon: 'Star', value: '4.5', label: 'Average Rating' },
  ];

  useEffect(() => {
    setProperties(mockProperties);
    setFilteredProperties(mockProperties);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (filters) => {
    setIsLoading(true);
    // TODO: connect API endpoint /api/properties/search [POST]
    setTimeout(() => {
      let filtered = [...properties];
      if (filters.location) {
        filtered = filtered.filter((p) =>
          p.location.toLowerCase().includes(filters.location.toLowerCase())
        );
      }
      if (filters.area) {
        filtered = filtered.filter((p) =>
          p.location.toLowerCase().includes(filters.area.toLowerCase())
        );
      }
      if (filters.stayType) {
        filtered = filtered.filter((p) =>
          p.type.toLowerCase() === filters.stayType.toLowerCase()
        );
      }
      setFilteredProperties(filtered);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-8 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF7F3] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF6A13]/10 rounded-full mb-6">
              <Icon name="Sparkles" className="w-4 h-4 text-[#FF6A13]" />
              <span className="text-sm font-medium text-[#FF6A13]">Trusted by 50,000+ tenants</span>
            </div>

            <div className="h-20 md:h-28 flex items-center justify-center overflow-hidden">
              <h1
                key={currentHeadlineIndex}
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 animate-fade-in"
                style={{
                  animation: 'fadeSlideUp 0.8s ease-out',
                }}
              >
                {headlines[currentHeadlineIndex]}
              </h1>
            </div>

            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Discover verified PGs, hostels, and co-living spaces with transparent pricing and real reviews
            </p>
          </div>

          <SearchBox onSearch={handleSearch} />

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Icon name="Shield" className="w-4 h-4 text-green-500" />
              100% Verified Listings
            </span>
            <span className="flex items-center gap-2">
              <Icon name="Clock" className="w-4 h-4 text-blue-500" />
              Instant Booking
            </span>
            <span className="flex items-center gap-2">
              <Icon name="CreditCard" className="w-4 h-4 text-purple-500" />
              No Hidden Charges
            </span>
          </div>
        </div>
      </section>

      {/* Listings Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Properties</h2>
              <p className="text-gray-600 mt-1">Handpicked stays for you</p>
            </div>
            <button className="inline-flex items-center gap-2 text-[#FF6A13] font-medium hover:underline">
              View All
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-[#FF6A13] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Icon name="SearchX" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600">Try adjusting your search filters</p>
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="text-gray-600 mt-2">Find your perfect stay in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-lg flex items-center justify-center mx-auto mb-6 relative">
                  <Icon name={step.icon} className="w-10 h-10 text-[#FF6A13]" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#FF6A13] text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>

                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gray-200">
                    <Icon name="ChevronRight" className="absolute -right-2 -top-2 w-5 h-5 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-[#FF6A13] to-[#FF8A3D] rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {trustIndicators.map((indicator, index) => (
                <div key={index} className="text-center text-white">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon name={indicator.icon} className="w-7 h-7" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">{indicator.value}</div>
                  <div className="text-white/80 text-sm">{indicator.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F9FAFB]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            Own a PG or Hostel?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            List your property for free and reach thousands of potential tenants looking for their next home.
          </p>
          <button className="px-8 py-4 bg-[#FF6A13] text-white font-semibold rounded-full hover:bg-[#E55A03] active:scale-95 transition-all duration-300 inline-flex items-center gap-2">
            <Icon name="Plus" className="w-5 h-5" />
            List Your Property
          </button>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeSlideUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;