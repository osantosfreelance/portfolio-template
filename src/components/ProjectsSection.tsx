const accomplishments = [
  {
    title: "CX Days 2025 — Digital Business Onboarding",
    description:
      "Awarded for pioneering a self-healing onboarding feature that enhanced system resilience and user satisfaction.",
    icon: "🏆",
  },
  {
    title: "Top KPI Performance Score 2025",
    description:
      "Earned the top KPI performance score, reflecting exceptional delivery and reliability.",
    icon: "⭐",
  },
  {
    title: "KPI 5 (Highest) — 2 Consecutive Years",
    description:
      "Earned the highest KPI rating of 5 for two consecutive years at Job.",
    icon: "🏅",
  },
  {
    title: "Optima Competency Awardee",
    description:
      "Recognized at Amdocs Inc. for outstanding contributions to the Optima product.",
    icon: "🥇",
  },
  {
    title: "Hillsong Church Honorary Recognition",
    description:
      "Given honorary recognition for serving as a drummer across multiple campuses (Amsterdam & Brussels).",
    icon: "🎵",
  },
  {
    title: "Online Gambling Web Applications",
    description:
      "Contributed to web application development for VBros Technology Corp.",
    icon: "🎮",
  },
  {
    title: "Disaster & Humanitarian Relief Volunteer",
    description:
      "Volunteered in disaster and humanitarian relief efforts through Amdocs Philippines Inc.",
    icon: "❤️",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="section-container">
        <h2 className="section-heading">
          <span className="teal" style={{ fontFamily: "monospace", fontSize: "1.2rem" }}>05.</span>
          Accomplishments & Highlights
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {accomplishments.map((item) => (
            <div
              key={item.title}
              className="card"
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div style={{ fontSize: "2rem" }}>{item.icon}</div>
              <h3 style={{ color: "#e6f1ff", fontWeight: 700, fontSize: "1rem" }}>
                {item.title}
              </h3>
              <p style={{ color: "#8892b0", fontSize: "0.9rem", lineHeight: 1.6 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
