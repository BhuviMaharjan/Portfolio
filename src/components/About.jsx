import React from "react";

export default function About() {
  const styles = {
    section: {
      padding: "5rem 15%",
      background: "#7c963fff",
      fontFamily: "'Montserrat', sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
    card: {
      background: "#c6d69fff",
      padding: "3rem 2rem",
      borderRadius: "12px",
      boxShadow: "0 6px 25px rgba(0, 0, 0, 0.1)",
      maxWidth: "800px",
    },
    heading: {
      fontSize: "1.8rem",
      fontWeight: "700",
      color: "#222",
      marginBottom: "1.5rem",
    },
    paragraph: {
      fontSize: "1.05rem",
      lineHeight: "1.9",
      color: "#202020ff",
      marginBottom: "1.5rem",
    },
    highlight: {
      fontWeight: "600",
      color: "#111",
    },
    cta: {
      padding: "0.8rem 2rem",
      borderRadius: "25px",
      border: "none",
      background: "#4F6815",
      color: "white",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    ctaHover: {
      transform: "scale(1.05)",
      background: "#364d0f",
    },
  };

  const [hover, setHover] = React.useState(false);
  const navigate = (path) => {
    window.location.href = path;
  }


  return (
    <section style={styles.section} id="about">
      <div style={styles.card}>
        <h2 style={styles.heading}>ABOUT ME</h2>
        <p style={styles.paragraph}>
          I’m <span style={styles.highlight}>Bhuvi Maharjan</span>, a first-year{" "}
          <span style={styles.highlight}>Data Science & AI</span> student,
          passionate about turning raw data into meaningful insights. I enjoy
          building smart, efficient, and scalable solutions that create real
          impact. My current focus is on{" "}
          <span style={styles.highlight}>Python</span>,{" "}
          <span style={styles.highlight}>SQL</span>,{" "}
          <span style={styles.highlight}>React</span>,{" "}
          <span style={styles.highlight}>JavaScript</span>, and{" "}
          <span style={styles.highlight}>Machine Learning</span>.
        </p>
        <p style={styles.paragraph}>
          My approach blends analytical problem-solving with innovative coding,
          transforming challenges into practical solutions. Outside of tech,
          I’m a creative soul who loves{" "}
          <span style={styles.highlight}>
            clay crafts, painting, interior designing,
          </span>{" "}
          and <span style={styles.highlight}>fashion</span>. I believe in
          combining creativity with technology, always exploring new ideas and
          learning continuously to grow both as a data enthusiast and a creative
          thinker.
        </p>
        <button
          style={{
            ...styles.cta,
            ...(hover ? styles.ctaHover : {}),
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={() =>navigate("/projects")} 
        >
          View My Works
        </button>
      </div>
    </section>
  );
}
