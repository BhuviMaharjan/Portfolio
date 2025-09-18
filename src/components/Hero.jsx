import React from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  const styles = {
    hero: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "5rem 10%",
      minHeight: "90vh",
      background: "#f0f0f0",
      color: "#333",
      fontFamily: "'Montserrat', sans-serif",
      flexWrap: "wrap",
    },
    text: {
      flex: "1 1 300px",
      maxWidth: "600px",
      minWidth: "250px",
    },
    line: {
      width: "100%", // full width, will adjust with parent
      maxWidth: "600px",
      height: "2px",
      backgroundColor: "#4F6815",
      margin: "1.5rem 0",
      borderRadius: "5px",
    },
    heading: {
      fontSize: "2.2rem",
      fontWeight: "700",
      marginBottom: "1rem",
      color: "#4F6815",
    },
    subheading: {
      fontSize: "1rem",
      marginBottom: "2rem",
      lineHeight: "1.8",
      color: "#222",
    },
    buttonGroup: {
      display: "flex",
      gap: "1rem",
      flexWrap: "wrap",
    },
    cta: {
      padding: "0.8rem 2rem",
      borderRadius: "30px",
      border: "none",
      background: "#4F6815",
      color: "white",
      fontSize: "0.95rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    imageContainer: {
      flex: "1 1 250px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "2rem",
    },
    image: {
      width: "100%",
      maxWidth: "280px",
      height: "auto",
      borderRadius: "12px",
      objectFit: "cover",
      border: "6px solid #4F6815",
      boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
      transition: "transform 0.3s ease",
    },
  };

  return (
    <section style={styles.hero} id="home">
      <div style={styles.text}>
        <h1 style={styles.heading}>Hi, I’m Bhuvi Maharjan 👋</h1>
        <p style={styles.subheading}>
          A first-year Data Science & AI student passionate about turning raw
          data into meaningful insights.
        </p>
        <div style={styles.line}></div>
        <div style={styles.buttonGroup}>
          <button
            style={styles.cta}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.background = "#364d0f";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.background = "#4F6815";
            }}
            onClick={() => navigate("/contact")}
          >
            Get In Touch
          </button>

          <button
            style={styles.cta}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.background = "#364d0f";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.background = "#4F6815";
            }}
            onClick={() => navigate("/about")}
          >
            About Me
          </button>
        </div>
      </div>

      <div style={styles.imageContainer}>
        <img
          src="/p.jpg"
          alt="Profile"
          style={styles.image}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05) rotate(2deg)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1) rotate(0)")
          }
        />
      </div>
    </section>
  );
}
