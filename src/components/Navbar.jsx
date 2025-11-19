import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const activeLink = location.pathname;

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Book Online", path: "/online" },
    { name: "Cleaning", path: "/cleaning" },
    { name: "Pest Control", path: "/pest-control" },
    { name: "FAQS", path: "/faq" },
    { name: "Contact", path: "/contact" },
    { name: "Blog", path: "/blog" }
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-lg shadow-xl"
            : "bg-black/20 backdrop-blur-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-3">
          {/* LOGO */}
          <Link to="/" onClick={closeMobileMenu}>
            <img
              src="/logo.png"
              alt="Logo"
              className={`h-14 md:h-16 transition-all duration-500 ${
                isScrolled ? "brightness-0" : ""
              }`}
            />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`
                  relative px-4 py-2 text-sm uppercase font-semibold transition-all duration-300 group
                  ${
                    activeLink === item.path
                      ? isScrolled
                        ? "text-red-600"
                        : "text-white"
                      : isScrolled
                      ? "text-gray-700 hover:text-red-600"
                      : "text-gray-200 hover:text-white"
                  }
                `}
              >
                {item.name}
                <span
                  className={`
                    absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-current
                    transition-all duration-300 group-hover:w-8
                    ${activeLink === item.path ? "w-8" : ""}
                  `}
                />
              </Link>
            ))}
          </div>

          {/* DESKTOP CTA */}
          <div className="hidden xl:block">
            <Link to="/contact">
              <button
                className={`
                  px-7 py-3 rounded-xl font-semibold relative overflow-hidden transition-all
                  ${
                    isScrolled
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "bg-red-700 text-white hover:bg-red-600"
                  }
                `}
              >
                Contact Us
              </button>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`
              xl:hidden w-10 h-10 flex flex-col justify-center items-center rounded-lg transition-all
              ${isScrolled ? "bg-gray-200" : "bg-white/20"}
            `}
          >
            <span
              className={`w-6 h-0.5 transition-all duration-300 ${
                isScrolled ? "bg-gray-700" : "bg-white"
              } ${isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}
            />
            <span
              className={`w-6 h-0.5 mt-1.5 transition-all duration-300 ${
                isScrolled ? "bg-gray-700" : "bg-white"
              } ${isMobileMenuOpen ? "-rotate-45 -translate-y-1" : ""}`}
            />
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`
            xl:hidden absolute left-0 right-0 top-full bg-white/95 backdrop-blur-lg
            shadow-xl rounded-b-2xl transition-all duration-500 overflow-hidden
            ${isMobileMenuOpen ? "max-h-[450px] opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={closeMobileMenu}
                className={`
                  block px-4 py-3 rounded-lg text-sm font-semibold uppercase
                  transition-all duration-300 border-l-4
                  ${
                    activeLink === item.path
                      ? "bg-red-50 text-red-600 border-red-600"
                      : "text-gray-700 hover:bg-gray-100 border-transparent"
                  }
                `}
              >
                {item.name}
              </Link>
            ))}

            {/* MOBILE CTA */}
            <Link to="/contact" onClick={closeMobileMenu}>
              <button className="w-full mt-3 py-3 bg-red-600 text-white rounded-lg font-semibold shadow-md hover:bg-red-700 transition">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* MOBILE BACKDROP */}
      <div
        onClick={closeMobileMenu}
        className={`xl:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
    </>
  );
};

export default Navbar;
