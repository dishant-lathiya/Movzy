import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTruckMoving,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { motion } from "framer-motion";
import ScrollLink from "../Header/ScrollLink";
import FooterHome from "./FooterHome";
import ScrollFooter from "./ScrollFooter";
import BookingDropdown from "../Header/BookingDropdown";
import BookingFooter from "./BookingFooter";
import { useNavigate } from "react-router-dom";

function Footer() {
  const services = [
    {
      id: 1,
      title: "Home Shifting",
    },
    {
      id: 2,
      title: "Office Relocation",
    },
    {
      id: 3,
      title: "Vehicle Transport",
    },
    {
      id: 4,
      title: "Packing & Unpacking",
    },
    {
      id: 5,
      title: "Loading & Unloading",
    },
    {
      id: 6,
      title: "International Moving",
    },
  ];

    const navigate = useNavigate();
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white pt-16 pb-8 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <FaTruckMoving className="text-2xl text-yellow-400 mr-2" />
              <h2 className="text-2xl font-bold">
                Mov<span className="text-yellow-400">zy</span>
              </h2>
            </div>
            <p className="text-blue-100 mb-6">
              Professional moving services with a personal touch. We make
              relocation stress-free and efficient for homes and businesses.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ y: -5, color: "#F59E0B" }}
                href="#"
                className="text-white hover:text-yellow-400 transition-colors"
              >
                <FaFacebook className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ y: -5, color: "#F59E0B" }}
                href="#"
                className="text-white hover:text-yellow-400 transition-colors"
              >
                <FaTwitter className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ y: -5, color: "#F59E0B" }}
                href="#"
                className="text-white hover:text-yellow-400 transition-colors"
              >
                <FaInstagram className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ y: -5, color: "#F59E0B" }}
                href="#"
                className="text-white hover:text-yellow-400 transition-colors"
              >
                <FaLinkedin className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ y: -5, color: "#F59E0B" }}
                href="#"
                className="text-white hover:text-yellow-400 transition-colors"
              >
                <FaWhatsapp className="text-xl" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative pb-2 after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-yellow-400">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <motion.li whileHover={{ x: 5 }}>
                <FooterHome />
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <ScrollFooter href="#services" label="Services" />
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <ScrollFooter href="#about" label="About" />
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <ScrollFooter href="#contact" label="Contact" />
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <BookingFooter />
              </motion.li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative pb-2 after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-yellow-400">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <motion.li key={service.id} whileHover={{ x: 5 }}>
                  <button
                    onClick={() =>
                      navigate("/booking", {
                        state: { selectedService: service.title },
                      })
                    }
                    className="text-blue-100 hover:text-yellow-400 transition-colors"
                  >
                    {service.title}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative pb-2 after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-yellow-400">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-yellow-400 mt-1 mr-4" />
                <span className="text-blue-100">
                  123 Moving Street, Suite 101
                  <br />
                  Ahmedabad, Gujarat 380001
                </span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-yellow-400 mr-4" />
                <span className="text-blue-100">+1 (123) 456-7890</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-yellow-400 mr-4" />
                <span className="text-blue-100">info@movzy.com</span>
              </li>
            </ul>

          
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-800 mt-12 pt-8 text-center text-blue-200">
          <p>
            &copy; {new Date().getFullYear()} Movzy Moving Services. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
