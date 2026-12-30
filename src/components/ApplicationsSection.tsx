const applications = [
  {
    title: "Chord Assistant",
    description:
      "Live-synchronized lyrics, chords, and setlists for your band.",
    url: "https://ca.oscore-app.com",
    icon: "🎵",
  },
  {
    title: "Create Me",
    description: "AI portrait generator for event kiosks.",
    url: "https://cm.oscore-app.com",
    icon: "✨",
  },
];

export default function ApplicationsSection() {
  return (
    <section id="applications">
      <div className="section-container">
        <h2 className="section-heading">
          <span className="teal" style={{ fontFamily: "monospace", fontSize: "1.2rem" }}>
            06.
          </span>
          Applications
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {applications.map((app) => (
            <a
              key={app.title}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <div style={{ fontSize: "2rem" }}>{app.icon}</div>
              <h3 style={{ color: "#e6f1ff", fontWeight: 700, fontSize: "1rem" }}>
                {app.title}
              </h3>
              <p style={{ color: "#8892b0", fontSize: "0.9rem", lineHeight: 1.6 }}>
                {app.description}
              </p>
              <span style={{ color: "#64ffda", fontSize: "0.85rem", fontWeight: 600 }}>
                Visit app →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}