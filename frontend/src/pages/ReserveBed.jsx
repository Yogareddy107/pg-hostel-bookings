import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const ReserveBed = () => {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [property, setProperty] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedBed, setSelectedBed] = useState(null);
  const [moveInDate, setMoveInDate] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const [userInfo, setUserInfo] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gmail.com',
    phone: '+91 98765 43210'
  });

  const mockProperty = {
    id: 1,
    name: 'Sunshine Premium PG',
    location: 'Koramangala, Bangalore',
    fullAddress: '123, 5th Cross, Koramangala 4th Block, Bangalore - 560034',
    type: 'PG',
    verified: true,
    rating: 4.7,
    image: 'https://image.pollinations.ai/prompt/modern%20pg%20accommodation%20building%20exterior%20bangalore%20india?width=600&height=400&nologo=true',
    tokenAmount: 2000,
    roomTypes: [
      {
        id: 1,
        name: 'Single Occupancy',
        description: 'Private room with attached bathroom',
        price: 12000,
        deposit: 24000,
        features: ['Private Room', 'Attached Bathroom', 'AC', 'Study Table', 'Wardrobe'],
        image: 'https://image.pollinations.ai/prompt/pg%20single%20room%20private%20modern%20furniture?width=400&height=300&nologo=true',
        beds: [
          { id: 'S1', number: 'Room 101', available: true },
          { id: 'S2', number: 'Room 102', available: false },
          { id: 'S3', number: 'Room 103', available: true },
          { id: 'S4', number: 'Room 105', available: true }
        ]
      },
      {
        id: 2,
        name: 'Double Sharing',
        description: '2-bed room with common bathroom',
        price: 8500,
        deposit: 17000,
        features: ['Shared Room', 'Common Bathroom', 'AC', 'Study Table', 'Wardrobe'],
        image: 'https://image.pollinations.ai/prompt/pg%20double%20sharing%20room%20two%20beds?width=400&height=300&nologo=true',
        beds: [
          { id: 'D1', number: 'Room 201 - Bed A', available: true },
          { id: 'D2', number: 'Room 201 - Bed B', available: true },
          { id: 'D3', number: 'Room 202 - Bed A', available: false },
          { id: 'D4', number: 'Room 202 - Bed B', available: true },
          { id: 'D5', number: 'Room 203 - Bed A', available: true },
          { id: 'D6', number: 'Room 203 - Bed B', available: false }
        ]
      },
      {
        id: 3,
        name: 'Triple Sharing',
        description: '3-bed room, budget-friendly option',
        price: 6500,
        deposit: 13000,
        features: ['Shared Room', 'Common Bathroom', 'Fan', 'Wardrobe'],
        image: 'https://image.pollinations.ai/prompt/pg%20triple%20sharing%20room%20three%20beds%20hostel?width=400&height=300&nologo=true',
        beds: [
          { id: 'T1', number: 'Room 301 - Bed A', available: true },
          { id: 'T2', number: 'Room 301 - Bed B', available: true },
          { id: 'T3', number: 'Room 301 - Bed C', available: true },
          { id: 'T4', number: 'Room 302 - Bed A', available: false },
          { id: 'T5', number: 'Room 302 - Bed B', available: true }
        ]
      }
    ]
  };

  const steps = [
    { id: 1, title: 'Room Type', icon: 'Home' },
    { id: 2, title: 'Select Bed', icon: 'BedDouble' },
    { id: 3, title: 'Payment', icon: 'CreditCard' },
    { id: 4, title: 'Confirmation', icon: 'CheckCircle' }
  ];

  useEffect(() => {
    // TODO: connect API endpoint to fetch property details
    const fetchProperty = async () => {
      setLoading(true);
      setTimeout(() => {
        setProperty(mockProperty);
        setLoading(false);
      }, 500);
    };
    fetchProperty();
  }, [propertyId]);

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
    setSelectedBed(null);
  };

  const handleBedSelect = (bed) => {
    if (bed.available) {
      setSelectedBed(bed);
    }
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedRoom !== null;
      case 2:
        return selectedBed !== null && moveInDate !== '';
      case 3:
        return agreedToTerms;
      default:
        return true;
    }
  };

  const handlePayment = async () => {
    setProcessing(true);
    
    // TODO: connect API endpoint /api/payments/create-order [POST]
    // TODO: connect API endpoint /api/bookings/create [POST]
    
    // Simulating Razorpay payment flow
    setTimeout(() => {
      const generatedBookingId = 'BK' + Date.now().toString().slice(-8);
      setBookingId(generatedBookingId);
      setProcessing(false);
      setPaymentSuccess(true);
      setCurrentStep(4);
    }, 2000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 2);
    return maxDate.toISOString().split('T')[0];
  };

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

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Header />

      <main className="pt-24 pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#FF6A13] transition-colors duration-300 mb-6"
          >
            <Icon name="ArrowLeft" className="w-5 h-5" />
            Back to Property
          </button>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Reserve Your Bed</h1>
            <p className="text-gray-600 mt-1">Complete your booking at {property.name}</p>
          </div>

          {/* Progress Steps */}
          <div className="bg-white rounded-3xl shadow-sm p-4 md:p-6 mb-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        currentStep >= step.id
                          ? 'bg-[#FF6A13] text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {currentStep > step.id ? (
                        <Icon name="Check" className="w-5 h-5 md:w-6 md:h-6" />
                      ) : (
                        <Icon name={step.icon} className="w-5 h-5 md:w-6 md:h-6" />
                      )}
                    </div>
                    <span
                      className={`text-xs md:text-sm mt-2 font-medium ${
                        currentStep >= step.id ? 'text-[#FF6A13]' : 'text-gray-400'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-8 md:w-16 lg:w-24 h-1 mx-2 rounded-full transition-all duration-300 ${
                        currentStep > step.id ? 'bg-[#FF6A13]' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Room Selection */}
              {currentStep === 1 && (
                <div className="bg-white rounded-3xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Icon name="Home" className="w-6 h-6 text-[#FF6A13]" />
                    Select Room Type
                  </h2>

                  <div className="space-y-4">
                    {property.roomTypes.map((room) => {
                      const availableBeds = room.beds.filter((b) => b.available).length;
                      return (
                        <div
                          key={room.id}
                          onClick={() => handleRoomSelect(room)}
                          className={`border-2 rounded-2xl p-4 cursor-pointer transition-all duration-300 ${
                            selectedRoom?.id === room.id
                              ? 'border-[#FF6A13] bg-[#FFF7F3]'
                              : 'border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <div className="flex flex-col md:flex-row gap-4">
                            <img
                              src={room.image}
                              alt={room.name}
                              className="w-full md:w-32 h-24 object-cover rounded-xl"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Room';
                              }}
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-semibold text-gray-900">{room.name}</h3>
                                  <p className="text-sm text-gray-500 mt-1">{room.description}</p>
                                </div>
                                <div
                                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                    selectedRoom?.id === room.id
                                      ? 'border-[#FF6A13] bg-[#FF6A13]'
                                      : 'border-gray-300'
                                  }`}
                                >
                                  {selectedRoom?.id === room.id && (
                                    <Icon name="Check" className="w-4 h-4 text-white" />
                                  )}
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-3">
                                {room.features.slice(0, 4).map((feature, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg"
                                  >
                                    {feature}
                                  </span>
                                ))}
                              </div>
                              <div className="flex items-center justify-between mt-4">
                                <div>
                                  <span className="text-xl font-bold text-gray-900">
                                    {formatCurrency(room.price)}
                                  </span>
                                  <span className="text-gray-500 text-sm">/month</span>
                                </div>
                                <span
                                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                                    availableBeds > 0
                                      ? 'bg-green-100 text-green-700'
                                      : 'bg-red-100 text-red-700'
                                  }`}
                                >
                                  {availableBeds > 0 ? `${availableBeds} beds available` : 'No beds available'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Bed Selection */}
              {currentStep === 2 && selectedRoom && (
                <div className="bg-white rounded-3xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Icon name="BedDouble" className="w-6 h-6 text-[#FF6A13]" />
                    Select Your Bed
                  </h2>
                  <p className="text-gray-500 mb-6">Choose from available beds in {selectedRoom.name}</p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                    {selectedRoom.beds.map((bed) => (
                      <button
                        key={bed.id}
                        onClick={() => handleBedSelect(bed)}
                        disabled={!bed.available}
                        className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                          selectedBed?.id === bed.id
                            ? 'border-[#FF6A13] bg-[#FFF7F3]'
                            : bed.available
                            ? 'border-gray-100 hover:border-gray-200'
                            : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center ${
                            selectedBed?.id === bed.id
                              ? 'bg-[#FF6A13] text-white'
                              : bed.available
                              ? 'bg-gray-100 text-gray-600'
                              : 'bg-gray-200 text-gray-400'
                          }`}
                        >
                          <Icon name="BedSingle" className="w-5 h-5" />
                        </div>
                        <p
                          className={`text-sm font-medium ${
                            bed.available ? 'text-gray-900' : 'text-gray-400'
                          }`}
                        >
                          {bed.number}
                        </p>
                        <p
                          className={`text-xs mt-1 ${
                            bed.available ? 'text-green-600' : 'text-red-500'
                          }`}
                        >
                          {bed.available ? 'Available' : 'Occupied'}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Select Move-in Date</h3>
                    <input
                      type="date"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                      min={getMinDate()}
                      max={getMaxDate()}
                      className="w-full md:w-auto px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      You can move in within the next 2 months
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 3 && (
                <div className="bg-white rounded-3xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Icon name="CreditCard" className="w-6 h-6 text-[#FF6A13]" />
                    Payment Details
                  </h2>

                  {/* Booking Summary */}
                  <div className="bg-[#F9FAFB] rounded-2xl p-5 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Room Type</span>
                        <span className="font-medium text-gray-900">{selectedRoom?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bed</span>
                        <span className="font-medium text-gray-900">{selectedBed?.number}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Move-in Date</span>
                        <span className="font-medium text-gray-900">
                          {new Date(moveInDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Rent</span>
                        <span className="font-medium text-gray-900">
                          {formatCurrency(selectedRoom?.price)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Security Deposit</span>
                        <span className="font-medium text-gray-900">
                          {formatCurrency(selectedRoom?.deposit)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Token Payment Info */}
                  <div className="bg-[#FFF7F3] rounded-2xl p-5 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#FF6A13] rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon name="Info" className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Token Payment</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Pay a token amount of <strong>{formatCurrency(property.tokenAmount)}</strong> to reserve
                          your bed. This amount will be adjusted against your first month's rent.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Breakdown */}
                  <div className="border-t border-gray-100 pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Payment Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Token Amount (Pay Now)</span>
                        <span className="font-bold text-[#FF6A13]">
                          {formatCurrency(property.tokenAmount)}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Remaining Rent (Pay at Move-in)</span>
                        <span>{formatCurrency(selectedRoom?.price - property.tokenAmount)}</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Security Deposit (Pay at Move-in)</span>
                        <span>{formatCurrency(selectedRoom?.deposit)}</span>
                      </div>
                      <div className="border-t border-gray-100 pt-3 flex justify-between">
                        <span className="font-semibold text-gray-900">Total at Move-in</span>
                        <span className="font-bold text-gray-900">
                          {formatCurrency(
                            selectedRoom?.price - property.tokenAmount + selectedRoom?.deposit
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="mt-6">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-1 w-5 h-5 text-[#FF6A13] rounded focus:ring-[#FF6A13]"
                      />
                      <span className="text-sm text-gray-600">
                        I agree to the{' '}
                        <button className="text-[#FF6A13] hover:underline">Terms & Conditions</button>{' '}
                        and{' '}
                        <button className="text-[#FF6A13] hover:underline">Cancellation Policy</button>.
                        I understand that the token amount is non-refundable if I cancel within 24 hours of
                        move-in date.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && paymentSuccess && (
                <div className="bg-white rounded-3xl shadow-sm p-8 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon name="CheckCircle" className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">Booking Confirmed!</h2>
                  <p className="text-gray-600 mb-6">
                    Your bed has been successfully reserved at {property.name}
                  </p>

                  <div className="bg-[#F9FAFB] rounded-2xl p-5 text-left mb-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Booking ID</span>
                        <span className="font-mono font-bold text-[#FF6A13]">{bookingId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Property</span>
                        <span className="font-medium text-gray-900">{property.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Room</span>
                        <span className="font-medium text-gray-900">{selectedRoom?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Bed</span>
                        <span className="font-medium text-gray-900">{selectedBed?.number}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Move-in Date</span>
                        <span className="font-medium text-gray-900">
                          {new Date(moveInDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Token Paid</span>
                        <span className="font-bold text-green-600">
                          {formatCurrency(property.tokenAmount)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mb-6">
                    A confirmation email has been sent to <strong>{userInfo.email}</strong>
                  </p>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => navigate('/dashboard')}
                      className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300"
                    >
                      Go to Dashboard
                    </button>
                    <button
                      onClick={() => navigate(`/property/${propertyId}`)}
                      className="w-full py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300"
                    >
                      Back to Property
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              {currentStep < 4 && (
                <div className="flex gap-4 mt-6">
                  {currentStep > 1 && (
                    <button
                      onClick={handlePrevStep}
                      className="flex-1 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <Icon name="ArrowLeft" className="w-5 h-5" />
                      Previous
                    </button>
                  )}
                  {currentStep < 3 ? (
                    <button
                      onClick={handleNextStep}
                      disabled={!canProceed()}
                      className="flex-1 py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      Continue
                      <Icon name="ArrowRight" className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      onClick={handlePayment}
                      disabled={!canProceed() || processing}
                      className="flex-1 py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {processing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Icon name="CreditCard" className="w-5 h-5" />
                          Pay {formatCurrency(property.tokenAmount)}
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Property Card */}
                <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/e2e8f0/64748b?text=Property';
                    }}
                  />
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{property.name}</h3>
                      {property.verified && (
                        <Icon name="BadgeCheck" className="w-5 h-5 text-[#FF6A13]" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Icon name="MapPin" className="w-4 h-4" />
                      {property.location}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      <Icon name="Star" className="w-4 h-4 text-[#FF6A13] fill-[#FF6A13]" />
                      <span className="text-sm font-medium">{property.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Price Summary */}
                {selectedRoom && currentStep < 4 && (
                  <div className="bg-white rounded-3xl shadow-sm p-5">
                    <h3 className="font-semibold text-gray-900 mb-4">Price Summary</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Rent</span>
                        <span className="font-medium">{formatCurrency(selectedRoom.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Security Deposit</span>
                        <span className="font-medium">{formatCurrency(selectedRoom.deposit)}</span>
                      </div>
                      <div className="border-t border-gray-100 pt-3 flex justify-between">
                        <span className="font-semibold text-gray-900">Token Amount</span>
                        <span className="font-bold text-[#FF6A13]">
                          {formatCurrency(property.tokenAmount)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Support */}
                <div className="bg-[#FFF7F3] rounded-3xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Icon name="HelpCircle" className="w-5 h-5 text-[#FF6A13]" />
                    Need Help?
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Our support team is available 24/7 to assist you.
                  </p>
                  <button className="w-full py-2.5 border border-[#FF6A13] text-[#FF6A13] font-medium rounded-xl hover:bg-white transition-all duration-300 flex items-center justify-center gap-2">
                    <Icon name="MessageCircle" className="w-4 h-4" />
                    Chat with Us
                  </button>
                </div>

                {/* Security Badge */}
                <div className="bg-white rounded-3xl shadow-sm p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <Icon name="Shield" className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Secure Payment</p>
                      <p className="text-xs text-gray-500">Powered by Razorpay</p>
                    </div>
                  </div>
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

export default ReserveBed;