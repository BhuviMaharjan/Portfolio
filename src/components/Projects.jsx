import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const styles = {
    section: {
      padding: "5rem 10%",
      background: "#f1ecdfff",
      fontFamily: "'Montserrat', sans-serif",
      color: "#1a1a1a",
    },
    heading: {
      fontSize: "3rem",
      fontWeight: "700",
      color: "#3a473aff",
      marginBottom: "3rem",
      textAlign: "center",
      borderBottom: "3px solid #4F6815",
      paddingBottom: "0.5rem",
      display: "inline-block",
      marginLeft: "auto",
      marginRight: "auto",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "2rem",
    },
    card: {
      background: "white",
      borderRadius: "12px",
      border: "1px solid #eee",
      overflow: "hidden",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      display: "flex",
      flexDirection: "column",
      color: "#333",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    },
    cardHover: {
      transform: "translateY(-8px)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    },
    image: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
    },
    content: {
      padding: "1.5rem",
      flex: "1",
    },
    title: {
      fontSize: "1.4rem",
      fontWeight: "600",
      marginBottom: "0.8rem",
      color: "black",
    },
    description: {
      fontSize: "1rem",
      color: "#444",
      marginBottom: "1rem",
      lineHeight: "1.5",
    },
    tech: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.6rem",
      marginBottom: "1rem",
    },
    pill: {
      padding: "0.3rem 0.8rem",
      borderRadius: "20px",
      background: "#f3f3f3",
      color: "#333",
      fontSize: "0.85rem",
      fontWeight: "700",
      border: "1px solid #4F6815",
    },
    buttons: {
      display: "flex",
      gap: "1rem",
      marginTop: "auto",
    },
    button: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      padding: "0.6rem 1rem",
      borderRadius: "25px",
      border: "1px solid #4F6815",
      fontSize: "0.9rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      textDecoration: "none",
    },
    githubBtn: {
      background: "transparent",
      color: "#4F6815",
    },
    liveBtn: {
      background: "#4F6815",
      color: "white",
    },
    btnHover: {
      transform: "scale(1.05)",
      opacity: 0.9,
    },
    viewMoreWrapper: {
      textAlign: "center",
      marginTop: "3rem",
    },
    viewMoreBtn: {
      padding: "0.8rem 2rem",
      borderRadius: "25px",
      border: "1px solid #4F6815",
      background: "transparent",
      color: "#4F6815",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    viewMoreBtnHover: {
      background: "#4F6815",
      color: "white",
      transform: "scale(1.05)",
    },
  };

  const [hovered, setHovered] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "NEPSE Stock Analysis",
      description:
        "Analyzed stock data from NEPSE using Python and Pandas to discover trading trends and visualize insights.",
      tech: ["Python", "Pandas", "Matplotlib"],
      image: "/nepse.jpeg",
      github: "https://github.com/yourusername/nepse-analysis",
      demo: "#",
    },
    {
      title: "Insurance Cost Prediction",
      description:
        "Built a machine learning model to predict insurance costs based on demographics and health features.",
      tech: ["Python", "Scikit-learn", "Linear Regression"],
      image: "/insurence.jpeg",
      github: "https://github.com/yourusername/insurance-prediction",
      demo: "#",
    },
    {
      title: "Cookify Website",
      description:
        "Full-stack recipe sharing site with authentication and recipe uploads.",
      tech: ["React", "Node.js", "MongoDB"],
      image: "/cook.jpeg",
      github: "https://github.com/yourusername/cookify",
      demo: "#",
    },
    {
      title: "Smart Home Heating System",
      description:
        "IoT-based system that monitors and adjusts room heating automatically for energy efficiency.",
      tech: ["Arduino", "C++", "IoT Sensors"],
      image: "/smarthomeheating.jpeg",
      github: "https://github.com/yourusername/smart-heating",
      demo: "#",
    },
    {
      title: "E-commerce Website",
      description:
        "A responsive e-commerce platform with product search, cart, and payment integration.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      image: "/ecom.jpg",
      github: "https://github.com/yourusername/ecommerce",
      demo: "#",
    },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section style={styles.section} id="projects">
      <div style={{ textAlign: "center" }}>
        <h1 style={styles.heading}>MY PROJECTS</h1>
      </div>
      <div style={styles.grid}>
        {visibleProjects.map((project, index) => (
          <div
            key={index}
            style={{
              ...styles.card,
              ...(hovered === index ? styles.cardHover : {}),
            }}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            <img src={project.image} alt={project.title} style={styles.image} />
            <div style={styles.content}>
              <h3 style={styles.title}>{project.title}</h3>
              <p style={styles.description}>{project.description}</p>
              <div style={styles.tech}>
                {project.tech.map((t, i) => (
                  <span key={i} style={styles.pill}>
                    {t}
                  </span>
                ))}
              </div>
              <div style={styles.buttons}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...styles.button,
                    ...styles.githubBtn,
                    ...(hovered === "github" + index ? styles.btnHover : {}),
                  }}
                  onMouseEnter={() => setHovered("github" + index)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <FaGithub /> Code
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      ...styles.button,
                      ...styles.liveBtn,
                      ...(hovered === "demo" + index ? styles.btnHover : {}),
                    }}
                    onMouseEnter={() => setHovered("demo" + index)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <FaExternalLinkAlt /> Live
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More Button */}
      <div style={styles.viewMoreWrapper}>
        <button
          style={{
            ...styles.viewMoreBtn,
            ...(hovered === "viewMore" ? styles.viewMoreBtnHover : {}),
          }}
          onMouseEnter={() => setHovered("viewMore")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less ↑" : "View More →"}
        </button>
      </div>
    </section>
  );
}
