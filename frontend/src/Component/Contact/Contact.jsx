import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaTruckMoving } from 'react-icons/fa';
import MyMap from './Map';
import axios from 'axios';
import toast from 'react-hot-toast';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateContactForm = () => {
    const validationErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      validationErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 2) {
      validationErrors.name = "Full name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      validationErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      validationErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      validationErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      validationErrors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!formData.subject.trim()) {
      validationErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 3) {
      validationErrors.subject = "Subject must be at least 3 characters";
    }

    if (!formData.message.trim()) {
      validationErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      validationErrors.message = "Message must be at least 10 characters";
    }

    return validationErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the form errors");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/contact/submit", formData);
      setIsSubmitted(true);
      toast.success("Message sent successfully");
      setTimeout(() => setIsSubmitted(false), 3000);
      setErrors({});
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div>


      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-4 py-16" id='contact'>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-blue-100 rounded-2xl hover:shadow-2xl p-8"
          >
            <h2 className="text-3xl font-bold text-blue-900 mb-8">Contact Information</h2>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaPhone className="text-blue-900 text-xl" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-blue-900">Call Us</h3>
                  <p className="mt-1 text-gray-600">Available 24/7 for your moving needs</p>
                  <a href="tel:+11234567890" className="mt-2 text-xl font-bold text-blue-900 hover:text-yellow-500 transition-colors">+91 9876543214</a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaEnvelope className="text-blue-900 text-xl" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-blue-900">Email Us</h3>
                  <p className="mt-1 text-gray-600">Get a quick response from our team</p>
                  <a href="mailto:info@movzy.com" className="mt-2 text-xl font-bold text-blue-900 hover:text-yellow-500 transition-colors">info@movzy.com</a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaMapMarkerAlt className="text-blue-900 text-xl" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-blue-900">Visit Us</h3>
                  <p className="mt-1 text-gray-600">Our headquarters location</p>
                  <p className="mt-2 text-lg font-medium text-blue-900">102, Shreenathji icon, VIP circle, Utran, Mota Varachha, 394105</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Business Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-medium text-blue-900">8:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium text-blue-900">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium text-blue-900">Emergency Services Only</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-8">Send us a Message</h2>

            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6"
              >
                <p className="font-bold">Thank you for your message!</p>
                <p>Our team will contact you within 24 hours.</p>
              </motion.div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white mb-2">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg border focus:outline-none focus:ring-2 placeholder:text-white/60 ${errors.name
                        ? "border-red-400 focus:ring-red-400"
                        : "border-white/20 focus:ring-yellow-500"
                      }`}
                    placeholder="Enter your name"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                </div>
                {errors.name && (
                  <p className="mt-2 text-red-200 text-sm">{errors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-white mb-2">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg border focus:outline-none focus:ring-2 placeholder:text-white/60 ${errors.email
                          ? "border-red-400 focus:ring-red-400"
                          : "border-white/20 focus:ring-yellow-500"
                        }`}
                      placeholder="Enter your email"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <FaEnvelope className="w-5 h-5 text-white/60" />
                    </div>
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-red-200 text-sm">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white mb-2">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg border focus:outline-none focus:ring-2 placeholder:text-white/60 ${errors.phone
                          ? "border-red-400 focus:ring-red-400"
                          : "border-white/20 focus:ring-yellow-500"
                        }`}
                      placeholder="Enter your phone"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <FaPhone className="w-5 h-5 text-white/60" />
                    </div>
                  </div>
                  {errors.phone && (
                    <p className="mt-2 text-red-200 text-sm">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-white mb-2">Subject</label>
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg border focus:outline-none focus:ring-2 placeholder:text-white/60 ${errors.subject
                        ? "border-red-400 focus:ring-red-400"
                        : "border-white/20 focus:ring-yellow-500"
                      }`}
                    placeholder="What is this regarding?"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path>
                    </svg>
                  </div>
                </div>
                {errors.subject && (
                  <p className="mt-2 text-red-200 text-sm">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-white mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg border focus:outline-none focus:ring-2 placeholder:text-white/60 ${errors.message
                      ? "border-red-400 focus:ring-red-400"
                      : "border-white/20 focus:ring-yellow-500"
                    }`}
                  placeholder="Tell us about your moving needs..."
                ></textarea>
                {errors.message && (
                  <p className="mt-2 text-red-200 text-sm">{errors.message}</p>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Our Location</h2>
              <p className="text-gray-600 mb-6">
                Visit our headquarters to discuss your moving needs in person. Our team is ready to provide
                personalized solutions for your relocation.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-yellow-500 text-xl mr-4" />
                  <p className="text-gray-700">102, Shreenathji icon, VIP circle, Utran, Mota Varachha, 394105</p>
                </div>

                <div className="flex items-center">
                  <FaPhone className="text-yellow-500 text-xl mr-4" />
                  <p className="text-gray-700">+91 9876543214</p>
                </div>

                <div className="flex items-center">
                  <FaEnvelope className="text-yellow-500 text-xl mr-4" />
                  <p className="text-gray-700">info@movzy.com</p>
                </div>
              </div>

              <button
                className="mt-8 px-6 py-3 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-medium rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 flex items-center"
                onClick={() =>
                  window.open("https://www.google.com/maps/search/102,+shreenathji+icon,+vip+circle,+utran,+mota+varachha,+394105", "_blank")
                }
              >
                <FaTruckMoving className="mr-3" />
                Get Directions
              </button>

            </div>

            <div className="border w-full h-80 md:h-96 rounded-xl overflow-hidden z-10">
              <MyMap />
            </div>


          </div>
        </motion.div>
      </div>


    </div>
  );
};



export default ContactPage;
