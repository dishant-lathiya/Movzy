import React, { useState, useEffect } from "react";
import {
  FaTruckMoving,
  FaBoxes,
  FaDollarSign,
  FaRoute,
  FaUser,
  FaBars,
  FaTimes,
  FaEye,
  FaEyeSlash,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import BookingDropdown from "./BookingDropdown";
import ScrollLink from "./ScrollLink";
import HomeNavItem from "./HomeNavItem";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Login & Register states
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Error states
  const [loginErrors, setLoginErrors] = useState({});
  const [registerErrors, setRegisterErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [user, setUser] = useState(null); // store logged-in user

  // Load user if already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    if (!user) return;

    let isCancelled = false;

    const invalidateSession = () => {
      if (isCancelled) return;
      setUser(null);
      localStorage.removeItem("user");
      toast.error("Your account was removed. Please login again.", {
        id: "account-removed",
      });
      setIsModalOpen(true);
      setActiveTab("login");
      setIsMobileMenuOpen(false);
    };

    const validateSession = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/validate-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user?.userId,
            email: user?.email,
            fullName: user?.fullName,
          }),
        });

        if (res.status === 404 || res.status === 401) {
          invalidateSession();
          return;
        }

        if (!res.ok) return;

        const data = await res.json();
        if (!data?.valid || !data?.user) return;

        const nextUserId = data.user._id || "";
        const nextFullName = data.user.fullName || "";
        const nextEmail = data.user.email || "";

        if (
          user?.userId !== nextUserId ||
          user?.fullName !== nextFullName ||
          user?.email !== nextEmail
        ) {
          const updatedUser = {
            ...user,
            userId: nextUserId,
            fullName: nextFullName,
            email: nextEmail,
          };
          setUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }
      } catch (error) {
        // Ignore transient network errors; keep current session.
      }
    };

    validateSession();
    const intervalId = setInterval(validateSession, 20000);
    const onFocus = () => validateSession();
    window.addEventListener("focus", onFocus);

    return () => {
      isCancelled = true;
      clearInterval(intervalId);
      window.removeEventListener("focus", onFocus);
    };
  }, [user]);

  const openModal = (tab = "login") => {
    setIsModalOpen(true);
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    // Reset all errors and messages when opening modal
    setLoginErrors({});
    setRegisterErrors({});
    setApiError("");
    setApiSuccess("");
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setLoginData({ email: "", password: "" });
    setRegisterData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
    setLoginErrors({});
    setRegisterErrors({});
    setApiError("");
    setApiSuccess("");
  };

  useEffect(() => {
    if (location.state?.openLoginModal) {
      setIsModalOpen(true);
      setActiveTab(location.state.authTab || "login");
      setIsMobileMenuOpen(false);
      setLoginErrors({});
      setRegisterErrors({});
      setApiError("");
      setApiSuccess("");
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  // Disable background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    // Clear errors when switching tabs
    setLoginErrors({});
    setRegisterErrors({});
    setApiError("");
    setApiSuccess("");
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Validations for Login
  const validateLogin = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!loginData.email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(loginData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!loginData.password) {
      errors.password = "Password is required";
    }

    return errors;
  };

  // Validations for Register
  const validateRegister = () => {
    const errors = {};
    const { fullName, email, phone, password, confirmPassword } = registerData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!fullName.trim()) {
      errors.fullName = "Full Name is required";
    } else if (fullName.trim().length < 2) {
      errors.fullName = "Full Name should be at least 2 characters";
    }

    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!phoneRegex.test(phone)) {
      errors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    return errors;
  };

  // Handle input changes with validation
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });

    // Clear error when user types
    if (loginErrors[name]) {
      setLoginErrors({ ...loginErrors, [name]: "" });
    }
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      // Allow only digits and limit to 10 characters
      const digitsOnly = value.replace(/\D/g, "");
      if (digitsOnly.length <= 10) {
        setRegisterData({ ...registerData, [name]: digitsOnly });
      }
    } else {
      setRegisterData({ ...registerData, [name]: value });
    }
  };

  // API calls
  const handleRegister = async () => {
    const errors = validateRegister();
    if (Object.keys(errors).length > 0) {
      setRegisterErrors(errors);
      toast.error("Please fix registration form errors", {
        id: "register-validation",
      });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        fullName: registerData.fullName,
        email: registerData.email,
        phone: registerData.phone,
        password: registerData.password,
      });

      setApiSuccess(
        res.data.message || "Registration successful! Please login."
      );
      setApiError("");
      setRegisterErrors({});
      toast.success(res.data.message || "Registration successful");

      // Clear form after successful registration
      setRegisterData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      // Switch to login tab after a delay
      setTimeout(() => {
        setActiveTab("login");
        setApiSuccess("");
      }, 2000);
    } catch (err) {
      const message =
        err.response?.data?.message || "Something went wrong during registration";
      setApiError(message);
      setApiSuccess("");
      toast.error(message);
    }
  };

  const handleLogin = async () => {
    const errors = validateLogin();
    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      toast.error("Please enter valid login details", { id: "login-validation" });
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        loginData
      );

      setApiSuccess(res.data.message || "Login successful!");
      setApiError("");
      setLoginErrors({});
      toast.success(res.data.message || "Login successful");

      // Assuming backend returns { message, fullName, token }
      const loggedUser = {
        userId: res.data.userId || "",
        fullName: res.data.fullName || "User",
        email: res.data.email || "",
        token: res.data.token || "",
      };

      // Delay closing to show success message
      setTimeout(() => {
        setUser(loggedUser);
        localStorage.setItem("user", JSON.stringify(loggedUser));
        closeModal();
      }, 1500);
    } catch (err) {
      const message = err.response?.data?.message || "Invalid email or password";
      setApiError(message);
      setApiSuccess("");
      toast.error(message);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
  };

  const handleForgot = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email first", { id: "forgot-email" });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        setApiSuccess(
          `Click here to reset password: http://localhost:3000/reset-password/${data.token}`
        );
        setApiError("");
        setEmail("");
        toast.success("Reset link generated");
      } else {
        const message = data.message || "Unable to generate reset link";
        setApiError(message);
        setApiSuccess("");
        toast.error(message);
      }
    } catch (err) {
      setApiError("Unable to generate reset link");
      setApiSuccess("");
      toast.error("Unable to generate reset link");
    }
  };

  // Reset password submit
  const handleReset = async () => {
    if (!token || !newPassword) {
      toast.error("Token and new password are required", { id: "reset-required" });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setApiSuccess("");
        setApiError("");
        setNewPassword("");
        setToken("");
        toast.success("Password reset successful");
        setActiveTab("login");
      } else {
        const message = data.message || "Password reset failed";
        setApiError(message);
        setApiSuccess("");
        toast.error(message);
      }
    } catch (err) {
      setApiError("Something went wrong");
      setApiSuccess("");
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white bg-opacity-95 shadow-lg border-b-3 px-10 border-yellow-500">
        {/* Existing header code remains unchanged */}
        <div className="container mx-auto flex justify-between items-center px-4 py-3 md:px-6">
          <div className="flex items-center">
            <FaTruckMoving className="text-2xl md:text-3xl text-blue-900 mr-2" />
            <h1 className="text-xl md:text-2xl font-bold text-blue-900">
              Mov<span className="text-yellow-500">zy</span>
            </h1>
          </div>

          <nav className="relative">
            <ul
              className={`md:flex space-y-4 md:space-y-0 md:space-x-6 absolute md:static left-0 right-0 bg-white md:bg-transparent shadow-md md:shadow-none p-6 md:p-0 transition-all duration-300 ease-in-out ${
                isMobileMenuOpen
                  ? "top-full opacity-100 visible"
                  : "top-[-500px] md:top-0 opacity-0 md:opacity-100 invisible md:visible"
              }`}
            >
              <HomeNavItem />

              <li>
                <ScrollLink href="#services" icon={FaBoxes} label="Services" />
              </li>
              <li>
                <ScrollLink href="#about" icon={FaDollarSign} label="About" />
              </li>
              <li>
                <ScrollLink href="#contact" icon={FaRoute} label="Contact" />
              </li>
              <li>
                <BookingDropdown />
              </li>
            </ul>
            <button
              className="md:hidden text-blue-900 text-2xl z-50"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            {!user ? (
              <>
                <button
                  className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-900 to-red-800 text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all"
                  onClick={() => openModal("login")}
                >
                  <FaUser className="mr-2" /> Login
                </button>
              </>
            ) : (
              <div className="relative group">
                {/* Main button showing username */}
                <button className="flex items-center px-4 py-2 bg-blue-900 text-white font-medium rounded-full shadow-lg">
                  <FaUser className="mr-2" />{" "}
                  {user?.fullName
  ? user.fullName.charAt(0).toUpperCase() + user.fullName.slice(1)
  : "User"}

                </button>

                {/* Dropdown menu */}
                <div className="absolute right-0 mt-2 w-52 bg-white border rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 transition-all duration-200 origin-top">
                  <div className="px-4 py-3 border-b">
                    <div className="flex items-center space-x-3">
                      <FaUser className="text-blue-900 text-xl" />
                      <span className="font-semibold text-gray-800">
                     {user?.fullName
  ? user.fullName.charAt(0).toUpperCase() + user.fullName.slice(1)
  : "User"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate("/profile")}
                    className="w-full text-left px-4 py-3 text-blue-900 hover:bg-blue-50 font-medium transition-colors flex items-center gap-2"
                  >
                    <FaUser className="text-sm" /> My Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-red-600 hover:bg-gray-100 rounded-b-xl font-medium transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Enhanced Login/Register Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-[100] transition-opacity duration-300 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden transform transition-transform duration-300 scale-70"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 py-6 px-6 text-center relative">
              <h3 className="text-2xl font-bold text-white">
                Welcome to Mov<span className="text-yellow-400">zy</span>
              </h3>
              <p className="text-blue-100 mt-1">Your trusted moving partner</p>
              <button
                className="absolute top-4 right-4 text-white text-xl hover:text-yellow-400 transition-colors"
                onClick={closeModal}
              >
                <FaTimes />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b">
              <button
                className={`flex-1 py-4 font-semibold transition-colors ${
                  activeTab === "login"
                    ? "text-blue-900 border-b-2 border-yellow-500"
                    : "text-gray-500 hover:text-blue-700"
                }`}
                onClick={() => switchTab("login")}
              >
                Login
              </button>
              <button
                className={`flex-1 py-4 font-semibold transition-colors ${
                  activeTab === "register"
                    ? "text-blue-900 border-b-2 border-yellow-500"
                    : "text-gray-500 hover:text-blue-700"
                }`}
                onClick={() => switchTab("register")}
              >
                Register
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6">
              {activeTab === "login" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        loginErrors.email
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                      placeholder="Enter your email"
                    />
                    {loginErrors.email && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {loginErrors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          loginErrors.password
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:ring-blue-500"
                        }`}
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-3.5 text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    {loginErrors.password && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {loginErrors.password}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white py-3 rounded-lg font-semibold shadow-md transition-all duration-300 flex items-center justify-center mt-2"
                  >
                    <FaUser className="mr-2" /> Login to Account
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab("forgot");
                    }}
                    className="mt-3 w-full flex items-center justify-center gap-2 text-blue-700 font-medium bg-blue-50 hover:bg-blue-100 py-2 rounded-lg shadow-sm border border-blue-200 transition-all duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-blue-700"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
                      />
                    </svg>
                    Forgot your password?
                  </button>
                </div>
              )}

              {activeTab === "register" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={registerData.fullName}
                      onChange={handleRegisterChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        registerErrors.fullName
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                      placeholder="Enter your full name"
                    />
                    {registerErrors.fullName && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {registerErrors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={registerData.email}
                      onChange={handleRegisterChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        registerErrors.email
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                      placeholder="Enter your email"
                    />
                    {registerErrors.email && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {registerErrors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={registerData.phone}
                      onChange={handleRegisterChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        registerErrors.phone
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                      placeholder="Enter your 10-digit phone number"
                    />
                    {registerErrors.phone && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {registerErrors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={registerData.password}
                        onChange={handleRegisterChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          registerErrors.password
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:ring-blue-500"
                        }`}
                        placeholder="Create a password (min. 6 characters)"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-3.5 text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    {registerErrors.password && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {registerErrors.password}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={registerData.confirmPassword}
                        onChange={handleRegisterChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          registerErrors.confirmPassword
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:ring-blue-500"
                        }`}
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-3.5 text-gray-500"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    {registerErrors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <FaExclamationTriangle className="mr-1" />{" "}
                        {registerErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={handleRegister}
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white py-3 rounded-lg font-semibold shadow-md transition-all duration-300 mt-2"
                  >
                    Create Account
                  </button>
                </div>
              )}

              {activeTab === "forgot" && (
                <div className="space-y-4">
                  {!apiSuccess && (
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-500"
                      />
                    </div>
                  )}
                  <button
                    onClick={handleForgot}
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white py-3 rounded-lg font-semibold shadow-md transition-all duration-300"
                  >
                    Send Reset Link
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab("login");
                    }}
                    aria-label="Back to Login"
                    className="mt-3 w-full flex items-center justify-center gap-2 text-blue-700 font-medium bg-blue-50 hover:bg-blue-100 py-2 rounded-lg shadow-sm border border-blue-200 transition-all duration-300"
                  >
                    {/* Left arrow icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-blue-700"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 19l-7-7 7-7"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 12h18"
                      />
                    </svg>
                    Back to Login
                  </button>
                </div>
              )}

              {activeTab === "reset" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={handleReset}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 rounded-lg font-semibold shadow-md transition-all duration-300"
                  >
                    Reset Password
                  </button>
                  <p
                    onClick={() => setActiveTab("login")}
                    className="text-blue-700 hover:text-blue-900 text-sm text-center cursor-pointer mt-2"
                  >
                    Back to Login
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;

