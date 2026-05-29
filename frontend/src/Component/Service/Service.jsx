import React from "react";
import {
  FaHome,
  FaBuilding,
  FaCar,
  FaBoxOpen,
  FaTruckLoading,
  FaPlane,
  FaStar,
  FaQuoteLeft,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ServicesPage = () => {
  const services = [
    {
      id: 1,
      title: "Home Shifting",
      icon: <FaHome className="text-4xl text-blue-900" />,
      description:
        "Stress-free residential moving with professional packing, careful handling, and timely delivery of all your household items.",
      features: [
        "Full packing service",
        "Furniture disassembly",
        "Special care for fragile items",
        "Door-to-door delivery",
      ],
      gradient: "from-blue-100 to-blue-50",
    },
    {
      id: 2,
      title: "Office Relocation",
      icon: <FaBuilding className="text-4xl text-blue-900" />,
      description:
        "Efficient office moves with minimal downtime. We handle IT equipment, furniture, and confidential documents securely.",
      features: [
        "After-hours moving",
        "IT equipment handling",
        "Furniture installation",
        "Data security protocols",
      ],
      gradient: "from-yellow-100 to-yellow-50",
    },
    {
      id: 3,
      title: "Vehicle Transport",
      icon: <FaCar className="text-4xl text-blue-900" />,
      description:
        "Safe and insured transportation of cars, bikes, and other vehicles nationwide using specialized carriers.",
      features: [
        "Door-to-door delivery",
        "Enclosed trailers",
        "Insurance coverage",
        "Real-time tracking",
      ],
      gradient: "from-green-100 to-green-50",
    },
    {
      id: 4,
      title: "Packing & Unpacking",
      icon: <FaBoxOpen className="text-4xl text-blue-900" />,
      description:
        "Professional packing services using high-quality materials to ensure maximum protection for your valuables.",
      features: [
        "Custom packing solutions",
        "Fragile item specialists",
        "Labeling system",
        "Unpacking service",
      ],
      gradient: "from-purple-100 to-purple-50",
    },
    {
      id: 5,
      title: "Loading & Unloading",
      icon: <FaTruckLoading className="text-4xl text-blue-900" />,
      description:
        "Expert loading and unloading services with proper equipment to handle heavy and bulky items safely.",
      features: [
        "Furniture pads & straps",
        "Appliance handling",
        "Heavy item specialists",
        "Stair climbing equipment",
      ],
      gradient: "from-red-100 to-red-50",
    },
    {
      id: 6,
      title: "International Moving",
      icon: <FaPlane className="text-4xl text-blue-900" />,
      description:
        "Seamless global relocation services with customs clearance, documentation, and door-to-door delivery worldwide.",
      features: [
        "Customs assistance",
        "Documentation handling",
        "Sea & air freight",
        "Destination services",
      ],
      gradient: "from-indigo-100 to-indigo-50",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Patel",
      location: "Ahmedabad",
      content:
        "Movzy made our relocation from Ahmedabad to Mumbai seamless. Their team handled everything.",
      rating: 5,
      imgs: "https://i1.sndcdn.com/avatars-000386314577-fen911-t500x500.jpg",
    },
    {
      id: 2,
      name: "Priya Sharma",
      location: "Surat",
      content:
        "The packing service was exceptional! All our fragile items arrived safely without a single scratch.",
      rating: 5,
      imgs: "https://nasledie-tereka.ru/wp-content/uploads/2016/06/home_snapshot_ourteam_3-768x780.jpg",
    },
    {
      id: 3,
      name: "Vikram Mehta",
      location: "Vadodara",
      content:
        "Office relocation completed in just 2 days with zero downtime. Highly professional service.",
      rating: 4,
      imgs: "https://media.creativemornings.com/uploads/user/avatar/49419/Bechtel_Profile_Square.jpg",
    },
  ];


  const navigate = useNavigate();
  return (
    <div className="min-h-screen max-w-7xl mx-auto" id="services">
      {/* Services Grid */}
      <div className="px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Our Comprehensive <span className="text-yellow-500">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-yellow-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-7xl mx-auto">
            From local home moves to international relocations, we provide
            end-to-end solutions with professional care and precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-gray-100 relative"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${service.gradient}`}
              ></div>

              <div className="p-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-md flex items-center justify-center mb-6">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                    <FaArrowRight className="text-yellow-500 mr-2" /> Key
                    Features
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                          <svg
                            className="w-3 h-3 text-blue-800"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="3"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                        </span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() =>
                    navigate("/booking", {
                      state: { selectedService: service.title },
                    })
                  }
                  className="w-full py-3 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-medium rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 flex items-center justify-center group"
                >
                  Book Now
                  <svg
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className=" py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              What Our <span className="text-yellow-500">Customers</span> Say
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-yellow-500 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-600 max-w-7xl mx-auto">
              Don't just take our word for it. Hear from customers who've
              experienced the Movzy difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-yellow-400 mb-4">
                  <FaQuoteLeft className="text-3xl opacity-20" />
                </div>
                <p className="text-gray-700 mb-6 italic">
                  {testimonial.content}
                </p>

                <div className="flex items-center">
                  <img
                    src={testimonial.imgs}
                    alt=""
                    className=" rounded-xl w-20 h-20"
                  />
                  <div className="ml-4">
                    <h4 className="font-bold text-blue-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {testimonial.location}
                    </p>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${
                            i < testimonial.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          } text-sm`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
