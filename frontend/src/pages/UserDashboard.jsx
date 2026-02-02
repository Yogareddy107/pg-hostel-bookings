import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showEditProfile, setShowEditProfile] = useState(false);

  const [userData, setUserData] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gmail.com',
    phone: '+91 98765 43210',
    avatar: 'RS',
    joinedDate: 'January 2024',
    totalBookings: 3,
    activeBookings: 1
  });

  const [profileForm, setProfileForm] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone
  });

  const [bookings, setBookings] = useState([
    {
      id: 1,
      propertyName: 'Sunshine Premium PG',
      location: 'Koramangala, Bangalore',
      roomType: 'Double Sharing',
      checkIn: '2024-02-01',
      monthlyRent: 8500,
      status: 'active',
      image: 'https://image.pollinations.ai/prompt/modern%20pg%20room%20interior%20clean%20beds?width=400&height=300&nologo=true'
    },
    {
      id: 2,
      propertyName: 'Urban Nest Hostel',
      location: 'HSR Layout, Bangalore',
      roomType: 'Single Occupancy',
      checkIn: '2023-08-15',
      checkOut: '2024-01-31',
      monthlyRent: 12000,
      status: 'completed',
      image: 'https://image.pollinations.ai/prompt/hostel%20single%20room%20modern%20furniture?width=400&height=300&nologo=true'
    },
    {
      id: 3,
      propertyName: 'Green Valley PG',
      location: 'Whitefield, Bangalore',
      roomType: 'Triple Sharing',
      checkIn: '2023-03-01',
      checkOut: '2023-07-31',
      monthlyRent: 6500,
      status: 'completed',
      image: 'https://image.pollinations.ai/prompt/pg%20triple%20sharing%20room%20beds?width=400&height=300&nologo=true'
    }
  ]);

  const [visits, setVisits] = useState([
    {
      id: 1,
      propertyName: 'Metro Stay for Men',
      location: 'Indiranagar, Bangalore',
      scheduledDate: '2024-02-15',
      scheduledTime: '11:00 AM',
      status: 'upcoming',
      image: 'https://image.pollinations.ai/prompt/pg%20building%20exterior%20modern?width=400&height=300&nologo=true'
    },
    {
      id: 2,
      propertyName: 'Elite Co-Living Space',
      location: 'Electronic City, Bangalore',
      scheduledDate: '2024-02-10',
      scheduledTime: '03:00 PM',
      status: 'upcoming',
      image: 'https://image.pollinations.ai/prompt/coliving%20space%20modern%20lounge?width=400&height=300&nologo=true'
    },
    {
      id: 3,
      propertyName: 'Backpackers Hub',
      location: 'BTM Layout, Bangalore',
      scheduledDate: '2024-01-20',
      scheduledTime: '10:00 AM',
      status: 'completed',
      image: 'https://image.pollinations.ai/prompt/hostel%20common%20area%20backpackers?width=400&height=300&nologo=true'
    }
  ]);

  const [payments, setPayments] = useState([
    {
      id: 1,
      description: 'Monthly Rent - February 2024',
      propertyName: 'Sunshine Premium PG',
      amount: 8500,
      date: '2024-02-01',
      status: 'paid',
      method: 'UPI'
    },
    {
      id: 2,
      description: 'Security Deposit',
      propertyName: 'Sunshine Premium PG',
      amount: 17000,
      date: '2024-01-28',
      status: 'paid',
      method: 'Bank Transfer'
    },
    {
      id: 3,
      description: 'Monthly Rent - January 2024',
      propertyName: 'Urban Nest Hostel',
      amount: 12000,
      date: '2024-01-01',
      status: 'paid',
      method: 'Credit Card'
    },
    {
      id: 4,
      description: 'Monthly Rent - December 2023',
      propertyName: 'Urban Nest Hostel',
      amount: 12000,
      date: '2023-12-01',
      status: 'paid',
      method: 'UPI'
    }
  ]);

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: 'Home' },
    { id: 'visits', label: 'My Visits', icon: 'Calendar' },
    { id: 'payments', label: 'Payment History', icon: 'CreditCard' },
    { id: 'profile', label: 'Profile Settings', icon: 'User' }
  ];

  const handleCancelBooking = (booking) => {
    setSelectedBooking(booking);
    setShowCancelModal(true);
  };

  const confirmCancelBooking = () => {
    setBookings(bookings.map(b => 
      b.id === selectedBooking.id ? { ...b, status: 'cancelled' } : b
    ));
    setShowCancelModal(false);
    setSelectedBooking(null);
  };

  const handleCancelVisit = (visitId) => {
    setVisits(visits.map(v => 
      v.id === visitId ? { ...v, status: 'cancelled' } : v
    ));
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setUserData({ ...userData, ...profileForm });
    setShowEditProfile(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
      case 'upcoming':
        return 'bg-green-100 text-green-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'paid':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* User Overview */}
          <div className="bg-white rounded-3xl shadow-sm p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-20 h-20 bg-[#FF6A13] rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                {userData.avatar}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, {userData.name.split(' ')[0]}!</h1>
                <p className="text-gray-500 mt-1">Member since {userData.joinedDate}</p>
              </div>
              <div className="flex gap-4">
                <div className="text-center px-6 py-3 bg-[#FFF7F3] rounded-2xl">
                  <p className="text-2xl font-bold text-[#FF6A13]">{userData.totalBookings}</p>
                  <p className="text-sm text-gray-500">Total Bookings</p>
                </div>
                <div className="text-center px-6 py-3 bg-green-50 rounded-2xl">
                  <p className="text-2xl font-bold text-green-600">{userData.activeBookings}</p>
                  <p className="text-sm text-gray-500">Active</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-3xl shadow-sm mb-6 overflow-hidden">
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
              {/* Bookings Tab */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">My Bookings</h2>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                        {bookings.filter(b => b.status === 'active').length} Active
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                        {bookings.filter(b => b.status === 'completed').length} Completed
                      </span>
                    </div>
                  </div>

                  {bookings.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon name="Home" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings yet</h3>
                      <p className="text-gray-500">Start exploring PGs and hostels to make your first booking!</p>
                    </div>
                  ) : (
                    bookings.map((booking) => (
                      <div key={booking.id} className="border border-gray-100 rounded-2xl p-4 hover:border-gray-200 transition-all duration-300">
                        <div className="flex flex-col md:flex-row gap-4">
                          <img
                            src={booking.image}
                            alt={booking.propertyName}
                            className="w-full md:w-32 h-24 object-cover rounded-xl"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Property';
                            }}
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-gray-900">{booking.propertyName}</h3>
                                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                  <Icon name="MapPin" className="w-4 h-4" />
                                  {booking.location}
                                </p>
                              </div>
                              <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-3 text-sm">
                              <span className="flex items-center gap-1 text-gray-600">
                                <Icon name="BedDouble" className="w-4 h-4" />
                                {booking.roomType}
                              </span>
                              <span className="flex items-center gap-1 text-gray-600">
                                <Icon name="Calendar" className="w-4 h-4" />
                                Check-in: {formatDate(booking.checkIn)}
                              </span>
                              {booking.checkOut && (
                                <span className="flex items-center gap-1 text-gray-600">
                                  <Icon name="CalendarX" className="w-4 h-4" />
                                  Check-out: {formatDate(booking.checkOut)}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center justify-between mt-4">
                              <p className="text-lg font-bold text-gray-900">
                                ₹{booking.monthlyRent.toLocaleString()}<span className="text-sm font-normal text-gray-500">/month</span>
                              </p>
                              {booking.status === 'active' && (
                                <div className="flex gap-2">
                                  <button className="px-4 py-2 text-sm font-medium text-[#FF6A13] border border-[#FF6A13] rounded-xl hover:bg-[#FFF7F3] transition-all duration-300">
                                    View Details
                                  </button>
                                  <button
                                    onClick={() => handleCancelBooking(booking)}
                                    className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-xl hover:bg-red-50 transition-all duration-300"
                                  >
                                    Cancel Booking
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Visits Tab */}
              {activeTab === 'visits' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Scheduled Visits</h2>
                    <span className="px-3 py-1 bg-[#FFF7F3] text-[#FF6A13] text-sm rounded-full">
                      {visits.filter(v => v.status === 'upcoming').length} Upcoming
                    </span>
                  </div>

                  {visits.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon name="Calendar" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No visits scheduled</h3>
                      <p className="text-gray-500">Schedule a property visit to see it in person!</p>
                    </div>
                  ) : (
                    visits.map((visit) => (
                      <div key={visit.id} className="border border-gray-100 rounded-2xl p-4 hover:border-gray-200 transition-all duration-300">
                        <div className="flex flex-col md:flex-row gap-4">
                          <img
                            src={visit.image}
                            alt={visit.propertyName}
                            className="w-full md:w-32 h-24 object-cover rounded-xl"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Property';
                            }}
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-gray-900">{visit.propertyName}</h3>
                                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                  <Icon name="MapPin" className="w-4 h-4" />
                                  {visit.location}
                                </p>
                              </div>
                              <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(visit.status)}`}>
                                {visit.status}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 mt-3 text-sm">
                              <span className="flex items-center gap-1 text-gray-600">
                                <Icon name="Calendar" className="w-4 h-4" />
                                {formatDate(visit.scheduledDate)}
                              </span>
                              <span className="flex items-center gap-1 text-gray-600">
                                <Icon name="Clock" className="w-4 h-4" />
                                {visit.scheduledTime}
                              </span>
                            </div>
                            {visit.status === 'upcoming' && (
                              <div className="flex gap-2 mt-4">
                                <button className="px-4 py-2 text-sm font-medium text-[#FF6A13] border border-[#FF6A13] rounded-xl hover:bg-[#FFF7F3] transition-all duration-300">
                                  Reschedule
                                </button>
                                <button
                                  onClick={() => handleCancelVisit(visit.id)}
                                  className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-xl hover:bg-red-50 transition-all duration-300"
                                >
                                  Cancel Visit
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Payments Tab */}
              {activeTab === 'payments' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Payment History</h2>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300">
                      <Icon name="Download" className="w-4 h-4" />
                      Download All
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Description</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Method</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Amount</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payments.map((payment) => (
                          <tr key={payment.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4">
                              <p className="font-medium text-gray-900">{payment.description}</p>
                              <p className="text-sm text-gray-500">{payment.propertyName}</p>
                            </td>
                            <td className="py-4 px-4 text-gray-600">{formatDate(payment.date)}</td>
                            <td className="py-4 px-4 text-gray-600">{payment.method}</td>
                            <td className="py-4 px-4 font-semibold text-gray-900">₹{payment.amount.toLocaleString()}</td>
                            <td className="py-4 px-4">
                              <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(payment.status)}`}>
                                {payment.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <button className="text-[#FF6A13] hover:underline text-sm font-medium">
                                Receipt
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="max-w-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Profile Settings</h2>
                    {!showEditProfile && (
                      <button
                        onClick={() => setShowEditProfile(true)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#FF6A13] border border-[#FF6A13] rounded-xl hover:bg-[#FFF7F3] transition-all duration-300"
                      >
                        <Icon name="Pencil" className="w-4 h-4" />
                        Edit Profile
                      </button>
                    )}
                  </div>

                  {showEditProfile ? (
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                        <input
                          type="text"
                          value={profileForm.name}
                          onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                        <input
                          type="email"
                          value={profileForm.email}
                          onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          value={profileForm.phone}
                          onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                        />
                      </div>
                      <div className="flex gap-3 pt-4">
                        <button
                          type="submit"
                          className="px-6 py-3 bg-[#FF6A13] text-white font-medium rounded-xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
                        >
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowEditProfile(false);
                            setProfileForm({ name: userData.name, email: userData.email, phone: userData.phone });
                          }}
                          className="px-6 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 p-4 bg-[#F9FAFB] rounded-2xl">
                        <div className="w-16 h-16 bg-[#FF6A13] rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                          {userData.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{userData.name}</h3>
                          <p className="text-sm text-gray-500">Member since {userData.joinedDate}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl">
                          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                            <Icon name="Mail" className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium text-gray-900">{userData.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl">
                          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                            <Icon name="Phone" className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Phone</p>
                            <p className="font-medium text-gray-900">{userData.phone}</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-gray-100">
                        <h3 className="font-semibold text-gray-900 mb-4">Account Actions</h3>
                        <div className="space-y-3">
                          <button className="w-full flex items-center gap-3 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all duration-300 text-left">
                            <Icon name="Lock" className="w-5 h-5 text-gray-600" />
                            <span className="font-medium text-gray-700">Change Password</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all duration-300 text-left">
                            <Icon name="Bell" className="w-5 h-5 text-gray-600" />
                            <span className="font-medium text-gray-700">Notification Preferences</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-4 border border-red-100 rounded-xl hover:bg-red-50 transition-all duration-300 text-left">
                            <Icon name="LogOut" className="w-5 h-5 text-red-500" />
                            <span className="font-medium text-red-600">Sign Out</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Cancel Booking Modal */}
      {showCancelModal && selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl w-full max-w-md p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="AlertTriangle" className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cancel Booking?</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to cancel your booking at <strong>{selectedBooking.propertyName}</strong>? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
                >
                  Keep Booking
                </button>
                <button
                  onClick={confirmCancelBooking}
                  className="flex-1 px-4 py-3 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 active:scale-[0.98] transition-all duration-300"
                >
                  Yes, Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default UserDashboard;