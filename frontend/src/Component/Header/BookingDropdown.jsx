import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaChevronDown } from "react-icons/fa";

const BookingDropdown = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <li ref={dropdownRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center text-blue-900 font-medium hover:text-yellow-500 transition-colors py-2"
      >
        <FaPhoneAlt className="mr-2" /> Booking
        <FaChevronDown
          className={`ml-1 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 z-50">
          <li>
            <Link
              to="/booking"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-yellow-600"
              onClick={() => setOpen(false)}
            >
              Booking
            </Link>
          </li>
          <li>
            <Link
              to="/booking-history"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-yellow-600"
              onClick={() => setOpen(false)}
            >
              Booking History
            </Link>
          </li>
        </ul>
      )}
    </li>
  );
};

export default BookingDropdown;
