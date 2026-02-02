import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [users, setUsers] = useState([
    { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', role: 'user', status: 'active', joinDate: '2024-01-15', bookings: 3 },
    { id: 2, name: 'Priya Patel', email: 'priya@gmail.com', role: 'user', status: 'active', joinDate: '2024-01-20', bookings: 1 },
    { id: 3, name: 'Suresh Kumar', email: 'suresh@gmail.com', role: 'owner', status: 'active', joinDate: '2023-12-10', bookings: 0 },
    { id: 4, name: 'Amit Singh', email: 'amit@gmail.com', role: 'owner', status: 'suspended', joinDate: '2023-11-05', bookings: 0 },
    { id: 5, name: 'Neha Reddy', email: 'neha@gmail.com', role: 'user', status: 'active', joinDate: '2024-02-01', bookings: 2 }
  ]);

  const [properties, setProperties] = useState([
    { id: 1, name: 'Sunshine Premium PG', owner: 'Suresh Kumar', location: 'Koramangala, Bangalore', type: 'PG', status: 'verified', beds: 45, rating: 4.7, revenue: 342000 },
    { id: 2, name: 'Urban Nest Hostel', owner: 'Amit Singh', location: 'HSR Layout, Bangalore', type: 'Hostel', status: 'pending', beds: 60, rating: 0, revenue: 0 },
    { id: 3, name: 'Green Valley PG', owner: 'Suresh Kumar', location: 'Whitefield, Bangalore', type: 'PG', status: 'verified', beds: 30, rating: 4.2, revenue: 156000 },
    { id: 4, name: 'Metro Stay', owner: 'Kavita Nair', location: 'Indiranagar, Bangalore', type: 'PG', status: 'rejected', beds: 25, rating: 0, revenue: 0 },
    { id: 5, name: 'Elite Co-Living', owner: 'Rajan Mehta', location: 'Electronic City, Bangalore', type: 'Co-Living', status: 'pending', beds: 80, rating: 0, revenue: 0 }
  ]);

  const [bookings, setBookings] = useState([
    { id: 1, guest: 'Rahul Sharma', property: 'Sunshine Premium PG', checkIn: '2024-02-01', amount: 8500, status: 'active', paymentStatus: 'paid' },
    { id: 2, guest: 'Priya Patel', property: 'Green Valley PG', checkIn: '2024-02-15', amount: 6500, status: 'confirmed', paymentStatus: 'paid' },
    { id: 3, guest: 'Neha Reddy', property: 'Sunshine Premium PG', checkIn: '2024-01-20', amount: 12000, status: 'completed', paymentStatus: 'paid' },
    { id: 4, guest: 'Vikram Singh', property: 'Urban Nest Hostel', checkIn: '2024-02-20', amount: 5500, status: 'cancelled', paymentStatus: 'refund_pending' },
    { id: 5, guest: 'Karthik M', property: 'Green Valley PG', checkIn: '2024-03-01', amount: 6500, status: 'pending', paymentStatus: 'pending' }
  ]);

  const [payments, setPayments] = useState([
    { id: 1, type: 'booking', user: 'Rahul Sharma', amount: 8500, date: '2024-02-01', status: 'completed', method: 'UPI' },
    { id: 2, type: 'payout', user: 'Suresh Kumar', amount: 298000, date: '2024-02-05', status: 'completed', method: 'Bank Transfer' },
    { id: 3, type: 'booking', user: 'Priya Patel', amount: 6500, date: '2024-02-10', status: 'completed', method: 'Credit Card' },
    { id: 4, type: 'refund', user: 'Vikram Singh', amount: 5500, date: '2024-02-12', status: 'pending', method: 'UPI' },
    { id: 5, type: 'payout', user: 'Amit Singh', amount: 156000, date: '2024-02-05', status: 'on_hold', method: 'Bank Transfer' }
  ]);

  const [reviews, setReviews] = useState([
    { id: 1, guest: 'Rahul Sharma', property: 'Sunshine Premium PG', rating: 5, comment: 'Excellent stay! Highly recommended.', date: '2024-02-05', status: 'approved' },
    { id: 2, guest: 'Neha Reddy', property: 'Green Valley PG', rating: 4, comment: 'Good place, could improve food quality.', date: '2024-02-08', status: 'pending' },
    { id: 3, guest: 'Anonymous', property: 'Sunshine Premium PG', rating: 2, comment: 'Terrible experience. Staff was rude. DO NOT BOOK!', date: '2024-02-10', status: 'flagged' },
    { id: 4, guest: 'Priya Patel', property: 'Urban Nest Hostel', rating: 4, comment: 'Nice hostel with good amenities.', date: '2024-02-12', status: 'approved' }
  ]);

  const analytics = {
    totalUsers: 1250,
    totalOwners: 85,
    totalProperties: 156,
    verifiedProperties: 124,
    totalBookings: 3420,
    activeBookings: 890,
    totalRevenue: 15600000,
    monthlyRevenue: 1850000,
    platformFee: 185000,
    pendingPayouts: 450000,
    userGrowth: 18,
    bookingGrowth: 24,
    revenueGrowth: 32
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'users', label: 'Users', icon: 'Users' },
    { id: 'properties', label: 'Properties', icon: 'Building2' },
    { id: 'bookings', label: 'Bookings', icon: 'CalendarCheck' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' },
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-700',
      verified: 'bg-green-100 text-green-700',
      approved: 'bg-green-100 text-green-700',
      completed: 'bg-green-100 text-green-700',
      paid: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      refund_pending: 'bg-yellow-100 text-yellow-700',
      on_hold: 'bg-yellow-100 text-yellow-700',
      confirmed: 'bg-blue-100 text-blue-700',
      suspended: 'bg-red-100 text-red-700',
      rejected: 'bg-red-100 text-red-700',
      cancelled: 'bg-red-100 text-red-700',
      flagged: 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const handleVerifyProperty = (property) => {
    setSelectedItem(property);
    setShowVerifyModal(true);
  };

  const confirmVerifyProperty = () => {
    // TODO: connect API endpoint /api/admin/properties/:id/verify [PUT]
    setProperties(properties.map(p =>
      p.id === selectedItem.id ? { ...p, status: 'verified' } : p
    ));
    setShowVerifyModal(false);
    setSelectedItem(null);
  };

  const handleRejectProperty = (propertyId) => {
    setProperties(properties.map(p =>
      p.id === propertyId ? { ...p, status: 'rejected' } : p
    ));
  };

  const handleUserAction = (userId, action) => {
    setUsers(users.map(u =>
      u.id === userId ? { ...u, status: action === 'suspend' ? 'suspended' : 'active' } : u
    ));
  };

  const handleProcessRefund = (payment) => {
    setSelectedItem(payment);
    setShowRefundModal(true);
  };

  const confirmRefund = () => {
    setPayments(payments.map(p =>
      p.id === selectedItem.id ? { ...p, status: 'completed' } : p
    ));
    setShowRefundModal(false);
    setSelectedItem(null);
  };

  const handleReviewAction = (reviewId, action) => {
    setReviews(reviews.map(r =>
      r.id === reviewId ? { ...r, status: action } : r
    ));
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredProperties = properties.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.owner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Admin Header */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-6 md:p-8 mb-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#FF6A13] rounded-xl flex items-center justify-center">
                    <Icon name="Shield" className="w-6 h-6" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
                </div>
                <p className="text-gray-400">Manage platform operations and monitor performance</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Icon name="Search" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-400 focus:outline-none focus:border-[#FF6A13] transition-all duration-300 w-64"
                  />
                </div>
                <button className="p-2.5 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
                  <Icon name="Bell" className="w-5 h-5" />
                </button>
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
                  className={`flex items-center gap-2 px-5 py-4 font-medium whitespace-nowrap transition-all duration-300 border-b-2 ${
                    activeTab === tab.id
                      ? 'text-[#FF6A13] border-[#FF6A13] bg-[#FFF7F3]'
                      : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon name={tab.icon} className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">Platform Overview</h2>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white">
                      <div className="flex items-center justify-between mb-3">
                        <Icon name="Users" className="w-8 h-8 opacity-80" />
                        <span className="text-green-200 text-sm flex items-center gap-1">
                          <Icon name="TrendingUp" className="w-4 h-4" />
                          +{analytics.userGrowth}%
                        </span>
                      </div>
                      <p className="text-2xl font-bold">{analytics.totalUsers.toLocaleString()}</p>
                      <p className="text-blue-200 text-sm">Total Users</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-5 text-white">
                      <div className="flex items-center justify-between mb-3">
                        <Icon name="Building2" className="w-8 h-8 opacity-80" />
                        <span className="text-sm opacity-80">{analytics.verifiedProperties} verified</span>
                      </div>
                      <p className="text-2xl font-bold">{analytics.totalProperties}</p>
                      <p className="text-purple-200 text-sm">Properties</p>
                    </div>

                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white">
                      <div className="flex items-center justify-between mb-3">
                        <Icon name="CalendarCheck" className="w-8 h-8 opacity-80" />
                        <span className="text-green-200 text-sm flex items-center gap-1">
                          <Icon name="TrendingUp" className="w-4 h-4" />
                          +{analytics.bookingGrowth}%
                        </span>
                      </div>
                      <p className="text-2xl font-bold">{analytics.totalBookings.toLocaleString()}</p>
                      <p className="text-green-200 text-sm">Total Bookings</p>
                    </div>

                    <div className="bg-gradient-to-br from-[#FF6A13] to-[#FF8A3D] rounded-2xl p-5 text-white">
                      <div className="flex items-center justify-between mb-3">
                        <Icon name="IndianRupee" className="w-8 h-8 opacity-80" />
                        <span className="text-orange-200 text-sm flex items-center gap-1">
                          <Icon name="TrendingUp" className="w-4 h-4" />
                          +{analytics.revenueGrowth}%
                        </span>
                      </div>
                      <p className="text-2xl font-bold">{formatCurrency(analytics.totalRevenue)}</p>
                      <p className="text-orange-200 text-sm">Total Revenue</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#F9FAFB] rounded-2xl p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                          <Icon name="Wallet" className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Monthly Revenue</p>
                          <p className="text-xl font-bold text-gray-900">{formatCurrency(analytics.monthlyRevenue)}</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 rounded-full h-2" style={{ width: '75%' }} />
                      </div>
                    </div>

                    <div className="bg-[#F9FAFB] rounded-2xl p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                          <Icon name="BadgeCheck" className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Platform Fee Earned</p>
                          <p className="text-xl font-bold text-gray-900">{formatCurrency(analytics.platformFee)}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">10% of all transactions</p>
                    </div>

                    <div className="bg-[#F9FAFB] rounded-2xl p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                          <Icon name="Clock" className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Pending Payouts</p>
                          <p className="text-xl font-bold text-gray-900">{formatCurrency(analytics.pendingPayouts)}</p>
                        </div>
                      </div>
                      <p className="text-sm text-yellow-600">Action required</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Pending Verifications</h3>
                      <div className="space-y-3">
                        {properties.filter(p => p.status === 'pending').slice(0, 3).map((property) => (
                          <div key={property.id} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-xl">
                            <div>
                              <p className="font-medium text-gray-900">{property.name}</p>
                              <p className="text-sm text-gray-500">by {property.owner}</p>
                            </div>
                            <button
                              onClick={() => handleVerifyProperty(property)}
                              className="px-4 py-2 bg-[#FF6A13] text-white text-sm font-medium rounded-xl hover:bg-[#E55A03] transition-all duration-300"
                            >
                              Review
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-4 bg-[#F9FAFB] rounded-xl">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Icon name="UserPlus" className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">New user registered</p>
                            <p className="text-sm text-gray-500">Neha Reddy joined as user</p>
                          </div>
                          <span className="text-xs text-gray-400 ml-auto">2h ago</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-[#F9FAFB] rounded-xl">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Icon name="Home" className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">New property listed</p>
                            <p className="text-sm text-gray-500">Elite Co-Living awaiting approval</p>
                          </div>
                          <span className="text-xs text-gray-400 ml-auto">5h ago</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-[#F9FAFB] rounded-xl">
                          <div className="w-10 h-10 bg-[#FFF7F3] rounded-full flex items-center justify-center">
                            <Icon name="CreditCard" className="w-5 h-5 text-[#FF6A13]" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Payment processed</p>
                            <p className="text-sm text-gray-500">₹8,500 from Rahul Sharma</p>
                          </div>
                          <span className="text-xs text-gray-400 ml-auto">1d ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Users Tab */}
              {activeTab === 'users' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">User Management</h2>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                        {users.filter(u => u.status === 'active').length} Active
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                        {users.filter(u => u.role === 'owner').length} Owners
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">User</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Role</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Joined</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Bookings</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#FF6A13] text-white rounded-full flex items-center justify-center font-bold">
                                  {user.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-medium text-gray-900">{user.name}</p>
                                  <p className="text-sm text-gray-500">{user.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${user.role === 'owner' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-600">
                              {new Date(user.joinDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                            <td className="py-4 px-4 text-gray-600">{user.bookings}</td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(user.status)}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-2">
                                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors duration-300">
                                  <Icon name="Eye" className="w-4 h-4" />
                                </button>
                                {user.status === 'active' ? (
                                  <button
                                    onClick={() => handleUserAction(user.id, 'suspend')}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-300"
                                  >
                                    <Icon name="Ban" className="w-4 h-4" />
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handleUserAction(user.id, 'activate')}
                                    className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors duration-300"
                                  >
                                    <Icon name="CheckCircle" className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Properties Tab */}
              {activeTab === 'properties' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Property Management</h2>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                        {properties.filter(p => p.status === 'verified').length} Verified
                      </span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                        {properties.filter(p => p.status === 'pending').length} Pending
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Property</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Owner</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Type</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Beds</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Revenue</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProperties.map((property) => (
                          <tr key={property.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4">
                              <div>
                                <p className="font-medium text-gray-900">{property.name}</p>
                                <p className="text-sm text-gray-500">{property.location}</p>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-gray-600">{property.owner}</td>
                            <td className="py-4 px-4">
                              <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                                {property.type}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-600">{property.beds}</td>
                            <td className="py-4 px-4 font-medium text-gray-900">{formatCurrency(property.revenue)}</td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(property.status)}`}>
                                {property.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-2">
                                {property.status === 'pending' && (
                                  <>
                                    <button
                                      onClick={() => handleVerifyProperty(property)}
                                      className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors duration-300"
                                      title="Verify"
                                    >
                                      <Icon name="BadgeCheck" className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleRejectProperty(property.id)}
                                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-300"
                                      title="Reject"
                                    >
                                      <Icon name="XCircle" className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors duration-300">
                                  <Icon name="Eye" className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Bookings Tab */}
              {activeTab === 'bookings' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Booking Management</h2>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                        {bookings.filter(b => b.status === 'active').length} Active
                      </span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                        {bookings.filter(b => b.status === 'pending').length} Pending
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Guest</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Property</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Check-in</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Amount</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Payment</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking) => (
                          <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4 font-medium text-gray-900">{booking.guest}</td>
                            <td className="py-4 px-4 text-gray-600">{booking.property}</td>
                            <td className="py-4 px-4 text-gray-600">
                              {new Date(booking.checkIn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            </td>
                            <td className="py-4 px-4 font-medium text-gray-900">{formatCurrency(booking.amount)}</td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(booking.paymentStatus)}`}>
                                {booking.paymentStatus.replace('_', ' ')}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Payments Tab */}
              {activeTab === 'payments' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Payment Management</h2>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300">
                      <Icon name="Download" className="w-4 h-4" />
                      Export
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Type</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">User</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Amount</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Method</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payments.map((payment) => (
                          <tr key={payment.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-300">
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                                payment.type === 'booking' ? 'bg-blue-100 text-blue-700' :
                                payment.type === 'payout' ? 'bg-green-100 text-green-700' :
                                'bg-yellow-100 text-yellow-700'
                              }`}>
                                {payment.type}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-medium text-gray-900">{payment.user}</td>
                            <td className="py-4 px-4 font-medium text-gray-900">{formatCurrency(payment.amount)}</td>
                            <td className="py-4 px-4 text-gray-600">{payment.method}</td>
                            <td className="py-4 px-4 text-gray-600">
                              {new Date(payment.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(payment.status)}`}>
                                {payment.status.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              {payment.type === 'refund' && payment.status === 'pending' && (
                                <button
                                  onClick={() => handleProcessRefund(payment)}
                                  className="px-3 py-1.5 bg-[#FF6A13] text-white text-sm font-medium rounded-lg hover:bg-[#E55A03] transition-all duration-300"
                                >
                                  Process
                                </button>
                              )}
                              {payment.type === 'payout' && payment.status === 'on_hold' && (
                                <button className="px-3 py-1.5 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-all duration-300">
                                  Release
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Review Moderation</h2>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                        {reviews.filter(r => r.status === 'pending').length} Pending
                      </span>
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full">
                        {reviews.filter(r => r.status === 'flagged').length} Flagged
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border border-gray-100 rounded-2xl p-5 hover:border-gray-200 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <p className="font-medium text-gray-900">{review.guest}</p>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Icon
                                    key={star}
                                    name="Star"
                                    className={`w-4 h-4 ${star <= review.rating ? 'text-[#FF6A13] fill-[#FF6A13]' : 'text-gray-300'}`}
                                  />
                                ))}
                              </div>
                              <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${getStatusColor(review.status)}`}>
                                {review.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-2">{review.property}</p>
                            <p className="text-gray-700">{review.comment}</p>
                            <p className="text-xs text-gray-400 mt-2">{new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                          </div>
                          {(review.status === 'pending' || review.status === 'flagged') && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleReviewAction(review.id, 'approved')}
                                className="px-4 py-2 bg-green-100 text-green-600 text-sm font-medium rounded-xl hover:bg-green-200 transition-colors duration-300"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleReviewAction(review.id, 'rejected')}
                                className="px-4 py-2 bg-red-100 text-red-500 text-sm font-medium rounded-xl hover:bg-red-200 transition-colors duration-300"
                              >
                                Remove
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="max-w-2xl">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Settings</h2>

                  <div className="space-y-6">
                    <div className="p-5 bg-[#F9FAFB] rounded-2xl">
                      <h3 className="font-semibold text-gray-900 mb-4">Commission Settings</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Platform Fee (%)</label>
                          <input
                            type="number"
                            defaultValue="10"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Payout Schedule</label>
                          <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300">
                            <option>Monthly (5th of each month)</option>
                            <option>Bi-weekly</option>
                            <option>Weekly</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 bg-[#F9FAFB] rounded-2xl">
                      <h3 className="font-semibold text-gray-900 mb-4">Verification Settings</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between p-3 bg-white rounded-xl cursor-pointer">
                          <span className="text-gray-700">Auto-approve verified owners</span>
                          <input type="checkbox" className="w-5 h-5 text-[#FF6A13] rounded focus:ring-[#FF6A13]" />
                        </label>
                        <label className="flex items-center justify-between p-3 bg-white rounded-xl cursor-pointer">
                          <span className="text-gray-700">Require document verification</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 text-[#FF6A13] rounded focus:ring-[#FF6A13]" />
                        </label>
                        <label className="flex items-center justify-between p-3 bg-white rounded-xl cursor-pointer">
                          <span className="text-gray-700">Enable photo verification</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 text-[#FF6A13] rounded focus:ring-[#FF6A13]" />
                        </label>
                      </div>
                    </div>

                    <div className="p-5 bg-[#F9FAFB] rounded-2xl">
                      <h3 className="font-semibold text-gray-900 mb-4">Notification Settings</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between p-3 bg-white rounded-xl cursor-pointer">
                          <span className="text-gray-700">Email notifications for new bookings</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 text-[#FF6A13] rounded focus:ring-[#FF6A13]" />
                        </label>
                        <label className="flex items-center justify-between p-3 bg-white rounded-xl cursor-pointer">
                          <span className="text-gray-700">SMS alerts for urgent issues</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 text-[#FF6A13] rounded focus:ring-[#FF6A13]" />
                        </label>
                      </div>
                    </div>

                    <button className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300">
                      Save Settings
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Verify Property Modal */}
      {showVerifyModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl w-full max-w-md p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="BadgeCheck" className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Verify Property</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to verify <strong>{selectedItem.name}</strong>? This will add a verified badge to the listing.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowVerifyModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmVerifyProperty}
                  className="flex-1 px-4 py-3 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 active:scale-[0.98] transition-all duration-300"
                >
                  Verify Property
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Refund Modal */}
      {showRefundModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl w-full max-w-md p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="RefreshCw" className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Process Refund</h3>
              <p className="text-gray-600 mb-2">
                Process refund of <strong>{formatCurrency(selectedItem.amount)}</strong> to <strong>{selectedItem.user}</strong>?
              </p>
              <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowRefundModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmRefund}
                  className="flex-1 px-4 py-3 bg-[#FF6A13] text-white font-medium rounded-xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
                >
                  Process Refund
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

export default AdminDashboard;