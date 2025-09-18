import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

export default function Contact() {
  const styles = {
    section: {
      padding: "5rem 10%",
      background: "#aec281ff", // same cream as skills/projects
      fontFamily: "'Montserrat', sans-serif",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      flexWrap: "wrap",
      gap: "3rem",
      color: "#333",
    },
    left: {
      flex: 1,
      minWidth: "280px",
    },
    heading: {
      fontSize: "2.5rem",
      fontWeight: "700",
      marginBottom: "1rem",
      color: "#4F6815", // olive
    },
    subheading: {
      fontSize: "1.1rem",
      marginBottom: "2rem",
      lineHeight: "1.6",
      color: "#444",
    },
    infoItem: {
      display: "flex",
      alignItems: "center",
      gap: "0.8rem",
      fontSize: "1rem",
      marginBottom: "1rem",
      color: "#333",
    },
    icons: {
      fontSize: "1.3rem",
      color: "#4F6815", // olive icons
    },
    socialLinks: {
      display: "flex",
      gap: "1.5rem",
      marginTop: "1rem",
    },
    socialIcon: {
      fontSize: "1.8rem",
      color: "#4F6815",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    socialHover: {
      transform: "scale(1.2)",
      color: "#5FB49C", // teal hover accent
    },

    // Right Side Form
    form: {
      flex: 1,
      minWidth: "300px",
      background: "#7c963fff",
      padding: "2rem",
      borderRadius: "12px",
      border: "1px solid #ddd",
      boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      color: "#333",
    },
    formHeading: {
      fontSize: "2rem",
      marginBottom: "1.5rem",
      color: "#4F6815", // olive
    },
    inputRow: {
      display: "flex",
      gap: "1rem",
      marginBottom: "1rem",
      flexWrap: "wrap",
    },
    input: {
      flex: 1,
      padding: "0.8rem",
      borderRadius: "10px",
      border: "1px solid #ddd",
      outline: "none",
      fontSize: "1rem",
      background: "#FFFCF5", // cream background for inputs
      color: "#333",
    },
    textarea: {
      width: "100%",
      minHeight: "120px",
      padding: "0.8rem",
      borderRadius: "10px",
      border: "1px solid #ddd",
      outline: "none",
      fontSize: "1rem",
      marginBottom: "1rem",
      background: "#FFFCF5",
      color: "#333",
    },
    button: {
      padding: "0.8rem 2rem",
      borderRadius: "25px",
      border: "none",
      background: "#4F6815", // olive button
      color: "white",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    buttonHover: {
      background: "#5FB49C", // teal hover
      transform: "scale(1.05)",
    },
  };

  const [hovered, setHovered] = useState(null);

  return (
    <section style={styles.section} id="contact">
      {/* LEFT SIDE - Info */}
      <div style={styles.left}>
        <h2 style={styles.heading}>Get In Touch</h2>
        <p style={styles.subheading}>
          Have a project idea, collaboration, or just want to connect?
          I’d love to hear from you!
        </p>

        <div style={styles.infoItem}>
          <FaEnvelope style={styles.icons} /> sthabhuvi123@gmail.com
        </div>
        <div style={styles.infoItem}>
          <FaPhone style={styles.icons} /> +977 9815150347
        </div>
        <div style={styles.infoItem}>
          <FaMapMarkerAlt style={styles.icons} /> Kathmandu, Nepal
        </div>

        <div style={styles.socialLinks}>
          {[
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/bhuvimaharjan/" },
            { icon: <FaGithub />, link: "https://github.com/BhuviMaharjan" },
            { icon: <FaInstagram />, link: "https://instagram.com/bhuvi.maharjan" },
          ].map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.socialIcon,
                ...(hovered === index ? styles.socialHover : {}),
              }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE - Form */}
      <form style={styles.form}>
        <h3 style={styles.formHeading}>Send a Message</h3>
        <div style={styles.inputRow}>
          <input type="text" placeholder="First Name" style={styles.input} />
          <input type="text" placeholder="Last Name" style={styles.input} />
        </div>
        <div style={styles.inputRow}>
          <input type="email" placeholder="Email Address" style={styles.input} />
          <input type="tel" placeholder="Phone No." style={styles.input} />
        </div>
        <textarea placeholder="Your Message" style={styles.textarea}></textarea>
        <button
          type="submit"
          style={{
            ...styles.button,
            ...(hovered === "btn" ? styles.buttonHover : {}),
          }}
          onMouseEnter={() => setHovered("btn")}
          onMouseLeave={() => setHovered(null)}
        >
          Send
        </button>
      </form>
    </section>
  );
}
