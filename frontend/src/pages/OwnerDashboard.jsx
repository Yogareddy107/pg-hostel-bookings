import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const OwnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('properties');
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [showEditPropertyModal, setShowEditPropertyModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);

  const [properties, setProperties] = useState([
    {
      id: 1,
      name: 'Sunshine Premium PG',
      location: 'Koramangala, Bangalore',
      type: 'PG',
      totalBeds: 45,
      occupiedBeds: 38,
      monthlyRevenue: 342000,
      rating: 4.7,
      status: 'active',
      image: 'https://image.pollinations.ai/prompt/modern%20pg%20building%20exterior%20bangalore?width=400&height=300&nologo=true'
    },
    {
      id: 2,
      name: 'Urban Nest Hostel',
      location: 'HSR Layout, Bangalore',
      type: 'Hostel',
      totalBeds: 60,
      occupiedBeds: 52,
      monthlyRevenue: 312000,
      rating: 4.5,
      status: 'active',
      image: 'https://image.pollinations.ai/prompt/modern%20hostel%20building%20india?width=400&height=300&nologo=true'
    },
    {
      id: 3,
      name: 'Green Valley PG',
      location: 'Whitefield, Bangalore',
      type: 'PG',
      totalBeds: 30,
      occupiedBeds: 12,
      monthlyRevenue: 78000,
      rating: 4.2,
      status: 'pending',
      image: 'https://image.pollinations.ai/prompt/residential%20pg%20accommodation%20india?width=400&height=300&nologo=true'
    }
  ]);

  const [bookings, setBookings] = useState([
    {
      id: 1,
      guestName: 'Rahul Sharma',
      property: 'Sunshine Premium PG',
      roomType: 'Double Sharing',
      checkIn: '2024-02-15',
      status: 'pending',
      amount: 8500,
      phone: '+91 98765 43210'
    },
    {
      id: 2,
      guestName: 'Priya Patel',
      property: 'Urban Nest Hostel',
      roomType: 'Single Occupancy',
      checkIn: '2024-02-18',
      status: 'confirmed',
      amount: 12000,
      phone: '+91 87654 32109'
    },
    {
      id: 3,
      guestName: 'Amit Kumar',
      property: 'Sunshine Premium PG',
      roomType: 'Triple Sharing',
      checkIn: '2024-02-20',
      status: 'pending',
      amount: 6500,
      phone: '+91 76543 21098'
    }
  ]);

  const [visits, setVisits] = useState([
    {
      id: 1,
      visitorName: 'Vikram Singh',
      property: 'Sunshine Premium PG',
      date: '2024-02-10',
      time: '11:00 AM',
      status: 'scheduled',
      phone: '+91 65432 10987'
    },
    {
      id: 2,
      visitorName: 'Sneha Reddy',
      property: 'Urban Nest Hostel',
      date: '2024-02-11',
      time: '03:00 PM',
      status: 'scheduled',
      phone: '+91 54321 09876'
    },
    {
      id: 3,
      visitorName: 'Karthik M',
      property: 'Green Valley PG',
      date: '2024-02-08',
      time: '10:00 AM',
      status: 'completed',
      phone: '+91 43210 98765'
    }
  ]);

  const [payouts, setPayouts] = useState([
    {
      id: 1,
      month: 'January 2024',
      totalEarnings: 732000,
      platformFee: 73200,
      netPayout: 658800,
      status: 'completed',
      date: '2024-02-05'
    },
    {
      id: 2,
      month: 'December 2023',
      totalEarnings: 698000,
      platformFee: 69800,
      netPayout: 628200,
      status: 'completed',
      date: '2024-01-05'
    },
    {
      id: 3,
      month: 'November 2023',
      totalEarnings: 712000,
      platformFee: 71200,
      netPayout: 640800,
      status: 'completed',
      date: '2023-12-05'
    }
  ]);

  const [newProperty, setNewProperty] = useState({
    name: '',
    location: '',
    type: 'PG',
    description: '',
    totalBeds: '',
    priceRange: '',
    amenities: []
  });

  const analytics = {
    totalRevenue: 732000,
    occupancyRate: 84,
    totalBookings: 156,
    avgRating: 4.5,
    revenueGrowth: 12,
    newBookings: 23
  };

  const amenitiesList = ['WiFi', 'AC', 'Food', 'Laundry', 'Parking', 'Gym', 'TV', 'Power Backup', 'CCTV', 'Housekeeping'];

  const tabs = [
    { id: 'properties', label: 'My Properties', icon: 'Building2' },
    { id: 'bookings', label: 'Bookings', icon: 'CalendarCheck' },
    { id: 'visits', label: 'Visits', icon: 'Users' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'payouts', label: 'Payouts', icon: 'Wallet' }
  ];

  const handleAddProperty = (e) => {
    e.preventDefault();
    const property = {
      id: properties.length + 1,
      ...newProperty,
      totalBeds: parseInt(newProperty.totalBeds),
      occupiedBeds: 0,
      monthlyRevenue: 0,
      rating: 0,
      status: 'pending',
      image: uploadedImages[0] || 'https://placehold.co/400x300/e2e8f0/64748b?text=New+Property'
    };
    setProperties([...properties, property]);
    setShowAddPropertyModal(false);
    setNewProperty({ name: '', location: '', type: 'PG', description: '', totalBeds: '', priceRange: '', amenities: [] });
    setUploadedImages([]);
  };

  const handleEditProperty = (property) => {
    setSelectedProperty(property);
    setShowEditPropertyModal(true);
  };

  const handleDeleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  const handleBookingAction = (id, action) => {
    setBookings(bookings.map(b => 
      b.id === id ? { ...b, status: action === 'confirm' ? 'confirmed' : 'rejected' } : b
    ));
  };

  const handleVisitAction = (id, action) => {
    setVisits(visits.map(v => 
      v.id === id ? { ...v, status: action } : v
    ));
  };

  const toggleAmenity = (amenity) => {
    setNewProperty(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleImageUpload = () => {
    const newImage = `https://image.pollinations.ai/prompt/pg%20room%20interior%20${Date.now()}?width=400&height=300&nologo=true`;
    setUploadedImages([...uploadedImages, newImage]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
      case 'confirmed':
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
      case 'scheduled':
        return 'bg-yellow-100 text-yellow-700';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Owner Overview */}
          <div className="bg-gradient-to-r from-[#FF6A13] to-[#FF8A3D] rounded-3xl p-6 md:p-8 mb-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Welcome back, Property Owner!</h1>
                <p className="text-white/80 mt-2">Manage your properties and track your earnings</p>
              </div>
              <button
                onClick={() => setShowAddPropertyModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-white text-[#FF6A13] font-semibold rounded-2xl hover:bg-white/90 active:scale-[0.98] transition-all duration-300"
              >
                <Icon name="Plus" className="w-5 h-5" />
                Add New Property
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-white/70 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold mt-1">{formatCurrency(analytics.totalRevenue)}</p>
                <p className="text-green-300 text-sm mt-1 flex items-center gap-1">
                  <Icon name="TrendingUp" className="w-4 h-4" />
                  +{analytics.revenueGrowth}%
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-white/70 text-sm">Occupancy Rate</p>
                <p className="text-2xl font-bold mt-1">{analytics.occupancyRate}%</p>
                <div className="w-full bg-white/30 rounded-full h-2 mt-2">
                  <div className="bg-white rounded-full h-2" style={{ width: `${analytics.occupancyRate}%` }} />
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-white/70 text-sm">Total Bookings</p>
                <p className="text-2xl font-bold mt-1">{analytics.totalBookings}</p>
                <p className="text-white/70 text-sm mt-1">+{analytics.newBookings} this month</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-white/70 text-sm">Average Rating</p>
                <p className="text-2xl font-bold mt-1 flex items-center gap-2">
                  {analytics.avgRating}
                  <Icon name="Star" className="w-5 h-5 fill-white" />
                </p>
                <p className="text-white/70 text-sm mt-1">{properties.length} properties</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <div className="flex overflow-x-auto border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all duration-300 border-b-2 ${
                    activeTab === tab.id
                      ? 'text-[#FF6A13] border-[#FF6A13] bg-[#FFF7F3]'
                      : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon name={tab.icon} className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {/* Properties Tab */}
              {activeTab === 'properties' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">My Properties</h2>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                        {properties.filter(p => p.status === 'active').length} Active
                      </span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                        {properties.filter(p => p.status === 'pending').length} Pending
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property) => (
                      <div key={property.id} className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                        <div className="relative">
                          <img
                            src={property.image}
                            alt={property.name}
                            className="w-full h-48 object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Property';
                            }}
                          />
                          <span className={`absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(property.status)}`}>
                            {property.status}
                          </span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900">{property.name}</h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <Icon name="MapPin" className="w-4 h-4" />
                            {property.location}
                          </p>
                          <div className="flex items-center gap-4 mt-3 text-sm">
                            <span className="flex items-center gap-1 text-gray-600">
                              <Icon name="BedDouble" className="w-4 h-4" />
                              {property.occupiedBeds}/{property.totalBeds} beds
                            </span>
                            <span className="flex items-center gap-1 text-gray-600">
                              <Icon name="Star" className="w-4 h-4 text-[#FF6A13]" />
                              {property.rating}
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                            <div>
                              <p className="text-xs text-gray-500">Monthly Revenue</p>
                              <p className="font-bold text-gray-900">{formatCurrency(property.monthlyRevenue)}</p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditProperty(property)}
                                className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors duration-300"
                              >
                                <Icon name="Pencil" className="w-5 h-5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProperty(property.id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors duration-300"
                              >
                                <Icon name="Trash2" className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Add Property Card */}
                    <button
                      onClick={() => setShowAddPropertyModal(true)}
                      className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover:border-[#FF6A13] hover:bg-[#FFF7F3] transition-all duration-300 min-h-[300px]"
                    >
                      <div className="w-16 h-16 bg-[#FF6A13]/10 rounded-2xl flex items-center justify-center">
                        <Icon name="Plus" className="w-8 h-8 text-[#FF6A13]" />
                      </div>
                      <p className="font-medium text-gray-700">Add New Property</p>
                    </button>
                  </div>
                </div>
              )}

              {/* Bookings Tab */}
              {activeTab === 'bookings' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Booking Requests</h2>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                      {bookings.filter(b => b.status === 'pending').length} Pending
                    </span>
                  </div>

                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="border border-gray-100 rounded-2xl p-5 hover:border-gray-200 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-[#FF6A13] text-white rounded-xl flex items-center justify-center font-bold">
                              {booking.guestName.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{booking.guestName}</h3>
                              <p className="text-sm text-gray-500">{booking.phone}</p>
                              <div className="flex flex-wrap gap-3 mt-2 text-sm">
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="Building2" className="w-4 h-4" />
                                  {booking.property}
                                </span>
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="BedDouble" className="w-4 h-4" />
                                  {booking.roomType}
                                </span>
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="Calendar" className="w-4 h-4" />
                                  Check-in: {new Date(booking.checkIn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="font-bold text-gray-900">{formatCurrency(booking.amount)}</p>
                              <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </span>
                            </div>
                            {booking.status === 'pending' && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleBookingAction(booking.id, 'confirm')}
                                  className="p-2 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors duration-300"
                                >
                                  <Icon name="Check" className="w-5 h-5" />
                                </button>
                                <button
                                  onClick={() => handleBookingAction(booking.id, 'reject')}
                                  className="p-2 bg-red-100 text-red-500 rounded-xl hover:bg-red-200 transition-colors duration-300"
                                >
                                  <Icon name="X" className="w-5 h-5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visits Tab */}
              {activeTab === 'visits' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Scheduled Visits</h2>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                      {visits.filter(v => v.status === 'scheduled').length} Upcoming
                    </span>
                  </div>

                  <div className="space-y-4">
                    {visits.map((visit) => (
                      <div key={visit.id} className="border border-gray-100 rounded-2xl p-5 hover:border-gray-200 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-500 text-white rounded-xl flex items-center justify-center font-bold">
                              {visit.visitorName.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{visit.visitorName}</h3>
                              <p className="text-sm text-gray-500">{visit.phone}</p>
                              <div className="flex flex-wrap gap-3 mt-2 text-sm">
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="Building2" className="w-4 h-4" />
                                  {visit.property}
                                </span>
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="Calendar" className="w-4 h-4" />
                                  {new Date(visit.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </span>
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="Clock" className="w-4 h-4" />
                                  {visit.time}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(visit.status)}`}>
                              {visit.status}
                            </span>
                            {visit.status === 'scheduled' && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleVisitAction(visit.id, 'completed')}
                                  className="px-4 py-2 text-sm font-medium text-green-600 border border-green-200 rounded-xl hover:bg-green-50 transition-colors duration-300"
                                >
                                  Mark Complete
                                </button>
                                <button
                                  onClick={() => handleVisitAction(visit.id, 'cancelled')}
                                  className="px-4 py-2 text-sm font-medium text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition-colors duration-300"
                                >
                                  Cancel
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Analytics Tab */}
              {activeTab === 'analytics' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Performance Analytics</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-[#FF6A13] to-[#FF8A3D] rounded-2xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white/70">Total Revenue</p>
                          <p className="text-3xl font-bold mt-2">{formatCurrency(analytics.totalRevenue)}</p>
                        </div>
                        <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                          <Icon name="IndianRupee" className="w-7 h-7" />
                        </div>
                      </div>
                      <p className="text-green-200 mt-4 flex items-center gap-1">
                        <Icon name="TrendingUp" className="w-4 h-4" />
                        +{analytics.revenueGrowth}% from last month
                      </p>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-2xl p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-500">Occupancy Rate</p>
                          <p className="text-3xl font-bold text-gray-900 mt-2">{analytics.occupancyRate}%</p>
                        </div>
                        <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                          <Icon name="Users" className="w-7 h-7 text-blue-600" />
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                        <div className="bg-blue-500 rounded-full h-3 transition-all duration-500" style={{ width: `${analytics.occupancyRate}%` }} />
                      </div>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-2xl p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-500">Total Bookings</p>
                          <p className="text-3xl font-bold text-gray-900 mt-2">{analytics.totalBookings}</p>
                        </div>
                        <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                          <Icon name="CalendarCheck" className="w-7 h-7 text-green-600" />
                        </div>
                      </div>
                      <p className="text-green-600 mt-4 flex items-center gap-1">
                        <Icon name="Plus" className="w-4 h-4" />
                        {analytics.newBookings} new this month
                      </p>
                    </div>
                  </div>

                  {/* Property Performance */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Performance</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Property</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Occupancy</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Revenue</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Rating</th>
                        </tr>
                      </thead>
                      <tbody>
                        {properties.map((property) => (
                          <tr key={property.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={property.image}
                                  alt={property.name}
                                  className="w-10 h-10 rounded-lg object-cover"
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=P';
                                  }}
                                />
                                <div>
                                  <p className="font-medium text-gray-900">{property.name}</p>
                                  <p className="text-xs text-gray-500">{property.location}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-[#FF6A13] rounded-full h-2"
                                    style={{ width: `${(property.occupiedBeds / property.totalBeds) * 100}%` }}
                                  />
                                </div>
                                <span className="text-sm text-gray-600">{property.occupiedBeds}/{property.totalBeds}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 font-medium text-gray-900">{formatCurrency(property.monthlyRevenue)}</td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-1">
                                <Icon name="Star" className="w-4 h-4 text-[#FF6A13] fill-[#FF6A13]" />
                                <span className="font-medium">{property.rating}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Payouts Tab */}
              {activeTab === 'payouts' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Payout History</h2>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300">
                      <Icon name="Download" className="w-4 h-4" />
                      Export
                    </button>
                  </div>

                  <div className="bg-[#FFF7F3] rounded-2xl p-6 mb-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Next Payout (February 2024)</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{formatCurrency(732000 - 73200)}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Icon name="Calendar" className="w-4 h-4" />
                        Expected on March 5, 2024
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Period</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Total Earnings</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Platform Fee (10%)</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Net Payout</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payouts.map((payout) => (
                          <tr key={payout.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4 font-medium text-gray-900">{payout.month}</td>
                            <td className="py-4 px-4 text-gray-600">{formatCurrency(payout.totalEarnings)}</td>
                            <td className="py-4 px-4 text-red-500">-{formatCurrency(payout.platformFee)}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{formatCurrency(payout.netPayout)}</td>
                            <td className="py-4 px-4">
                              <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(payout.status)}`}>
                                {payout.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-600">
                              {new Date(payout.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Add Property Modal */}
      {showAddPropertyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Add New Property</h3>
              <button
                onClick={() => setShowAddPropertyModal(false)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-300"
              >
                <Icon name="X" className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleAddProperty} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Name</label>
                <input
                  type="text"
                  value={newProperty.name}
                  onChange={(e) => setNewProperty({ ...newProperty, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                  placeholder="e.g., Sunshine Premium PG"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                <input
                  type="text"
                  value={newProperty.location}
                  onChange={(e) => setNewProperty({ ...newProperty, location: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                  placeholder="e.g., Koramangala, Bangalore"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Type</label>
                  <select
                    value={newProperty.type}
                    onChange={(e) => setNewProperty({ ...newProperty, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                  >
                    <option value="PG">PG</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Co-Living">Co-Living</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Total Beds</label>
                  <input
                    type="number"
                    value={newProperty.totalBeds}
                    onChange={(e) => setNewProperty({ ...newProperty, totalBeds: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                    placeholder="e.g., 30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price Range (per month)</label>
                <input
                  type="text"
                  value={newProperty.priceRange}
                  onChange={(e) => setNewProperty({ ...newProperty, priceRange: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                  placeholder="e.g., ₹6,500 - ₹12,000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  value={newProperty.description}
                  onChange={(e) => setNewProperty({ ...newProperty, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300 resize-none"
                  placeholder="Describe your property..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {amenitiesList.map((amenity) => (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      className={`px-4 py-2 text-sm rounded-xl transition-all duration-300 ${
                        newProperty.amenities.includes(amenity)
                          ? 'bg-[#FF6A13] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {amenity}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Photos & Videos</label>
                <div className="flex flex-wrap gap-3">
                  {uploadedImages.map((img, idx) => (
                    <div key={idx} className="relative w-24 h-24 rounded-xl overflow-hidden">
                      <img
                        src={img}
                        alt={`Upload ${idx + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/96x96/e2e8f0/64748b?text=Image';
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setUploadedImages(uploadedImages.filter((_, i) => i !== idx))}
                        className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <Icon name="X" className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleImageUpload}
                    className="w-24 h-24 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 hover:border-[#FF6A13] hover:bg-[#FFF7F3] transition-all duration-300"
                  >
                    <Icon name="Upload" className="w-6 h-6 text-gray-400" />
                    <span className="text-xs text-gray-500">Upload</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddPropertyModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#FF6A13] text-white font-medium rounded-xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
                >
                  Add Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default OwnerDashboard;