const education = [
  {
    degree: "BS Computer Science",
    school: "Polytechnic University of the Philippines",
    location: "Philippines",
    year: "2017",
  },
  {
    degree: "High School Diploma",
    school: "Blessed Hope Christian Academy",
    location: "Philippines",
    year: "2012",
  },
];

const certifications = [
  {
    name: "Blue Security Champion Certification",
    issuer: "ING Hubs PH",
    date: "Sep 2023",
  },
  {
    name: "Lateral Leadership — The Art of Leading Without Formal Authority",
    issuer: "ING",
    date: "May 2026",
  },
  {
    name: "Combined Spring & JPA/Hibernate Training",
    issuer: "Orange and Bronze Software Labs",
    date: "Jun 2020",
  },
  {
    name: "Public Speaking 101: The Art of Mastering Self Expression",
    issuer: "Amdocs Philippines Inc. in partnership with Noble Prog",
    date: "Feb 2020",
  },
  {
    name: "Monstar Lab Java Training",
    issuer: "Monstar Lab Inc.",
    date: "Jun 2017",
  },
];

export default function EducationSection() {
  return (
    <section id="education" style={{ background: "var(--navy-light)" }}>
      <div className="section-container">
        <h2 className="section-heading">
          <span className="teal" style={{ fontFamily: "monospace", fontSize: "1.2rem" }}>04.</span>
          Education & Certifications
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
          <div>
            <h3
              style={{
                color: "#e6f1ff",
                fontWeight: 700,
                marginBottom: "24px",
                fontSize: "1.1rem",
                borderBottom: "1px solid var(--navy-lighter)",
                paddingBottom: "8px",
              }}
            >
              🎓 Education
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {education.map((edu) => (
                <div key={edu.school} className="card">
                  <p className="teal" style={{ fontWeight: 700, marginBottom: "4px" }}>
                    {edu.degree}
                  </p>
                  <p style={{ color: "#e6f1ff", fontWeight: 600 }}>{edu.school}</p>
                  <p style={{ color: "#8892b0", fontSize: "0.85rem", fontFamily: "monospace" }}>
                    {edu.location} · {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              style={{
                color: "#e6f1ff",
                fontWeight: 700,
                marginBottom: "24px",
                fontSize: "1.1rem",
                borderBottom: "1px solid var(--navy-lighter)",
                paddingBottom: "8px",
              }}
            >
              🏅 Certifications
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  style={{
                    padding: "12px 16px",
                    borderLeft: "3px solid var(--teal)",
                    background: "rgba(100,255,218,0.04)",
                  }}
                >
                  <p style={{ color: "#e6f1ff", fontWeight: 600, fontSize: "0.95rem", marginBottom: "2px" }}>
                    {cert.name}
                  </p>
                  <p style={{ color: "#64ffda", fontSize: "0.8rem" }}>
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
