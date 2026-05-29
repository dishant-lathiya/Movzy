import { Link, useLocation, useNavigate } from "react-router-dom";

const ScrollFooter = ({  href, label }) => {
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
      className="text-blue-100 hover:text-yellow-400 transition-colors"
    >
     {label}
    </a>
  );
};

export default ScrollFooter;
