import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const About = () => {
  const [activeValue, setActiveValue] = useState(0);

  const missionPoints = [
    {
      icon: 'Target',
      title: 'Our Mission',
      description: 'To revolutionize the PG and hostel booking experience in India by providing a transparent, safe, and hassle-free platform for students and working professionals.'
    },
    {
      icon: 'Eye',
      title: 'Our Vision',
      description: 'To become the most trusted accommodation platform in India, where every listing is verified, every review is genuine, and every stay is memorable.'
    },
    {
      icon: 'Heart',
      title: 'Our Values',
      description: 'Transparency, Trust, and Tenant-first approach guide everything we do. We believe in creating genuine connections between property owners and tenants.'
    }
  ];

  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      bio: 'Former housing consultant with 15+ years experience in Indian real estate.',
      avatar: 'RK'
    },
    {
      name: 'Priya Sharma',
      role: 'Co-Founder & COO',
      bio: 'Operations expert who previously scaled a hostel chain across 12 cities.',
      avatar: 'PS'
    },
    {
      name: 'Amit Patel',
      role: 'CTO',
      bio: 'Tech veteran from leading startups, passionate about solving housing problems.',
      avatar: 'AP'
    },
    {
      name: 'Sneha Reddy',
      role: 'Head of Trust & Safety',
      bio: 'Former law enforcement officer dedicated to tenant security and verification.',
      avatar: 'SR'
    }
  ];

  const trustFeatures = [
    {
      icon: 'BadgeCheck',
      title: 'Verified Properties',
      description: 'Every property undergoes a rigorous 50-point verification process including physical inspection, document verification, and owner background checks.',
      stats: '100%'
    },
    {
      icon: 'Shield',
      title: 'Safe Payments',
      description: 'All transactions are secured with bank-grade encryption. Your token payments are held in escrow until you move in successfully.',
      stats: '256-bit'
    },
    {
      icon: 'Camera',
      title: 'Real Photos & Videos',
      description: 'All listing photos are captured by our verified photographers. No stock images, no old photos - what you see is what you get.',
      stats: '0 Fake'
    },
    {
      icon: 'MessageSquare',
      title: 'Genuine Reviews',
      description: 'Only verified guests who have actually stayed at a property can leave reviews. We actively remove fake or paid reviews.',
      stats: '50K+'
    },
    {
      icon: 'Phone',
      title: '24/7 Support',
      description: 'Our dedicated support team is available round the clock to help with any issues, from booking queries to emergency situations.',
      stats: '< 2 min'
    },
    {
      icon: 'RefreshCw',
      title: 'Easy Refunds',
      description: 'Changed your mind? Our hassle-free refund policy ensures you get your token back within 48 hours of cancellation.',
      stats: '48 hrs'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Verified Properties' },
    { value: '50,000+', label: 'Happy Tenants' },
    { value: '50+', label: 'Cities Covered' },
    { value: '4.8', label: 'Average Rating' }
  ];

  const values = [
    {
      title: 'Transparency',
      description: 'No hidden charges, no surprise fees. Every cost is clearly displayed upfront so you can make informed decisions.',
      icon: 'Eye'
    },
    {
      title: 'Trust',
      description: 'We verify every property and owner because we believe trust is the foundation of a great living experience.',
      icon: 'HandShake'
    },
    {
      title: 'Quality',
      description: 'We maintain strict quality standards and regularly audit properties to ensure they meet our benchmarks.',
      icon: 'Award'
    },
    {
      title: 'Support',
      description: 'From search to stay, our team is always there to help you with any questions or concerns.',
      icon: 'HeadphonesIcon'
    }
  ];

  const contactInfo = [
    {
      icon: 'MapPin',
      title: 'Head Office',
      details: ['RoomSure Technologies Pvt. Ltd.', '123, Startup Hub, HSR Layout', 'Bangalore, Karnataka - 560102']
    },
    {
      icon: 'Phone',
      title: 'Phone',
      details: ['+91 80 4567 8900', '+91 98765 43210 (WhatsApp)']
    },
    {
      icon: 'Mail',
      title: 'Email',
      details: ['support@roomsure.in', 'partners@roomsure.in']
    },
    {
      icon: 'Clock',
      title: 'Support Hours',
      details: ['24/7 Customer Support', 'Partner Support: 9 AM - 9 PM']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#FFF7F3] to-white py-16 md:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF6A13]/10 text-[#FF6A13] rounded-full text-sm font-medium mb-6">
                  <Icon name="Info" className="w-4 h-4" />
                  About RoomSure
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                  Finding Your
                  <span className="text-[#FF6A13]"> Perfect Stay</span>
                  <br />Made Simple
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  RoomSure is India's most trusted platform for finding verified PGs, hostels, and co-living spaces. We're on a mission to make accommodation search transparent, safe, and stress-free for millions of students and working professionals.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-6 py-3.5 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2">
                    <Icon name="Search" className="w-5 h-5" />
                    Find Your Stay
                  </button>
                  <button className="px-6 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl hover:border-[#FF6A13] hover:text-[#FF6A13] transition-all duration-300 flex items-center gap-2">
                    <Icon name="Play" className="w-5 h-5" />
                    Watch Our Story
                  </button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://image.pollinations.ai/prompt/diverse%20young%20professionals%20happy%20in%20modern%20coworking%20space%20india%20startup%20culture?width=600&height=500&nologo=true"
                  alt="Happy tenants at RoomSure properties"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/600x500/e2e8f0/64748b?text=About+RoomSure';
                  }}
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Icon name="TrendingUp" className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">50K+</p>
                      <p className="text-sm text-gray-500">Happy Tenants</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-[#FF6A13]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center text-white">
                  <p className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</p>
                  <p className="text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Drives Us</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We're building the future of accommodation discovery in India
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {missionPoints.map((point, index) => (
                <div
                  key={index}
                  className="bg-[#F9FAFB] rounded-3xl p-8 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-[#FF6A13] rounded-2xl flex items-center justify-center mb-6">
                    <Icon name={point.icon} className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{point.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide every decision we make
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  onClick={() => setActiveValue(index)}
                  className={`bg-white rounded-3xl p-6 cursor-pointer transition-all duration-300 ${
                    activeValue === index
                      ? 'ring-2 ring-[#FF6A13] shadow-lg'
                      : 'hover:shadow-md'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
                      activeValue === index ? 'bg-[#FF6A13]' : 'bg-[#FFF7F3]'
                    }`}
                  >
                    <Icon
                      name={value.icon}
                      className={`w-6 h-6 ${activeValue === index ? 'text-white' : 'text-[#FF6A13]'}`}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Leadership</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A passionate team dedicated to transforming the rental experience
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-[#FF6A13] to-[#FF8A3D] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                    {member.avatar}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-[#FF6A13] font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                  <div className="flex justify-center gap-3 mt-4">
                    <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#FF6A13] hover:text-white transition-all duration-300 text-gray-600">
                      <Icon name="Linkedin" className="w-4 h-4" />
                    </button>
                    <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#FF6A13] hover:text-white transition-all duration-300 text-gray-600">
                      <Icon name="Twitter" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust & Safety Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-4">
                <Icon name="Shield" className="w-4 h-4" />
                Trust & Safety
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Safety is Our Priority</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                We've built multiple layers of verification and security to ensure a safe experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trustFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#FF6A13] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Icon name={feature.icon} className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold">{feature.title}</h3>
                        <span className="px-2 py-0.5 bg-[#FF6A13]/20 text-[#FF6A13] text-xs font-bold rounded-full">
                          {feature.stats}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Have questions? We're here to help you find the perfect accommodation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#FFF7F3] rounded-2xl flex items-center justify-center mb-4">
                    <Icon name={info.icon} className="w-6 h-6 text-[#FF6A13]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-12 bg-white rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Send Us a Message</h3>
                  <p className="text-gray-600 mb-6">
                    Fill out the form and our team will get back to you within 24 hours.
                  </p>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Subject"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300"
                    />
                    <textarea
                      rows={4}
                      placeholder="Your Message"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF6A13] focus:ring-2 focus:ring-[#FF6A13]/20 transition-all duration-300 resize-none"
                    />
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-[#FF6A13] text-white font-semibold rounded-xl hover:bg-[#E55A03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2"
                    >
                      <Icon name="Send" className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                </div>
                <div className="hidden lg:block">
                  <div className="bg-[#FFF7F3] rounded-3xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-6">Why Choose RoomSure?</h4>
                    <div className="space-y-4">
                      {[
                        { icon: 'CheckCircle', text: '100% Verified Properties' },
                        { icon: 'CheckCircle', text: 'No Brokerage Fees' },
                        { icon: 'CheckCircle', text: 'Transparent Pricing' },
                        { icon: 'CheckCircle', text: '24/7 Customer Support' },
                        { icon: 'CheckCircle', text: 'Secure Online Payments' },
                        { icon: 'CheckCircle', text: 'Easy Cancellation Policy' }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Icon name={item.icon} className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#FF6A13]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Find Your Perfect Stay?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Join thousands of happy tenants who found their ideal accommodation through RoomSure
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-[#FF6A13] font-semibold rounded-2xl hover:bg-gray-100 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
                <Icon name="Search" className="w-5 h-5" />
                Browse Properties
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2">
                <Icon name="Building2" className="w-5 h-5" />
                List Your Property
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;