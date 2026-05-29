import { Link, useLocation } from "react-router-dom";

const FooterHome = () => {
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
          className="text-blue-100 hover:text-yellow-400 transition-colors"
        >
           Home
        </a>
      </li>
    );
  }

  // Not on homepage → navigate to "/"
  return (
    <li>
      <Link
        to="/"
        className="text-blue-100 hover:text-yellow-400 transition-colors"
      >
         Home
      </Link>
    </li>
  );
};

export default FooterHome;
