import React, { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaShieldAlt,
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaDownload,
  FaInfoCircle,
  FaCreditCard,
  FaQuestionCircle,
  FaWarehouse,
  FaBoxOpen,
  FaBroom,
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaRuler,
  FaTruck,
  FaRoad,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaHistory,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import {  useLocation, useNavigate } from "react-router-dom";
import { MdMiscellaneousServices } from "react-icons/md";
import { jsPDF } from "jspdf";
import toast from "react-hot-toast";

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedService = location.state?.selectedService || null;
  const serviceOptions = [
    "Home Shifting",
    "Office Relocation",
    "Vehicle Transport",
    "Packing & Unpacking",
    "Loading & Unloading",
    "International Moving",
  ];

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [userData, setUserData] = useState(null); // Add this state

  useEffect(() => {
    // Get user data from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    setUserData(user);
  }, []);

  const [formData, setFormData] = useState({
    movingFrom: "",
    movingTo: "",
    date: "",
    moveSize: { size: "", price: 0 },
    truckType: { type: "", price: 0 },
    distance: "",
    name: "",
    email: "",
    phone: "",
    callTime: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    termsAgreed: false,
    selectedService: selectedService || "",
  });

  const [services, setServices] = useState({
    packing: false,
    storage: false,
    insurance: false,
    cleaning: false,
  });

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) =>
        prev.selectedService === selectedService
          ? prev
          : { ...prev, selectedService }
      );
    }
  }, [selectedService]);

  const steps = ["Details", "Services", "Info", "Payment", "Confirm"];
  const perKmCost = 11; // cost per km in ₹

  const saveBookingToDB = async (bookingData) => {
    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        throw new Error("Failed to save booking");
      }

      return await response.json();
    } catch (error) {
      console.error("Error saving booking:", error);
      // Even if saving to DB fails, we'll still show the confirmation to the user
      return { success: false };
    }
  };

  // Generate a random booking ID
  useEffect(() => {
    const createBooking = async () => {
      const newBookingId = `MZ-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingId(newBookingId);

      // Prepare data for MongoDB
      const bookingData = {
        userId: userData?.fullName || "guest", // Using fullName as userId for simplicity
        fullName: formData.name,
        email: formData.email,
        movingFrom: formData.movingFrom,
        movingTo: formData.movingTo,
        date: formData.date,
        moveSize: formData.moveSize,
        truckType: formData.truckType,
        distance: parseInt(formData.distance) || 0,
        services: services,
        subtotal: calculateSubtotal(),
        tax: calculateTax(),
        total: calculateTotal(),
        bookingId: newBookingId,
        selectedService: formData.selectedService || "",
      };

      // Save to MongoDB
      const dbResponse = await saveBookingToDB(bookingData);
      if (dbResponse?.success === false) {
        toast.error("Booking confirmed, but server sync failed", {
          id: "booking-sync-failed",
        });
      } else {
        toast.success("Booking confirmed successfully", {
          id: "booking-confirmed",
        });
      }
    };

    if (currentStep === 5) {
      createBooking();
    }
  }, [currentStep]);

  // Validation functions
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      const fromAddress = formData.movingFrom.trim();
      const toAddress = formData.movingTo.trim();
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (!fromAddress)
        newErrors.movingFrom = "Moving from address is required";
      if (!toAddress)
        newErrors.movingTo = "Moving to address is required";
      if (
        fromAddress &&
        toAddress &&
        fromAddress.toLowerCase() === toAddress.toLowerCase()
      ) {
        newErrors.movingTo = "From and To address cannot be the same";
      }

      if (!formData.date) {
        newErrors.date = "Move date is required";
      } else {
        const selectedDate = new Date(formData.date);
        selectedDate.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
          newErrors.date = "Move date cannot be in the past";
        }
      }

      if (!formData.moveSize.size)
        newErrors.moveSize = "Please select a move size";
      if (!formData.truckType.type)
        newErrors.truckType = "Please select a truck type";
      if (!formData.selectedService)
        newErrors.selectedService = "Please select a moving service";
      if (!formData.distance) newErrors.distance = "Distance is required";
      if (
        formData.distance &&
        (isNaN(formData.distance) || formData.distance <= 0)
      ) {
        newErrors.distance = "Distance must be a positive number";
      }
    }

    if (step === 3) {
      if (!formData.name.trim()) newErrors.name = "Full name is required";
      else if (formData.name.trim().length < 2)
        newErrors.name = "Full name must be at least 2 characters";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
        newErrors.email = "Email is invalid";
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
      else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, "")))
        newErrors.phone = "Phone number must be 10 digits";
      if (!formData.termsAgreed)
        newErrors.termsAgreed = "You must agree to the terms and conditions";
    }

    if (step === 4) {
      if (!formData.cardNumber)
        newErrors.cardNumber = "Card number is required";
      else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, "")))
        newErrors.cardNumber = "Card number must be 16 digits";

      if (!formData.expiryDate)
        newErrors.expiryDate = "Expiry date is required";
      else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate))
        newErrors.expiryDate = "Format must be MM/YY";
      else {
        const [monthText, yearText] = formData.expiryDate.split("/");
        const month = parseInt(monthText, 10);
        const year = parseInt(yearText, 10);
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear() % 100;

        if (month < 1 || month > 12) {
          newErrors.expiryDate = "Expiry month must be between 01 and 12";
        } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
          newErrors.expiryDate = "Card is expired";
        }
      }

      if (!formData.cvv) newErrors.cvv = "CVV is required";
      else if (!/^\d{3}$/.test(formData.cvv))
        newErrors.cvv = "CVV must be exactly 3 digits";

      if (!formData.cardholderName.trim())
        newErrors.cardholderName = "Cardholder name is required";
      else if (!/^[a-zA-Z\s]{2,}$/.test(formData.cardholderName.trim()))
        newErrors.cardholderName = "Cardholder name is invalid";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "moveSize") {
      let price = 0;
      if (value === "Studio Apartment") price = 200;
      else if (value === "1 Bedroom") price = 250;
      else if (value === "2 Bedrooms") price = 350;
      else if (value === "3 Bedrooms") price = 450;
      else if (value === "4+ Bedrooms") price = 550;

      setFormData({
        ...formData,
        moveSize: { size: value, price },
      });
    } else if (name === "truckType") {
      let price = 0;
      if (value === "Small") price = 300;
      else if (value === "Medium") price = 500;
      else if (value === "Large") price = 800;

      setFormData({
        ...formData,
        truckType: { type: value, price },
      });
    } else if (name === "termsAgreed") {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else if (name === "cvv") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 3);
      setFormData({
        ...formData,
        [name]: digitsOnly,
      });
    } else if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData({
        ...formData,
        [name]: digitsOnly,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }

    // Clear error when field is updated
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const markCurrentStepTouched = (step) => {
    const stepFields = {
      1: [
        "movingFrom",
        "movingTo",
        "date",
        "moveSize",
        "truckType",
        "selectedService",
        "distance",
      ],
      3: ["name", "email", "phone", "termsAgreed"],
      4: ["cardNumber", "expiryDate", "cvv", "cardholderName"],
    };

    const fields = stepFields[step] || [];
    if (fields.length === 0) return;

    setTouched((prev) => {
      const next = { ...prev };
      fields.forEach((field) => {
        next[field] = true;
      });
      return next;
    });
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      // If moving from Payment to Confirmation:
      if (currentStep === 4) {
        const paymentDataToSend = {
          ...formData,
          services: services,
          subtotal: calculateSubtotal(),
          tax: calculateTax(),
          total: calculateTotal(),
        };
        console.log(JSON.stringify(paymentDataToSend));

        // You can also store it:
        localStorage.setItem("lastBooking", JSON.stringify(paymentDataToSend));

        setIsSubmitting(true);
        setTimeout(() => {
          setIsSubmitting(false);
          setCurrentStep(currentStep + 1);
        }, 1500);
      } else {
        setCurrentStep(currentStep + 1);
      }
    } else {
      markCurrentStepTouched(currentStep);
      toast.error("Please fix the highlighted errors", {
        id: "booking-validation",
      });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleService = (service) => {
    setServices((prev) => ({
      ...prev,
      [service]: !prev[service],
    }));
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value) => {
    const expDate = value.replace(/[^\d/]/g, "").slice(0, 5);
    const expDateFormatter = /^(\d{0,2})(\/?(\d{0,2})?)?$/;

    if (expDate === "") return "";
    if (!expDateFormatter.test(expDate)) return value.slice(0, 5);

    if (/^\d{2}$/.test(expDate)) {
      return `${expDate}/`;
    }

    return expDate;
  };

  const calculateSubtotal = () => {
    let subtotal = 0;
    subtotal += formData.moveSize.price;
    subtotal += formData.truckType.price;
    subtotal += (parseInt(formData.distance) || 0) * perKmCost;

    if (services.packing) subtotal += 150;
    if (services.storage) subtotal += 200;
    if (services.insurance) subtotal += 100;
    if (services.cleaning) subtotal += 120;

    return subtotal;
  };

  const calculateTax = () =>
    parseFloat((calculateSubtotal() * 0.12).toFixed(2));
  const calculateTotal = () => calculateSubtotal() + calculateTax();
  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;
  const formatCurrency = (amount) => `Rs ${Number(amount || 0).toLocaleString("en-IN")}`;

  const selectedAddOns = [
    { key: "packing", label: "Packing Service", price: 150 },
    { key: "storage", label: "Storage Solution", price: 200 },
    { key: "insurance", label: "Premium Insurance", price: 100 },
    { key: "cleaning", label: "Cleaning Service", price: 120 },
  ].filter((service) => services[service.key]);

  const moveDateLabel = formData.date
    ? new Date(formData.date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  const handleDownloadInvoice = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 48;
    const writeLine = (label, value) => {
      const text = `${label}: ${value || "N/A"}`;
      const wrapped = doc.splitTextToSize(text, pageWidth - 80);
      doc.text(wrapped, 40, y);
      y += wrapped.length * 14;
    };

    doc.setFillColor(10, 36, 99);
    doc.rect(0, 0, pageWidth, 90, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("MOVZY INVOICE", 40, 56);
    doc.setFontSize(10);
    doc.text(`Invoice ID: ${bookingId || "MZ-NA"}`, 40, 74);
    doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - 210, 74);

    y = 118;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12);
    doc.text("Customer Details", 40, y);
    y += 18;
    doc.setFontSize(11);
    writeLine("Name", formData.name);
    writeLine("Email", formData.email);
    writeLine("Phone", formData.phone);

    y += 26;
    doc.setFontSize(12);
    doc.text("Move Details", 40, y);
    y += 18;
    doc.setFontSize(11);
    writeLine("Service", formData.selectedService);
    writeLine("Move Date", moveDateLabel);
    writeLine("From", formData.movingFrom);
    writeLine("To", formData.movingTo);
    writeLine("Distance", `${formData.distance || 0} km`);

    y += 30;
    doc.setFontSize(12);
    doc.text("Pricing", 40, y);
    y += 20;
    doc.setFontSize(11);

    const pricingRows = [
      {
        label: `${formData.moveSize.size || "Move Size"}`,
        amount: formData.moveSize.price || 0,
      },
      {
        label: `${formData.truckType.type || "Truck"} Truck`,
        amount: formData.truckType.price || 0,
      },
      {
        label: `Distance (${formData.distance || 0} km)`,
        amount: (parseInt(formData.distance, 10) || 0) * perKmCost,
      },
      ...selectedAddOns.map((addon) => ({
        label: addon.label,
        amount: addon.price,
      })),
    ];

    pricingRows.forEach((row) => {
      doc.text(row.label, 40, y);
      doc.text(formatCurrency(row.amount), pageWidth - 170, y, { align: "left" });
      y += 16;
    });

    y += 10;
    doc.setDrawColor(203, 213, 225);
    doc.line(40, y, pageWidth - 40, y);
    y += 18;

    doc.text(`Subtotal`, 40, y);
    doc.text(formatCurrency(calculateSubtotal()), pageWidth - 170, y);
    y += 16;
    doc.text(`Tax (12%)`, 40, y);
    doc.text(formatCurrency(calculateTax()), pageWidth - 170, y);
    y += 16;
    doc.setFont("helvetica", "bold");
    doc.text(`Total`, 40, y);
    doc.text(formatCurrency(calculateTotal()), pageWidth - 170, y);
    doc.setFont("helvetica", "normal");

    y += 40;
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(10);
    doc.text(
      "Thank you for choosing Movzy. For support, contact support@movzy.com",
      40,
      y
    );

    doc.save(`movzy-invoice-${bookingId || "draft"}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Booking Content */}
      <div className="text-center mt-16 ">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
          Book <span className="text-yellow-500">Your</span> Move
        </h2>

        <div className="w-28 h-1 bg-gradient-to-r from-yellow-500 to-blue-900 mx-auto mb-6 rounded-full shadow-md"></div>

        <p className="text-lg text-gray-600 max-w-7xl mx-auto">
          Schedule your relocation in just a few clicks. Our seamless booking
          process ensures convenience, transparency, and trusted service—every
          step of the way.
        </p>
      </div>

      <div className="min-h-screen py-8">
        <div className="container max-w-7xl mx-auto px-4">
          {/* Progress Bar */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 transform -translate-y-1/2 -z-10"></div>
              <div
                className="absolute top-1/2 left-0 h-1 bg-yellow-500 transform -translate-y-1/2 -z-10 transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>

              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                      currentStep > index
                        ? "bg-yellow-500 border-yellow-500 text-white"
                        : currentStep === index
                        ? "border-yellow-500 bg-white text-yellow-500"
                        : "border-gray-300 bg-white text-gray-400"
                    }`}
                  >
                    <span className="font-bold">{index + 1}</span>
                  </div>
                  <span
                    className={`mt-2 text-sm font-medium ${
                      currentStep >= index ? "text-blue-900" : "text-gray-500"
                    }`}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Booking Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                {/* Step 1: Move Details */}
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-6">
                      Move Details
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Moving From */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaMapMarkerAlt className="inline mr-2 text-blue-600" />
                          Moving From
                        </label>
                        <input
                          type="text"
                          name="movingFrom"
                          value={formData.movingFrom}
                          onChange={handleChange}
                          onBlur={() => handleBlur("movingFrom")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.movingFrom
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="Street address"
                        />
                        {errors.movingFrom && touched.movingFrom && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.movingFrom}
                          </p>
                        )}
                      </div>

                      {/* Moving To */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaMapMarkerAlt className="inline mr-2 text-blue-600" />
                          Moving To
                        </label>
                        <input
                          type="text"
                          name="movingTo"
                          value={formData.movingTo}
                          onChange={handleChange}
                          onBlur={() => handleBlur("movingTo")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.movingTo
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="Street address"
                        />
                        {errors.movingTo && touched.movingTo && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.movingTo}
                          </p>
                        )}
                      </div>

                      {/* Move Date */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaCalendarAlt className="inline mr-2 text-blue-600" />
                          Move Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          onBlur={() => handleBlur("date")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.date
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          min={new Date().toISOString().split("T")[0]}
                        />
                        {errors.date && touched.date && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.date}
                          </p>
                        )}
                      </div>

                      {/* Move Size */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaRuler className="inline mr-2 text-blue-600" />
                          Move Size
                        </label>
                        <select
                          name="moveSize"
                          value={formData.moveSize.size}
                          onChange={handleChange}
                          onBlur={() => handleBlur("moveSize")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.moveSize
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                        >
                          <option value="">Select size</option>
                          <option>Studio Apartment</option>
                          <option>1 Bedroom</option>
                          <option>2 Bedrooms</option>
                          <option>3 Bedrooms</option>
                          <option>4+ Bedrooms</option>
                        </select>
                        {errors.moveSize && touched.moveSize && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.moveSize}
                          </p>
                        )}
                      </div>

                      {/* Truck Type */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaTruck className="inline mr-2 text-blue-600" />
                          Truck Type
                        </label>
                        <select
                          name="truckType"
                          value={formData.truckType.type}
                          onChange={handleChange}
                          onBlur={() => handleBlur("truckType")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.truckType
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                        >
                          <option value="">Select truck</option>
                          <option value="Small">Small (up to 1 bedroom)</option>
                          <option value="Medium">Medium (2-3 bedrooms)</option>
                          <option value="Large">Large (4+ bedrooms)</option>
                        </select>
                        {errors.truckType && touched.truckType && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.truckType}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <MdMiscellaneousServices className="inline mr-2 text-blue-600" />
                          Select Service
                        </label>
                        <select
                          name="selectedService"
                          value={formData.selectedService}
                          onChange={handleChange}
                          onBlur={() => handleBlur("selectedService")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.selectedService
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                        >
                          <option value="">Choose a service</option>
                          {serviceOptions.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                        {errors.selectedService && touched.selectedService && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.selectedService}
                          </p>
                        )}
                        {selectedService && (
                          <p className="text-sm text-green-600 mt-2">
                            Prefilled from your previous selection. You can
                            change it anytime.
                          </p>
                        )}
                      </div>

                      {/* Distance */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaRoad className="inline mr-2 text-blue-600" />
                          Distance (km)
                        </label>
                        <input
                          type="number"
                          name="distance"
                          value={formData.distance}
                          onChange={handleChange}
                          onBlur={() => handleBlur("distance")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.distance
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="e.g. 50"
                          min="1"
                        />
                        {errors.distance && touched.distance && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.distance}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Services */}
                {currentStep === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-6">
                      Additional Services
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Select any additional services you need for your move.
                    </p>

                    <div className="space-y-4">
                      {/* Packing Service */}
                      <div
                        className={`flex items-center justify-between p-4 border rounded-lg transition-colors cursor-pointer ${
                          services.packing
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => toggleService("packing")}
                      >
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                            <FaBoxOpen className="text-blue-600 text-xl" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Packing Service</h3>
                            <p className="text-gray-600 text-sm">
                              Professional packing of all your items
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-900">₹150</p>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              services.packing
                                ? "bg-blue-900 border-blue-900"
                                : "border-gray-300"
                            }`}
                          >
                            {services.packing && (
                              <FaCheck className="text-white text-xs" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Storage Solution */}
                      <div
                        className={`flex items-center justify-between p-4 border rounded-lg transition-colors cursor-pointer ${
                          services.storage
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => toggleService("storage")}
                      >
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                            <FaWarehouse className="text-blue-600 text-xl" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Storage Solution</h3>
                            <p className="text-gray-600 text-sm">
                              Temporary storage for your items
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-900">₹200</p>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              services.storage
                                ? "bg-blue-900 border-blue-900"
                                : "border-gray-300"
                            }`}
                          >
                            {services.storage && (
                              <FaCheck className="text-white text-xs" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Premium Insurance */}
                      <div
                        className={`flex items-center justify-between p-4 border rounded-lg transition-colors cursor-pointer ${
                          services.insurance
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => toggleService("insurance")}
                      >
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                            <FaShieldAlt className="text-blue-600 text-xl" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Premium Insurance</h3>
                            <p className="text-gray-600 text-sm">
                              Full coverage for your valuables
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-900">₹100</p>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              services.insurance
                                ? "bg-blue-900 border-blue-900"
                                : "border-gray-300"
                            }`}
                          >
                            {services.insurance && (
                              <FaCheck className="text-white text-xs" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Cleaning Service */}
                      <div
                        className={`flex items-center justify-between p-4 border rounded-lg transition-colors cursor-pointer ${
                          services.cleaning
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => toggleService("cleaning")}
                      >
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                            <FaBroom className="text-blue-600 text-xl" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Cleaning Service</h3>
                            <p className="text-gray-600 text-sm">
                              Thorough cleaning of your old/new home
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-900">₹120</p>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              services.cleaning
                                ? "bg-blue-900 border-blue-900"
                                : "border-gray-300"
                            }`}
                          >
                            {services.cleaning && (
                              <FaCheck className="text-white text-xs" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Info */}
                {currentStep === 3 && (
                  <div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-6">
                      Your Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaUser className="inline mr-2 text-blue-600" />
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={() => handleBlur("name")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.name
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.name && touched.name && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaEnvelope className="inline mr-2 text-blue-600" />
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={() => handleBlur("email")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.email
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="john@example.com"
                        />
                        {errors.email && touched.email && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaPhone className="inline mr-2 text-blue-600" />
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={() => handleBlur("phone")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="(123) 456-7890"
                        />
                        {errors.phone && touched.phone && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Best Time to Call */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          <FaClock className="inline mr-2 text-blue-600" />
                          Best Time to Call
                        </label>
                        <select
                          name="callTime"
                          value={formData.callTime}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Any time</option>
                          <option value="Morning">Morning (8am - 12pm)</option>
                          <option value="Afternoon">
                            Afternoon (12pm - 5pm)
                          </option>
                          <option value="Evening">Evening (5pm - 8pm)</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="termsAgreed"
                          checked={formData.termsAgreed}
                          onChange={handleChange}
                          className="mt-1 rounded text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-gray-700">
                          I agree to the{" "}
                          <a href="#" className="text-blue-600 hover:underline">
                            terms and conditions
                          </a>
                        </span>
                      </label>
                      {errors.termsAgreed && (
                        <p className="mt-1 text-red-500 text-sm flex items-center">
                          <FaExclamationTriangle className="mr-1" />{" "}
                          {errors.termsAgreed}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 4: Payment */}
                {currentStep === 4 && (
                  <div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-6">
                      Payment Details
                    </h2>

                    <div className="bg-blue-50 p-4 rounded-lg mb-6">
                      <div className="flex items-center">
                        <FaInfoCircle className="text-blue-600 mr-2 flex-shrink-0" />
                        <p className="text-blue-800 text-sm">
                          Your card will not be charged until after the move is
                          completed.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {/* Card Number */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name="cardNumber"
                            value={formatCardNumber(formData.cardNumber)}
                            onChange={handleChange}
                            onBlur={() => handleBlur("cardNumber")}
                            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 pl-12 ${
                              errors.cardNumber
                                ? "border-red-500 focus:ring-red-500"
                                : "border-gray-300 focus:ring-blue-500"
                            }`}
                            placeholder="1234 5678 9012 3456"
                            maxLength="19"
                          />
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <FaCreditCard className="text-gray-400" />
                          </div>
                        </div>
                        {errors.cardNumber && touched.cardNumber && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.cardNumber}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        {/* Expiration Date */}
                        <div>
                          <label className="block text-gray-700 mb-2 font-medium">
                            Expiration Date
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={formatExpiryDate(formData.expiryDate)}
                            onChange={handleChange}
                            onBlur={() => handleBlur("expiryDate")}
                            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                              errors.expiryDate
                                ? "border-red-500 focus:ring-red-500"
                                : "border-gray-300 focus:ring-blue-500"
                            }`}
                            placeholder="MM/YY"
                            maxLength="5"
                          />
                          {errors.expiryDate && touched.expiryDate && (
                            <p className="mt-1 text-red-500 text-sm flex items-center">
                              <FaExclamationTriangle className="mr-1" />{" "}
                              {errors.expiryDate}
                            </p>
                          )}
                        </div>

                        {/* CVV */}
                        <div>
                          <label className="block text-gray-700 mb-2 font-medium">
                            CVV
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              name="cvv"
                              value={formData.cvv}
                              onChange={handleChange}
                              onBlur={() => handleBlur("cvv")}
                              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                                errors.cvv
                                  ? "border-red-500 focus:ring-red-500"
                                  : "border-gray-300 focus:ring-blue-500"
                              }`}
                              placeholder="123"
                              maxLength="3"
                            />
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                              <FaQuestionCircle
                                className="text-gray-400"
                                title="3-digit code on the back of your card"
                              />
                            </div>
                          </div>
                          {errors.cvv && touched.cvv && (
                            <p className="mt-1 text-red-500 text-sm flex items-center">
                              <FaExclamationTriangle className="mr-1" />{" "}
                              {errors.cvv}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Cardholder Name */}
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          name="cardholderName"
                          value={formData.cardholderName}
                          onChange={handleChange}
                          onBlur={() => handleBlur("cardholderName")}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.cardholderName
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:ring-blue-500"
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.cardholderName && touched.cardholderName && (
                          <p className="mt-1 text-red-500 text-sm flex items-center">
                            <FaExclamationTriangle className="mr-1" />{" "}
                            {errors.cardholderName}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Confirmation */}
                {currentStep === 5 && (
                  <div className="py-6 md:py-10">
                    {isSubmitting ? (
                      <div className="py-16 text-center">
                        <div className="inline-flex items-center px-5 py-3 bg-blue-100 text-blue-700 rounded-full shadow">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-700 mr-3"></div>
                          Processing your booking...
                        </div>
                      </div>
                    ) : (
                      <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-6 md:p-8 shadow-xl">
                        <div className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-blue-200/30 blur-2xl"></div>
                        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-200/30 blur-2xl"></div>

                        <div className="relative">
                          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
                            <div className="flex items-start gap-4">
                              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center shadow-inner">
                                <FaCheck className="text-emerald-600 text-2xl" />
                              </div>
                              <div>
                                <h2 className="text-3xl font-extrabold text-slate-900">
                                  Booking Confirmed
                                </h2>
                                <p className="text-slate-600 mt-1 max-w-xl">
                                  Your move is scheduled successfully. Download
                                  your invoice and track booking anytime from
                                  booking history.
                                </p>
                              </div>
                            </div>

                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-200 text-blue-800 font-semibold shadow-sm">
                              <FaFileInvoiceDollar className="text-blue-600" />
                              Booking ID: {bookingId}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                            <div className="lg:col-span-2 bg-white/90 rounded-2xl border border-blue-100 p-5 shadow-sm">
                              <h3 className="text-lg font-bold text-slate-900 mb-4">
                                Move Snapshot
                              </h3>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                                  <p className="text-slate-500 mb-1">
                                    Customer Name
                                  </p>
                                  <p className="font-semibold text-slate-900">
                                    {formData.name || "N/A"}
                                  </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                                  <p className="text-slate-500 mb-1">Move Date</p>
                                  <p className="font-semibold text-slate-900">
                                    {moveDateLabel}
                                  </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                                  <p className="text-slate-500 mb-1">From</p>
                                  <p className="font-semibold text-slate-900">
                                    {formData.movingFrom || "N/A"}
                                  </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                                  <p className="text-slate-500 mb-1">To</p>
                                  <p className="font-semibold text-slate-900">
                                    {formData.movingTo || "N/A"}
                                  </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                                  <p className="text-slate-500 mb-1">
                                    Move + Truck
                                  </p>
                                  <p className="font-semibold text-slate-900">
                                    {formData.moveSize.size || "N/A"} |{" "}
                                    {formData.truckType.type || "N/A"}
                                  </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                                  <p className="text-slate-500 mb-1">
                                    Distance
                                  </p>
                                  <p className="font-semibold text-slate-900">
                                    {formData.distance || 0} km
                                  </p>
                                </div>
                              </div>

                              <div className="mt-5">
                                <p className="text-sm font-semibold text-slate-700 mb-2">
                                  Selected Add-ons
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {selectedAddOns.length > 0 ? (
                                    selectedAddOns.map((addon) => (
                                      <span
                                        key={addon.key}
                                        className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold"
                                      >
                                        {addon.label}
                                      </span>
                                    ))
                                  ) : (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                                      No add-ons selected
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 shadow-lg">
                              <p className="text-xs uppercase tracking-wider text-blue-200 mb-2">
                                Payment Summary
                              </p>
                              <h3 className="text-xl font-bold mb-5">
                                {formatCurrency(calculateTotal().toFixed(0))}
                              </h3>

                              <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-slate-300">
                                  <span>Subtotal</span>
                                  <span>
                                    {formatCurrency(calculateSubtotal().toFixed(0))}
                                  </span>
                                </div>
                                <div className="flex justify-between text-slate-300">
                                  <span>Tax (12%)</span>
                                  <span>{formatCurrency(calculateTax().toFixed(0))}</span>
                                </div>
                                <div className="border-t border-slate-700 pt-3 flex justify-between font-semibold text-base">
                                  <span>Total</span>
                                  <span>
                                    {formatCurrency(calculateTotal().toFixed(0))}
                                  </span>
                                </div>
                              </div>

                              <p className="text-xs text-slate-400 mt-6 leading-relaxed">
                                An invoice PDF is ready. Keep it for payment,
                                support, and reference.
                              </p>
                            </div>
                          </div>

                          <div className="mt-8 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={handleDownloadInvoice}
                              className="px-6 py-3 bg-blue-900 text-white font-semibold rounded-xl hover:bg-blue-800 transition-colors shadow-md inline-flex items-center"
                            >
                              <FaDownload className="mr-2" />
                              Download Invoice
                            </button>
                            <button
                              onClick={() => navigate("/booking-history")}
                              className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-md inline-flex items-center"
                            >
                              <FaHistory className="mr-2" /> View Booking
                              History
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              {currentStep < 5 && (
                <div className="flex justify-between">
                  <button
                    onClick={prevStep}
                    className={`px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center ${
                      currentStep === 1 ? "invisible" : ""
                    }`}
                  >
                    <FaArrowLeft className="mr-2" /> Previous
                  </button>

                  <button
                    onClick={nextStep}
                    className="px-8 py-3 bg-gradient-to-r from-blue-900 to-blue-700 text-white font-medium rounded-lg hover:from-blue-800 hover:to-blue-600 transition-all shadow-md flex items-center"
                    disabled={isSubmitting}
                  >
                    {currentStep === 4 ? "Complete Booking" : "Next Step"}
                    {currentStep === 4 ? (
                      <FaCheck className="ml-2" />
                    ) : (
                      <FaArrowRight className="ml-2" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h2 className="text-xl font-bold text-blue-900 mb-6 pb-4 border-b">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {formData.selectedService && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service</span>
                      <span className="font-medium">
                        {formData.selectedService}
                      </span>
                    </div>
                  )}

                  {formData.moveSize.size && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        {formData.moveSize.size}
                      </span>
                      <span>₹{formData.moveSize.price}</span>
                    </div>
                  )}

                  {formData.truckType.type && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        {formData.truckType.type} Truck
                      </span>
                      <span>₹{formData.truckType.price}</span>
                    </div>
                  )}

                  {formData.distance && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Distance ({formData.distance} km)
                      </span>
                      <span>
                        ₹{(parseInt(formData.distance) || 0) * perKmCost}
                      </span>
                    </div>
                  )}

                  {services.packing && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Packing Service</span>
                      <span className="font-medium">₹150.00</span>
                    </div>
                  )}

                  {services.storage && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Storage Solution</span>
                      <span className="font-medium">₹200.00</span>
                    </div>
                  )}

                  {services.insurance && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Premium Insurance</span>
                      <span className="font-medium">₹100.00</span>
                    </div>
                  )}

                  {services.cleaning && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cleaning Service</span>
                      <span className="font-medium">₹120.00</span>
                    </div>
                  )}

                  <div className="pt-4 border-t">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">
                        ₹{calculateSubtotal()}
                      </span>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-gray-600">Tax (12%)</span>
                      <span className="font-medium">
                        ₹{calculateTax().toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold pt-4 border-t">
                  <span>Total</span>
                  <span className="text-blue-900">
                    ₹{calculateTotal().toFixed(0)}
                  </span>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start">
                    <FaShieldAlt className="text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-blue-800 text-sm">
                      Your booking is protected by our satisfaction guarantee.
                      All moves are insured for your peace of mind.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold text-blue-900 mb-3">
                    Your Move Specialist
                  </h3>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 border-2 border-dashed border-blue-300">
                      <span className="font-bold text-blue-800">MR</span>
                    </div>
                    <div>
                      <h4 className="font-bold">Michael Rodriguez</h4>
                      <p className="text-gray-600 text-sm">
                        5+ years experience
                      </p>
                      <div className="flex text-yellow-400 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <FaCheckCircle
                            key={i}
                            className={`text-sm ${
                              i < 4 ? "text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
