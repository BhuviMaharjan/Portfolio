import { NavLink } from "react-router-dom";
import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    navbar: {
      display: "flex",
      flexDirection: "column",
      gap: isMobile ? "1rem" : "0",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      background: "#4F6815",
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      fontFamily: "'Montserrat', 'Poppins', sans-serif",
    },
    topRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%",
    },
    logo: {
      width: "50px",
      height: "50px",
      backgroundImage: "url('/logo.png')",
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
    },
    navLinks: {
      fontWeight: "700",
      display: isMobile ? "none" : "flex",
      gap: "1.5rem",
      listStyle: "none",
      alignItems: "center",
    },
    navLink: (isHovered) => ({
      color: isHovered ? "gold" : "white",
      textDecoration: "none",
      cursor: "pointer",
      transition: "all 0.3s ease",
      fontWeight: isHovered ? "700" : "600",
      transform: isHovered ? "scale(1.1)" : "scale(1)",

      
   }),

    ctaLink: {
      padding: "0.5rem 1rem",
      borderRadius: "15px",
      backgroundColor: "gold",
      color: "white",
      fontWeight: "600",
      textDecoration: "none",
    },
    hamburger: {
      display: isMobile ? "block" : "none",
      fontSize: "1.8rem",
      cursor: "pointer",
      background: "none",
      border: "none",
      color: "white",
    },
    mobileMenu: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      width: "100%",
      background: "#7a9735ff",
      padding: "1rem",
      borderRadius: "8px",
    },
  };

  const links = [
    { name: "ABOUT ME", path: "/about" },
    { name: "SKILLS", path: "/skills" },
    { name: "PROJECTS", path: "/projects" },
    { name: "RESUME", path: "/Resume.pdf", external: true },
    { name: "GET IN TOUCH!", path: "/contact" },
  ];

  const getLinkStyle = (link, index) => {
    if (link === "GET IN TOUCH!") return styles.ctaLink;
    return styles.navLink(hoveredLink === index);
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.topRow}>
        {/* Logo */}
        <NavLink to="/" style={styles.logo}></NavLink>

        {/* Desktop Links */}
        {!isMobile && (
          <ul style={styles.navLinks}>
            {links.map((link, index) => (
              <li key={index}>
                {link.external ? (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={getLinkStyle(link.name, index)}
                    onMouseEnter={() => setHoveredLink(index)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    {link.name}
                  </a>
                ) : (
                  <NavLink
                    to={link.path}
                    style={getLinkStyle(link.name, index)}
                    onMouseEnter={() => setHoveredLink(index)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    {link.name}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Hamburger Button */}
        {isMobile && (
          <button
            style={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && menuOpen && (
        <ul style={styles.mobileMenu}>
          {links.map((link, index) => (
            <li key={index}>
              {link.external ? (
                <a
                  href={link.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={getLinkStyle(link.name, index)}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              ) : (
                <NavLink
                  to={link.path}
                  style={getLinkStyle(link.name, index)}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
