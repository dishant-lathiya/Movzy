import { Link, useLocation, useNavigate } from "react-router-dom";

const ScrollLink = ({ to, href, icon: Icon, label }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (location.pathname === "/") {
      // Already on home → smooth scroll
      e.preventDefault();
      const section = document.querySelector(href);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Not on home → navigate to home & scroll after
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        const section = document.querySelector(href);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 300); // small delay so homepage load thayi jai
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="flex items-center text-blue-900 font-medium hover:text-yellow-500 transition-colors py-2"
    >
      <Icon className="mr-2" /> {label}
    </a>
  );
};

export default ScrollLink;
