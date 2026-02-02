import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [selectedRoomType, setSelectedRoomType] = useState(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');

  const mockProperty = {
    id: 1,
    name: 'Sunshine Premium PG for Men',
    tagline: 'Your home away from home',
    location: 'Koramangala, Bangalore',
    fullAddress: '123, 5th Cross, Koramangala 4th Block, Bangalore - 560034',
    rating: 4.7,
    reviewCount: 128,
    verified: true,
    propertyType: 'PG',
    gender: 'Male',
    description: 'Sunshine Premium PG offers a comfortable and convenient living experience for working professionals and students. Located in the heart of Koramangala, our PG provides easy access to major IT parks, shopping centers, and public transportation. We pride ourselves on maintaining a clean, safe, and friendly environment for all our residents.',
    media: [
      { type: 'image', url: 'https://image.pollinations.ai/prompt/modern%20pg%20accommodation%20bedroom%20with%20single%20bed%20clean%20interiors%20indian%20style?width=1200&height=800&nologo=true', caption: 'Comfortable Single Room' },
      { type: 'image', url: 'https://image.pollinations.ai/prompt/pg%20common%20area%20with%20sofas%20tv%20modern%20furniture?width=1200&height=800&nologo=true', caption: 'Spacious Common Area' },
      { type: 'image', url: 'https://image.pollinations.ai/prompt/modern%20kitchen%20shared%20space%20clean%20appliances?width=1200&height=800&nologo=true', caption: 'Fully Equipped Kitchen' },
      { type: 'image', url: 'https://image.pollinations.ai/prompt/pg%20dining%20area%20tables%20chairs%20clean?width=1200&height=800&nologo=true', caption: 'Dining Area' },
      { type: 'image', url: 'https://image.pollinations.ai/prompt/modern%20bathroom%20clean%20tiles%20shower?width=1200&height=800&nologo=true', caption: 'Clean Bathrooms' },
      { type: 'video', url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4', thumbnail: 'https://image.pollinations.ai/prompt/pg%20building%20exterior%20modern?width=1200&height=800&nologo=true', caption: 'Property Tour' }
    ],
    amenities: [
      { name: 'WiFi', icon: 'Wifi', description: 'High-speed internet' },
      { name: 'AC', icon: 'Snowflake', description: 'Air conditioned rooms' },
      { name: 'Food', icon: 'UtensilsCrossed', description: '3 meals included' },
      { name: 'Laundry', icon: 'Shirt', description: 'Weekly laundry service' },
      { name: 'Power Backup', icon: 'Zap', description: '24/7 power backup' },
      { name: 'Housekeeping', icon: 'Sparkles', description: 'Daily cleaning' },
      { name: 'CCTV', icon: 'Camera', description: '24/7 surveillance' },
      { name: 'Parking', icon: 'Car', description: 'Two-wheeler parking' },
      { name: 'Water Purifier', icon: 'Droplets', description: 'RO water' },
      { name: 'Gym', icon: 'Dumbbell', description: 'In-house gym' },
      { name: 'TV', icon: 'Tv', description: 'Common TV area' },
      { name: 'Refrigerator', icon: 'Refrigerator', description: 'Shared fridge' }
    ],
    houseRules: [
      'No smoking inside the premises',
      'Visitors allowed only till 9 PM',
      'Gate closes at 11 PM',
      'No loud music after 10 PM',
      'Keep common areas clean',
      'No pets allowed',
      'Rent due by 5th of every month'
    ],
    roomTypes: [
      { id: 1, name: 'Single Occupancy', price: 12000, deposit: 24000, totalBeds: 10, availableBeds: 3, features: ['Private room', 'Attached bathroom', 'AC', 'Study table'] },
      { id: 2, name: 'Double Sharing', price: 8500, deposit: 17000, totalBeds: 20, availableBeds: 7, features: ['Shared room', 'Common bathroom', 'AC', 'Study table'] },
      { id: 3, name: 'Triple Sharing', price: 6500, deposit: 13000, totalBeds: 15, availableBeds: 2, features: ['Shared room', 'Common bathroom', 'Fan', 'Wardrobe'] }
    ],
    reviews: [
      { id: 1, name: 'Rahul Sharma', avatar: 'R', rating: 5, date: '2024-01-15', comment: 'Excellent PG with great facilities. The food is amazing and staff is very helpful. Highly recommended!', verified: true },
      { id: 2, name: 'Amit Kumar', avatar: 'A', rating: 4, date: '2024-01-10', comment: 'Good location and clean rooms. WiFi could be better sometimes but overall a nice place to stay.', verified: true },
      { id: 3, name: 'Vikram Singh', avatar: 'V', rating: 5, date: '2023-12-28', comment: 'Been staying here for 6 months now. Best PG I have lived in. The owner is very understanding.', verified: true },
      { id: 4, name: 'Pradeep Raj', avatar: 'P', rating: 4, date: '2023-12-15', comment: 'Peaceful environment and good food. The gym is a nice addition. Value for money.', verified: true }
    ],
    owner: {
      name: 'Mr. Suresh Kumar',
      phone: '+91 98765 43210',
      responseTime: 'Usually responds within 1 hour'
    },
    nearbyPlaces: [
      { name: 'Forum Mall', distance: '1.2 km', icon: 'ShoppingBag' },
      { name: 'Koramangala Metro', distance: '800 m', icon: 'Train' },
      { name: 'Sony World Signal', distance: '500 m', icon: 'MapPin' },
      { name: 'Apollo Hospital', distance: '2 km', icon: 'Hospital' }
    ]
  };

  useEffect(() => {
    // TODO: connect API endpoint /api/properties/:id [GET]
    const fetchProperty = async () => {
      setLoading(true);
      setTimeout(() => {
        setProperty(mockProperty);
        setSelectedRoomType(mockProperty.roomTypes[0]);
        setLoading(false);
      }, 500);
    };
    fetchProperty();
  }, [id]);

  const nextMedia = () => {
    if (property) {
      setCurrentMediaIndex((prev) => (prev + 1) % property.media.length);
    }
  };

  const prevMedia = () => {
    if (property) {
      setCurrentMediaIndex((prev) => (prev - 1 + property.media.length) % property.media.length);
    }
  };

  const handleScheduleVisit = (e) => {
    e.preventDefault();
    alert(`Visit scheduled for ${visitDate} at ${visitTime}. We will contact you at ${guestPhone}.`);
    setShowScheduleModal(false);
    setVisitDate('');
    setVisitTime('');
    setGuestName('');
    setGuestPhone('');
  };

  const handleReserveBed = (e) => {
    e.preventDefault();
    alert(`Bed reserved in ${selectedRoomType?.name}. Confirmation will be sent to ${guestEmail}.`);
    setShowReserveModal(false);
    setGuestName('');
    setGuestPhone('');
    setGuestEmail('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-[#FF6A13] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <Icon name="AlertCircle" className="w-16 h-16 text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Not Found</h2>
          <p className="text-gray-600">The property you're looking for doesn't exist or has been removed.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const currentMedia = property.media[currentMediaIndex];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-16">
        {/* Image/Video Gallery Section */}
        <section className="relative bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
              {currentMedia.type === 'image' ? (
                <img
                  src={currentMedia.url}
                  alt={currentMedia.caption}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/1200x800/e2e8f0/64748b?text=Property+Image';
                  }}
                />
              ) : (
                <video
                  src={currentMedia.url}
                  poster={currentMedia.thumbnail}
                  controls
                  className="w-full h-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <button
                onClick={prevMedia}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 active:scale-95"
              >
                <Icon name="ChevronLeft" className="w-6 h-6 text-gray-800" />
              </button>

              <button
                onClick={nextMedia}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 active:scale-95"
              >
                <Icon name="ChevronRight" className="w-6 h-6 text-gray-800" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="text-white">
                  <p className="text-sm opacity-80">{currentMedia.caption}</p>
                  <p className="text-sm opacity-60">{currentMediaIndex + 1} / {property.media.length}</p>
                </div>

                <div className="flex gap-2">
                  {property.media.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentMediaIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentMediaIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/70'}`}
                    />
                  ))}
                </div>
              </div>

              {currentMedia.type === 'video' && (
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-red-500 text-white text-xs font-medium rounded-full flex items-center gap-1">
                  <Icon name="Video" className="w-3.5 h-3.5" />
                  Video
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="bg-gray-900 px-4 py-3 overflow-x-auto">
              <div className="flex gap-2 min-w-max">
                {property.media.map((media, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentMediaIndex(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 ${idx === currentMediaIndex ? 'ring-2 ring-[#FF6A13]' : 'opacity-60 hover:opacity-100'}`}
                  >
                    <img
                      src={media.type === 'image' ? media.url : media.thumbnail}
                      alt={media.caption}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/80x56/e2e8f0/64748b?text=Thumb';
                      }}
                    />
                    {media.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Icon name="Play" className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Property Info Section */}
              <section>
                <div className="flex flex-wrap items-start gap-3 mb-4">
                  {property.verified && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#FF6A13] text-white text-sm font-medium rounded-full">
                      <Icon name="BadgeCheck" className="w-4 h-4" />
                      Verified
                    </span>
                  )}
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                    {property.propertyType}
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                    {property.gender} Only
                  </span>
                </div>

                <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">{property.name}</h1>
                <p className="text-lg text-gray-600 mb-4">{property.tagline}</p>

                <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" className="w-5 h-5 text-[#FF6A13]" />
                    <span>{property.fullAddress}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Icon
                          key={star}
                          name="Star"
                          className={`w-5 h-5 ${star <= Math.round(property.rating) ? 'text-[#FF6A13] fill-[#FF6A13]' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-gray-900">{property.rating}</span>
                    <span className="text-gray-500">({property.reviewCount} reviews)</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#F9FAFB] rounded-2xl">
                  <h3 className="font-semibold text-gray-900 mb-2">About this property</h3>
                  <p className="text-gray-600 leading-relaxed">{property.description}</p>
                </div>
              </section>

              {/* Amenities Section */}
              <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl hover:border-[#FF6A13]/30 hover:bg-[#FFF7F3] transition-all duration-300">
                      <div className="w-10 h-10 bg-[#FF6A13]/10 rounded-xl flex items-center justify-center">
                        <Icon name={amenity.icon} className="w-5 h-5 text-[#FF6A13]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{amenity.name}</p>
                        <p className="text-xs text-gray-500">{amenity.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Room Types Section */}
              <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Room Types & Availability</h2>
                <div className="space-y-4">
                  {property.roomTypes.map((room) => (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoomType(room)}
                      className={`p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 ${
                        selectedRoomType?.id === room.id
                          ? 'border-[#FF6A13] bg-[#FFF7F3]'
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg text-gray-900">{room.name}</h3>
                            {room.availableBeds > 0 ? (
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                                {room.availableBeds} beds available
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                                Fully occupied
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {room.features.map((feature, idx) => (
                              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                                {feature}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Icon name="Users" className="w-4 h-4" />
                            <span>{room.totalBeds - room.availableBeds} of {room.totalBeds} beds occupied</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">₹{room.price.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">/month</div>
                          <div className="text-xs text-gray-400 mt-1">Deposit: ₹{room.deposit.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* House Rules Section */}
              <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">House Rules</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {property.houseRules.map((rule, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-[#F9FAFB] rounded-xl">
                      <Icon name="AlertCircle" className="w-5 h-5 text-[#FF6A13] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{rule}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Nearby Places */}
              <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Nearby Places</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {property.nearbyPlaces.map((place, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <Icon name={place.icon} className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{place.name}</p>
                        <p className="text-xs text-gray-500">{place.distance}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Reviews Section */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900">Reviews</h2>
                  <div className="flex items-center gap-2">
                    <Icon name="Star" className="w-5 h-5 text-[#FF6A13] fill-[#FF6A13]" />
                    <span className="font-bold text-gray-900">{property.rating}</span>
                    <span className="text-gray-500">({property.reviewCount})</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {property.reviews.map((review) => (
                    <div key={review.id} className="p-5 bg-white border border-gray-100 rounded-2xl">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[#FF6A13] text-white rounded-full flex items-center justify-center text-lg font-semibold">
                          {review.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{review.name}</h4>
                            {review.verified && (
                              <span className="flex items-center gap-1 text-xs text-green-600">
                                <Icon name="BadgeCheck" className="w-3.5 h-3.5" />
                                Verified Guest
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Icon
                                  key={star}
                                  name="Star"
                                  className={`w-4 h-4 ${star <= review.rating ? 'text-[#FF6A13] fill-[#FF6A13]' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          </div>
                          <p className="text-gray-600">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-4 py-3 border-2 border-gray-200 text-gray-700 font-medium rounded-2xl hover:border-[#FF6A13] hover:text-[#FF6A13] transition-all duration-300">
                  View All Reviews
                </button>
              </section>
            </div>

            {/* Sticky Sidebar - Actions */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="p-6 bg-white border border-gray-100 rounded-3xl shadow-lg">
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">Starting from</div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-gray-900">₹{selectedRoomType?.price.toLocaleString()}</span>
                      <span className="text-gray-500">/month</span>
                    </div>
                    <div className="text-sm text-gray-400">{selectedRoomType?.name}</div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => setShowScheduleModal(true)}
                      className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <Icon name="Calendar" className="w-5 h-5" />
                      Schedule Visit
                    </button>
                    <button
                      onClick={() => setShowReserveModal(true)}
                      disabled={!selectedRoomType || selectedRoomType.availableBeds === 0}
                      className="w-full py-3.5 border-2 border-[#FF6A13] text-[#FF6A13] font-semibold rounded-2xl hover:bg-[#FFF7F3] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Icon name="BedDouble" className="w-5 h-5" />
                      Reserve Bed
                    </button>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                        <Icon name="User" className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{property.owner.name}</p>
                        <p className="text-xs text-gray-500">{property.owner.responseTime}</p>
                      </div>
                    </div>
                    <button className="w-full py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2">
                      <Icon name="Phone" className="w-4 h-4" />
                      Contact Owner
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-[#FFF7F3] rounded-2xl">
                  <div className="flex items-start gap-3">
                    <Icon name="Shield" className="w-5 h-5 text-[#FF6A13] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">StayEase Protection</p>
                      <p className="text-xs text-gray-600 mt-1">Your booking is protected. Get full refund if the property doesn't match the listing.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Schedule Visit Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 relative animate-fade-in">
            <button
              onClick={() => setShowScheduleModal(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-300"
            >
              <Icon name="X" className="w-5 h-5 text-gray-500" />
            </button>

            <h3 className="text-xl font-bold text-gray-900 mb-6">Schedule a Visit</h3>

            <form onSubmit={handleScheduleVisit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                <select
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                >
                  <option value="">Select time slot</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
              >
                Confirm Visit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Reserve Bed Modal */}
      {showReserveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 relative animate-fade-in">
            <button
              onClick={() => setShowReserveModal(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-300"
            >
              <Icon name="X" className="w-5 h-5 text-gray-500" />
            </button>

            <h3 className="text-xl font-bold text-gray-900 mb-2">Reserve a Bed</h3>
            <p className="text-gray-600 text-sm mb-6">{selectedRoomType?.name} - ₹{selectedRoomType?.price.toLocaleString()}/month</p>

            <form onSubmit={handleReserveBed} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] transition-colors duration-300"
                  placeholder="Enter phone number"
                />
              </div>

              <div className="p-4 bg-[#F9FAFB] rounded-xl">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Monthly Rent</span>
                  <span className="font-medium">₹{selectedRoomType?.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Security Deposit</span>
                  <span className="font-medium">₹{selectedRoomType?.deposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200">
                  <span className="font-semibold">Total Due</span>
                  <span className="font-bold text-[#FF6A13]">₹{((selectedRoomType?.price || 0) + (selectedRoomType?.deposit || 0)).toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
              >
                Confirm Reservation
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PropertyDetail;