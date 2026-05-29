import React from 'react';
import { FaTruckMoving, FaCheckCircle, FaMapMarkerAlt, FaHeadset, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 to-blue-800">
     
      
      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center px-4 py-1.5 bg-yellow-400/20 rounded-full text-yellow-500 mb-4">
              <span className="h-2 w-2 bg-yellow-500 rounded-full mr-2"></span>
              <span className="text-sm font-medium">Moving Simplified</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Stress-Free Moving <span className="text-yellow-400">Made Simple</span>
            </h1>
            
            <p className="mt-6 text-xl text-blue-100 max-w-2xl">
              Experience seamless relocation with our state-of-the-art logistics platform. 
              Trusted by thousands to make moving day the easiest part of your journey.
            </p>
            
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to={'/booking'} className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center">
                <FaTruckMoving className="mr-2" />
                Book Your Move
              </Link>
              <a href='#contact' className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center">
                <FaHeadset className="mr-2" />
                Contact Support
              </a>
            </div>
            
            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white/5 backdrop-blur rounded-xl">
                <div className="text-3xl font-bold text-yellow-400">10,000+</div>
                <div className="text-blue-100 mt-1">Happy Customers</div>
              </div>
              <div className="text-center p-4 bg-white/5 backdrop-blur rounded-xl">
                <div className="text-3xl font-bold text-yellow-400">500+</div>
                <div className="text-blue-100 mt-1">Professional Movers</div>
              </div>
              <div className="text-center p-4 bg-white/5 backdrop-blur rounded-xl">
                <div className="text-3xl font-bold text-yellow-400">24/7</div>
                <div className="text-blue-100 mt-1">Customer Support</div>
              </div>
              <div className="text-center p-4 bg-white/5 backdrop-blur rounded-xl">
                <div className="text-3xl font-bold text-yellow-400">100+</div>
                <div className="text-blue-100 mt-1">Cities Served</div>
              </div>
            </div>
          </div>
          
          {/* Right content - Features */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-6">Why Choose Movzy?</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <FaCheckCircle className="text-yellow-400 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-white">Fully Insured Moves</h3>
                  <p className="mt-1 text-blue-100">Your belongings are protected with comprehensive coverage during transit.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <FaMapMarkerAlt className="text-yellow-400 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-white">Real-Time Tracking</h3>
                  <p className="mt-1 text-blue-100">Monitor your move in real-time with our advanced tracking technology.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <FaShieldAlt className="text-yellow-400 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-white">Damage-Free Guarantee</h3>
                  <p className="mt-1 text-blue-100">We take extra care to ensure your items arrive in perfect condition.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <FaHeadset className="text-yellow-400 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-white">24/7 Support</h3>
                  <p className="mt-1 text-blue-100">Our dedicated team is always available to assist you.</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial */}
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-900 to-blue-800 rounded-xl">
              <div className="flex items-center">
                <img alt='' src="https://randomuser.me/api/portraits/men/20.jpg" className="bg-gray-200 border-2 border-dashed rounded-xl w-25 h-25" />
                <div className="ml-4">
                  <h4 className="font-bold text-white">Sarah Johnson</h4>
                  <p className="text-blue-100">Customer</p>
                  <p className="text-blue-100">San Francisco, CA</p>
                  <div className="flex text-yellow-400 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-blue-100 italic">
                "Movezy made our cross-country relocation effortless. Their team was professional, 
                efficient, and took great care of our belongings. Highly recommended!"
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Moving dots background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white/5"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 2}px`,
              height: `${Math.random() * 10 + 2}px`,
              animation: `pulse ${Math.random() * 6 + 3}s infinite`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;