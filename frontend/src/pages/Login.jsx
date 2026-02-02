import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminField, setShowAdminField] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [adminClickCount, setAdminClickCount] = useState(0);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!fullName) {
        newErrors.fullName = 'Full name is required';
      }
      if (!confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (showAdminField && !adminCode) {
      newErrors.adminCode = 'Admin code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // TODO: connect API endpoint
    // Simulating API call
    setTimeout(() => {
      setIsLoading(false);
      if (isLogin) {
        alert(`Welcome back! Logged in as ${email}`);
      } else {
        alert(`Account created successfully as ${selectedRole}!`);
      }
      navigate('/');
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    // TODO: connect Google OAuth API endpoint
    setTimeout(() => {
      setIsLoading(false);
      alert('Google Sign-In successful!');
      navigate('/');
    }, 1000);
  };

  const handleLogoClick = () => {
    setAdminClickCount(prev => prev + 1);
    if (adminClickCount >= 4) {
      setShowAdminField(!showAdminField);
      setAdminClickCount(0);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setSelectedRole('user');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-[#FF6A13] to-[#FF8A3D] px-6 py-8 text-center">
              <button 
                onClick={handleLogoClick}
                className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4 hover:bg-white/30 transition-colors duration-300"
              >
                <Icon name="Home" className="w-8 h-8 text-white" />
              </button>
              <h1 className="text-2xl font-bold text-white">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-white/80 mt-2">
                {isLogin ? 'Sign in to continue to StayEase' : 'Join StayEase today'}
              </p>
            </div>

            {/* Card Body */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name - Only for Signup */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Icon name="User" className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${errors.fullName ? 'border-red-500' : 'border-gray-200'}`}
                        placeholder="Enter your full name"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <Icon name="AlertCircle" className="w-4 h-4" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                )}

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Icon name="Mail" className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                      placeholder="you@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <Icon name="AlertCircle" className="w-4 h-4" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Icon name="Lock" className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full pl-11 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${errors.password ? 'border-red-500' : 'border-gray-200'}`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center"
                    >
                      <Icon 
                        name={showPassword ? 'EyeOff' : 'Eye'} 
                        className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors duration-300" 
                      />
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <Icon name="AlertCircle" className="w-4 h-4" />
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password - Only for Signup */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Icon name="Lock" className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200'}`}
                        placeholder="Confirm your password"
                      />
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <Icon name="AlertCircle" className="w-4 h-4" />
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
                )}

                {/* Role Selection - Only for Signup */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      I want to
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedRole('user')}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${selectedRole === 'user' ? 'border-[#FF6A13] bg-[#FFF7F3]' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 ${selectedRole === 'user' ? 'bg-[#FF6A13]' : 'bg-gray-100'}`}>
                          <Icon name="Search" className={`w-6 h-6 ${selectedRole === 'user' ? 'text-white' : 'text-gray-500'}`} />
                        </div>
                        <p className={`font-medium ${selectedRole === 'user' ? 'text-[#FF6A13]' : 'text-gray-700'}`}>Find a Stay</p>
                        <p className="text-xs text-gray-500 mt-1">Browse PGs & Hostels</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedRole('owner')}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${selectedRole === 'owner' ? 'border-[#FF6A13] bg-[#FFF7F3]' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 ${selectedRole === 'owner' ? 'bg-[#FF6A13]' : 'bg-gray-100'}`}>
                          <Icon name="Building2" className={`w-6 h-6 ${selectedRole === 'owner' ? 'text-white' : 'text-gray-500'}`} />
                        </div>
                        <p className={`font-medium ${selectedRole === 'owner' ? 'text-[#FF6A13]' : 'text-gray-700'}`}>List Property</p>
                        <p className="text-xs text-gray-500 mt-1">I'm a PG/Hostel owner</p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Hidden Admin Field */}
                {showAdminField && (
                  <div className="animate-fadeIn">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Admin Code
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Icon name="Shield" className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={adminCode}
                        onChange={(e) => setAdminCode(e.target.value)}
                        className={`w-full pl-11 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6A13]/20 focus:border-[#FF6A13] transition-all duration-300 ${errors.adminCode ? 'border-red-500' : 'border-gray-200'}`}
                        placeholder="Enter admin access code"
                      />
                    </div>
                    {errors.adminCode && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <Icon name="AlertCircle" className="w-4 h-4" />
                        {errors.adminCode}
                      </p>
                    )}
                  </div>
                )}

                {/* Forgot Password - Only for Login */}
                {isLogin && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="text-sm text-[#FF6A13] hover:underline transition-all duration-300"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-[#FF6A13] text-white font-semibold rounded-xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {isLogin ? 'Signing in...' : 'Creating account...'}
                    </>
                  ) : (
                    <>
                      <Icon name={isLogin ? 'LogIn' : 'UserPlus'} className="w-5 h-5" />
                      {isLogin ? 'Sign In' : 'Create Account'}
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">or continue with</span>
                </div>
              </div>

              {/* Social Login */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full py-3.5 border-2 border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              {/* Toggle Login/Signup */}
              <p className="text-center text-gray-600 mt-6">
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="ml-1 text-[#FF6A13] font-semibold hover:underline transition-all duration-300"
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Icon name="Shield" className="w-4 h-4 text-green-500" />
              <span>Secure Login</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Lock" className="w-4 h-4 text-blue-500" />
              <span>256-bit Encryption</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Login;