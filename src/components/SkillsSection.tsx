const skillGroups = [
  {
    category: "Backend (Specialization)",
    icon: "⚙️",
    skills: [
      "Java (Core & Advanced)",
      "Spring / Spring Boot",
      "Hibernate / JPA",
      "Microservices Architecture",
      "Multithreading (FutureAPI, StreamsAPI)",
      "API Development & Integration",
      "Messaging & Performance Optimization",
      "Maven",
    ],
  },
  {
    category: "Frontend",
    icon: "🖥️",
    skills: ["TypeScript", "JavaScript", "Angular", "HTML5", "CSS", "jQuery"],
  },
  {
    category: "Databases",
    icon: "🗄️",
    skills: [
      "MySQL",
      "PostgreSQL",
      "Couchbase",
      "Firebase",
      "Python data migration",
    ],
  },
  {
    category: "Generative AI",
    icon: "🤖",
    skills: ["Ollama", "KiloCode", "Github Copilot"],
  },
  {
    category: "Testing & Quality",
    icon: "🧪",
    skills: [
      "Cucumber (Java)",
      "Postman / Newman",
      "UI & API Automation",
      "Quality-first development",
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: "☁️",
    skills: [
      "AWS services",
      "AWS infrastructure support",
      "Pipeline creation & maintenance",
      "Developer-driven DevOps",
    ],
  },
  {
    category: "Version Control & OS",
    icon: "🔧",
    skills: ["Git", "Subversion (SVN)", "Perforce", "Windows", "macOS", "Linux"],
  },
  {
    category: "Leadership & Soft Skills",
    icon: "👥",
    skills: [
      "Team Leadership",
      "Cross-functional collaboration",
      "Client-facing communication",
      "Mentoring & training",
      "Public speaking",
      "Requirements gathering",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills">
      <div className="section-container">
        <h2 className="section-heading">
          <span className="teal" style={{ fontFamily: "monospace", fontSize: "1.2rem" }}>03.</span>
          Skills
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {skillGroups.map((group) => (
            <div key={group.category} className="card">
              <h3
                style={{
                  color: "#e6f1ff",
                  fontWeight: 700,
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>{group.icon}</span>
                {group.category}
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {group.skills.map((skill) => (
                  <span key={skill} className="badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
