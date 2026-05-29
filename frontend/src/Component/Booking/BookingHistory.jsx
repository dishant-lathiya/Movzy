// components/BookingHistory.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaRuler,
  FaTruck,
  FaSpinner,
  FaExclamationTriangle,
  FaBox,
  FaBoxOpen,
  FaShieldAlt,
  FaBroom,
} from "react-icons/fa";
import { MdMiscellaneousServices } from "react-icons/md";

const BookingHistory = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
          toast.error("Please login to view booking history", {
            id: "booking-history-login",
          });
          navigate("/", {
            replace: true,
            state: { openLoginModal: true, authTab: "login" },
          });
          return;
        }

        const response = await fetch(
          `http://localhost:5000/api/bookings/user/${user.fullName}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch bookings");
        }

        const data = await response.json();
        setBookings(data);
      } catch (err) {
        setError("Error loading booking history");
        toast.error("Error loading booking history");
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
          <div className="relative">
            <FaSpinner className="animate-spin text-5xl text-blue-600 mx-auto mb-4" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-800 rounded-full animate-ping"></div>
          </div>
          <p className="text-gray-700 font-medium mt-4">
            Loading your bookings...
          </p>
          <p className="text-gray-500 text-sm mt-2">
            This will just take a moment
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-md">
          <div className="relative mb-4">
            <FaExclamationTriangle className="text-5xl text-red-500 mx-auto" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-100 rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md hover:shadow-lg"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Booking <span className="text-yellow-500">History</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-yellow-500 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {bookings.length > 0
                ? "Review all your past and upcoming moves"
                : "Your moving journey starts here"}
            </p>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
                <FaExclamationTriangle className="text-3xl text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                No bookings yet
              </h2>
              <p className="text-gray-600 mb-6">
                You haven't made any bookings yet. Start your moving journey
                today!
              </p>
              <Link
                to="/booking"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md hover:shadow-lg"
              >
                Book Your First Move
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:gap-8">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 text-white">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h2 className="text-xl font-bold">{booking.bookingId}</h2>
                      <p className="flex items-center mt-1 opacity-90">
                        <FaCalendarAlt className="mr-2" />
                        {new Date(booking.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <span
                        className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                          booking.status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : booking.status === "Completed"
                            ? "bg-gray-100 text-gray-800"
                            : booking.status === "Cancelled"
                            ? "bg-red-100 text-red-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-5 bg-blue-600 rounded mr-2"></span>
                      Move Details
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                          <FaMapMarkerAlt className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">From</p>
                          <p className="font-medium text-gray-800">
                            {booking.movingFrom}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                          <FaMapMarkerAlt className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">To</p>
                          <p className="font-medium text-gray-800">
                            {booking.movingTo}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                          <FaRuler className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Move Size</p>
                          <p className="font-medium text-gray-800">
                            {booking.moveSize.size}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                          <FaTruck className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Truck Type</p>
                          <p className="font-medium text-gray-800">
                            {booking.truckType.type}
                          </p>
                        </div>
                      </div>

                      {booking.selectedService && (
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                            <MdMiscellaneousServices className="text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">
                              Selected Service
                            </p>
                            <p className="font-medium text-gray-800">
                              {booking.selectedService}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-5 bg-indigo-600 rounded mr-2"></span>
                      Additional Services
                    </h3>
                    <div className="space-y-3 mb-6">
                      {booking.services.packing && (
                        <div className="flex items-center py-2 px-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <FaBox className="text-blue-600 text-sm" />
                          </div>
                          <span className="text-gray-700">Packing Service</span>
                        </div>
                      )}
                      {booking.services.storage && (
                        <div className="flex items-center py-2 px-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <FaBoxOpen className="text-blue-600 text-sm" />
                          </div>
                          <span className="text-gray-700">
                            Storage Solution
                          </span>
                        </div>
                      )}
                      {booking.services.insurance && (
                        <div className="flex items-center py-2 px-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <FaShieldAlt className="text-blue-600 text-sm" />
                          </div>
                          <span className="text-gray-700">
                            Premium Insurance
                          </span>
                        </div>
                      )}
                      {booking.services.cleaning && (
                        <div className="flex items-center py-2 px-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <FaBroom className="text-blue-600 text-sm" />
                          </div>
                          <span className="text-gray-700">
                            Cleaning Service
                          </span>
                        </div>
                      )}
                      {!booking.services.packing &&
                        !booking.services.storage &&
                        !booking.services.insurance &&
                        !booking.services.cleaning && (
                          <div className="py-3 px-4 bg-gray-50 rounded-lg text-center">
                            <p className="text-gray-500">
                              No additional services selected
                            </p>
                          </div>
                        )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-gray-100 space-y-3">
                      {/* Subtotal */}
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium">
                          Subtotal:
                        </span>
                        <span className="text-lg font-semibold text-gray-800">
                          ₹{booking.subtotal.toFixed(0)}
                        </span>
                      </div>

                      {/* Tax */}
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium">
                          Tax (12%):
                        </span>
                        <span className="text-lg font-semibold text-gray-800">
                          ₹{booking.tax.toFixed(0)}
                        </span>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-gray-200"></div>

                      {/* Total */}
                      <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl">
                        <span className="text-gray-700 font-semibold">
                          Total Amount:
                        </span>
                        <span className="text-2xl font-bold text-blue-900">
                          ₹{booking.total.toFixed(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;
