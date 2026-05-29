import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const HomeNavItem = () => {
  const location = useLocation();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (location.pathname === "/") {
    // Already on homepage → scroll to top
    return (
      <li>
        <a
          href="#"
          onClick={scrollToTop}
          className="flex items-center text-blue-900 font-medium hover:text-yellow-500 transition-colors py-2"
        >
          <FaHome className="mr-2" /> Home
        </a>
      </li>
    );
  }

  // Not on homepage → navigate to "/"
  return (
    <li>
      <Link
        to="/"
        className="flex items-center text-blue-900 font-medium hover:text-yellow-500 transition-colors py-2"
      >
        <FaHome className="mr-2" /> Home
      </Link>
    </li>
  );
};

export default HomeNavItem;
