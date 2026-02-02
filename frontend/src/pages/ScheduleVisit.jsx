import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const ScheduleVisit = () => {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [property, setProperty] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const mockProperty = {
    id: 1,
    name: 'Sunshine Premium PG',
    location: 'Koramangala, Bangalore',
    fullAddress: '123, 5th Cross, Koramangala 4th Block, Bangalore - 560034',
    type: 'PG',
    priceRange: '₹6,500 - ₹12,000',
    rating: 4.7,
    reviewCount: 128,
    verified: true,
    image: 'https://image.pollinations.ai/prompt/modern%20pg%20building%20exterior%20india%20bangalore?width=600&height=400&nologo=true',
    amenities: ['WiFi', 'AC', 'Food', 'Laundry'],
    owner: {
      name: 'Mr. Suresh Kumar',
      responseTime: 'Usually responds within 1 hour'
    }
  };

  const timeSlots = [
    { id: 1, time: '09:00 AM', available: true },
    { id: 2, time: '10:00 AM', available: true },
    { id: 3, time: '11:00 AM', available: true },
    { id: 4, time: '12:00 PM', available: false },
    { id: 5, time: '02:00 PM', available: true },
    { id: 6, time: '03:00 PM', available: true },
    { id: 7, time: '04:00 PM', available: true },
    { id: 8, time: '05:00 PM', available: true },
    { id: 9, time: '06:00 PM', available: false }
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/properties/:id [GET]
    const fetchProperty = async () => {
      setLoading(true);
      setTimeout(() => {
        setProperty(mockProperty);
        setLoading(false);
      }, 500);
    };
    fetchProperty();
  }, [propertyId]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    return { daysInMonth, startingDay };
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentMonth);

  const isDateSelectable = (day) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return checkDate >= today && checkDate <= maxDate;
  };

  const isDateSelected = (day) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === currentMonth.getMonth() &&
      selectedDate.getFullYear() === currentMonth.getFullYear()
    );
  };

  const handleDateSelect = (day) => {
    if (isDateSelectable(day)) {
      setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
      setSelectedTime(null);
    }
  };

  const handlePrevMonth = () => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1);
    const today = new Date();
    if (newMonth.getMonth() >= today.getMonth() && newMonth.getFullYear() >= today.getFullYear()) {
      setCurrentMonth(newMonth);
    }
  };

  const handleNextMonth = () => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1);
    const maxMonth = new Date();
    maxMonth.setMonth(maxMonth.getMonth() + 1);
    if (newMonth <= maxMonth) {
      setCurrentMonth(newMonth);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!contactInfo.name.trim()) newErrors.name = 'Name is required';
    if (!contactInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(contactInfo.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!contactInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!selectedDate) newErrors.date = 'Please select a date';
    if (!selectedTime) newErrors.time = 'Please select a time slot';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    // TODO: connect API endpoint /api/visits/schedule [POST]
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9FAFB]">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-[#FF6A13] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#F9FAFB]">
        <Header />
        <main className="pt-24 pb-12 px-4">
          <div className="max-w-lg mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-sm p-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="CheckCircle" className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-3">Visit Scheduled!</h1>
              <p className="text-gray-600 mb-6">
                Your visit to <strong>{property.name}</strong> has been successfully scheduled.
              </p>
              <div className="bg-[#F9FAFB] rounded-2xl p-4 mb-6 text-left">
                <div className="flex items-center gap-3 mb-3">
                  <Icon name="Calendar" className="w-5 h-5 text-[#FF6A13]" />
                  <span className="text-gray-900 font-medium">{formatDate(selectedDate)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="Clock" className="w-5 h-5 text-[#FF6A13]" />
                  <span className="text-gray-900 font-medium">{selectedTime}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                A confirmation has been sent to <strong>{contactInfo.email}</strong>. The property owner will contact you shortly.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => navigate(`/property/${propertyId}`)}
                  className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
                >
                  Back to Property
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300"
                >
                  Go to Dashboard
                </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Header />

      <main className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-[#FF6A13] transition-colors duration-300"
            >
              <Icon name="ArrowLeft" className="w-5 h-5" />
              Back to Property
            </button>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Schedule a Visit</h1>
          <p className="text-gray-600 mb-8">Book a free property visit to see it in person</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Property Summary */}
              <div className="bg-white rounded-3xl shadow-sm p-5">
                <div className="flex gap-4">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-2xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/e2e8f0/64748b?text=Property';
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h2 className="font-semibold text-gray-900">{property.name}</h2>
                          {property.verified && (
                            <span className="flex items-center gap-1 px-2 py-0.5 bg-[#FF6A13] text-white text-xs rounded-full">
                              <Icon name="BadgeCheck" className="w-3 h-3" />
                              Verified
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Icon name="MapPin" className="w-4 h-4" />
                          {property.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1">
                        <Icon name="Star" className="w-4 h-4 text-[#FF6A13] fill-[#FF6A13]" />
                        <span className="text-sm font-medium">{property.rating}</span>
                        <span className="text-sm text-gray-500">({property.reviewCount})</span>
                      </div>
                      <span className="text-sm text-gray-500">{property.type}</span>
                      <span className="text-sm font-medium text-[#FF6A13]">{property.priceRange}/mo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Date Selection */}
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="Calendar" className="w-5 h-5 text-[#FF6A13]" />
                  Select Date
                </h3>
                {errors.date && (
                  <p className="text-red-500 text-sm mb-3 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-4 h-4" />
                    {errors.date}
                  </p>
                )}

                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={handlePrevMonth}
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300"
                  >
                    <Icon name="ChevronLeft" className="w-5 h-5 text-gray-600" />
                  </button>
                  <h4 className="font-medium text-gray-900">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </h4>
                  <button
                    onClick={handleNextMonth}
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300"
                  >
                    <Icon name="ChevronRight" className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2">
                  {dayNames.map((day) => (
                    <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: startingDay }).map((_, index) => (
                    <div key={`empty-${index}`} className="aspect-square" />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const selectable = isDateSelectable(day);
                    const selected = isDateSelected(day);
                    return (
                      <button
                        key={day}
                        onClick={() => handleDateSelect(day)}
                        disabled={!selectable}
                        className={`aspect-square rounded-xl text-sm font-medium transition-all duration-300 ${
                          selected
                            ? 'bg-[#FF6A13] text-white'
                            : selectable
                            ? 'hover:bg-[#FFF7F3] text-gray-900'
                            : 'text-gray-300 cursor-not-allowed'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Selection */}
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="Clock" className="w-5 h-5 text-[#FF6A13]" />
                  Select Time
                </h3>
                {errors.time && (
                  <p className="text-red-500 text-sm mb-3 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-4 h-4" />
                    {errors.time}
                  </p>
                )}

                {!selectedDate ? (
                  <p className="text-gray-500 text-center py-8">Please select a date first</p>
                ) : (
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        disabled={!slot.available}
                        className={`py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                          selectedTime === slot.time
                            ? 'bg-[#FF6A13] text-white'
                            : slot.available
                            ? 'bg-[#F9FAFB] text-gray-700 hover:bg-[#FFF7F3] hover:text-[#FF6A13]'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed line-through'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Contact Info */}
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="User" className="w-5 h-5 text-[#FF6A13]" />
                  Contact Information
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={contactInfo.name}
                      onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <Icon name="AlertCircle" className="w-4 h-4" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${
                        errors.phone ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <Icon name="AlertCircle" className="w-4 h-4" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${
                        errors.email ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <Icon name="AlertCircle" className="w-4 h-4" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message (Optional)</label>
                    <textarea
                      value={contactInfo.message}
                      onChange={(e) => setContactInfo({ ...contactInfo, message: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 resize-none"
                      placeholder="Any specific requirements or questions?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Scheduling...
                      </>
                    ) : (
                      <>
                        <Icon name="Calendar" className="w-5 h-5" />
                        Schedule Visit
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Visit Summary */}
                <div className="bg-white rounded-3xl shadow-sm p-5">
                  <h3 className="font-semibold text-gray-900 mb-4">Visit Summary</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-[#F9FAFB] rounded-xl">
                      <Icon name="Calendar" className="w-5 h-5 text-[#FF6A13] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-medium text-gray-900">
                          {selectedDate ? formatDate(selectedDate) : 'Not selected'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#F9FAFB] rounded-xl">
                      <Icon name="Clock" className="w-5 h-5 text-[#FF6A13] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Time</p>
                        <p className="font-medium text-gray-900">
                          {selectedTime || 'Not selected'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#F9FAFB] rounded-xl">
                      <Icon name="MapPin" className="w-5 h-5 text-[#FF6A13] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium text-gray-900">{property.fullAddress}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <Icon name="CheckCircle" className="w-4 h-4" />
                      <span>Free visit - No charges</span>
                    </div>
                  </div>
                </div>

                {/* Owner Info */}
                <div className="bg-white rounded-3xl shadow-sm p-5">
                  <h3 className="font-semibold text-gray-900 mb-4">Property Owner</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <Icon name="User" className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{property.owner.name}</p>
                      <p className="text-xs text-gray-500">{property.owner.responseTime}</p>
                    </div>
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-[#FFF7F3] rounded-3xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Icon name="Lightbulb" className="w-5 h-5 text-[#FF6A13]" />
                    Visit Tips
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <Icon name="Check" className="w-4 h-4 text-[#FF6A13] mt-0.5" />
                      Arrive 5-10 minutes early
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="Check" className="w-4 h-4 text-[#FF6A13] mt-0.5" />
                      Check all amenities mentioned
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="Check" className="w-4 h-4 text-[#FF6A13] mt-0.5" />
                      Ask about house rules
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="Check" className="w-4 h-4 text-[#FF6A13] mt-0.5" />
                      Verify rent and deposit terms
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ScheduleVisit;