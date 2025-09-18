import React, { useState } from "react";
import { FaReact, FaPython, FaGitAlt } from "react-icons/fa";
import { SiJavascript, SiHtml5, SiCss3, SiFigma, SiNumpy, SiPandas } from "react-icons/si";

export default function EducationSkills() {
  const styles = {
    section: {
      padding: "5rem 10%",
      background: "#f1ecdfff", // soft cream background
      fontFamily: "'Montserrat', sans-serif",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "3rem",
    },
    heading: {
      fontSize: "2.5rem",
      fontWeight: "700",
      color: "#3a473aff",
      marginBottom: "2rem",
      textAlign: "center",
    },
    // Education
    eduCard: {
      background: "white",
      borderRadius: "10px",
      padding: "1.5rem",
      boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      marginBottom: "1.5rem",
      border: "1px solid #ddd",
      transition: "all 0.3s ease",
    },
    eduHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    },
    eduTitle: {
      fontWeight: "700",
      marginBottom: "0.5rem",
      color: "#1a1a1a",
    },
    eduYear: {
      fontStyle: "italic",
      color: "#555",
      marginBottom: "0.8rem",
    },
    // Skills
    skillGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
      gap: "1rem",
      marginBottom: "2rem",
    },
    skillCard: {
      background: "white",
      borderRadius: "10px",
      padding: "1rem",
      textAlign: "center",
      fontWeight: "700",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    skillHover: {
      transform: "scale(1.05)",
      boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
    },
    skillIcon: {
      fontSize: "2rem",
      marginBottom: "0.5rem",
      color: "#4F6815",
    },
    softSkills: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.8rem",
    },
    softPill: {
      padding: "0.5rem 1rem",
      borderRadius: "20px",
      background: "#f5f5f5",
      color: "#333",
      fontSize: "0.9rem",
      fontWeight: "700",
      border: "1px solid #ddd",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    softHover: {
      background: "#4F6815",
      color: "white",
      transform: "scale(1.05)",
    },
  };

  const [hoveredEdu, setHoveredEdu] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredSoft, setHoveredSoft] = useState(null);

  const skills = [
    { icon: <SiHtml5 />, name: "HTML" },
    { icon: <SiCss3 />, name: "CSS" },
    { icon: <SiJavascript />, name: "JavaScript" },
    { icon: <FaReact />, name: "React" },
    { icon: <FaPython />, name: "Python" },
    { icon: <SiPandas />, name: "Pandas" },
    { icon: <SiNumpy />, name: "NumPy" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <SiFigma />, name: "Figma" },
  ];

  const softSkills = [
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Adaptability",
    "Time Management",
    "Creativity",
    "Leardership",
  ];

  return (
    <>
      {/* Responsive CSS */}
      <style>
        {`
          @media (max-width: 900px) {
            .edu-skill-section {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>

      <section className="edu-skill-section" style={styles.section} id="education-skills">
        {/* Left Side - Education */}
        <div>
          <h2 style={styles.heading}>ACADEMICS</h2>
          {[
            {
              title: "Sunway College, Kathmandu",
              year: "2024–2028",
              desc: "Undergraduate in Computer Science with Artificial Intelligence.",
            },
            {
              title: "Xavier Academy, Kathmandu",
              year: "2021–2023",
              desc: "Completed high school studies in the science stream.",
            },
            {
              title: "National Creative Co-educational School, Kathmandu",
              year: "Up to Grade 10",
              desc: "Completed upper secondary studies.",
            },
          ].map((edu, index) => (
            <div
              key={index}
              style={{
                ...styles.eduCard,
                ...(hoveredEdu === index ? styles.eduHover : {}),
              }}
              onMouseEnter={() => setHoveredEdu(index)}
              onMouseLeave={() => setHoveredEdu(null)}
            >
              <h3 style={styles.eduTitle}>{edu.title}</h3>
              <p style={styles.eduYear}>{edu.year}</p>
              <p>{edu.desc}</p>
            </div>
          ))}
        </div>

        {/* Right Side - Skills */}
        <div>
          <h2 style={styles.heading}>TECHNICAL SKILLS</h2>
          <div style={styles.skillGrid}>
            {skills.map((skill, index) => (
              <div
                key={index}
                style={{
                  ...styles.skillCard,
                  ...(hoveredSkill === index ? styles.skillHover : {}),
                }}
                onMouseEnter={() => setHoveredSkill(index)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div style={styles.skillIcon}>{skill.icon}</div>
                {skill.name}
              </div>
            ))}
          </div>

          {/* Soft Skills */}
          <h3 style={{ ...styles.heading, fontSize: "1.8rem" }}>SOFT SKILLS</h3>
          <div style={styles.softSkills}>
            {softSkills.map((s, i) => (
              <span
                key={i}
                style={{
                  ...styles.softPill,
                  ...(hoveredSoft === i ? styles.softHover : {}),
                }}
                onMouseEnter={() => setHoveredSoft(i)}
                onMouseLeave={() => setHoveredSoft(null)}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
