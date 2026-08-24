const experiences = [
  {
    role: "Senior Software Engineer — Java",
    company: "ING",
    period: "Dec 2021 — Present",
    location: "Brussels, Belgium",
    bullets: [
      "Led engineering team for Digital Business Onboarding project, overseeing all phases.",
      "Delivered time-critical applications through multithreading with FutureAPI and StreamsAPI, enhancing application performance.",
      "Executed UI and API automation tests utilizing Cucumber, Java, Postman, and Newman.",
      "Promoted DevOps culture by motivating developers to create efficient pipelines, improving deployment processes.",
      "Fostered a quality assurance culture that encouraged test writing among developers.",
      "Led research and development of technologies, enabling support for various squads' project needs.",
      "Achieved Blue Security Champion certification to strengthen security protocols.",
      "Relocated to Brussels, Belgium, to enhance collaboration between business and technology teams.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Pearl Pay Inc.",
    period: "Feb 2021 — Dec 2021",
    location: "Remote",
    bullets: [
      "Led core banking system development team, delivering enhanced project outcomes.",
      "Developed AWS infrastructure components, optimizing cloud performance.",
    ],
  },
  {
    role: "Software Engineer II",
    company: "Pearl Pay Inc.",
    period: "Jun 2020 — Feb 2021",
    location: "Remote",
    bullets: [
      "Executed full stack development using Java for backend and Angular for frontend to enhance application functionality.",
      "Oversaw development team, facilitating story creation and conducting training sessions to elevate skills.",
      "Acquired expertise in financial technology through active project involvement.",
    ],
  },
  {
    role: "Software Developer",
    company: "Amdocs Inc.",
    period: "Jul 2019 — Jun 2020",
    location: "Philippines",
    bullets: [
      "Implemented innovative solutions that significantly improved application performance across multiple services.",
      "Delivered microservice applications, enhancing overall system functionality and user experience.",
      "Refactored abstract design to utilize interfacing, improving system architecture and maintainability.",
      "Resolved performance issues in various microservices through messaging and multithreading techniques.",
      "Handled business integration layer of Amdocs' Optima product, ensuring seamless operation.",
      "Recognized as Optima Competency Awardee for outstanding contributions.",
    ],
  },
  {
    role: "Java Developer",
    company: "Monstarlab",
    period: "Jan 2019 — Jul 2019",
    location: "Philippines",
    bullets: [
      "Executed onsite deployment of applications, improving user accessibility.",
      "Performed data migration with Python, streamlining system performance.",
    ],
  },
  {
    role: "Junior Java Developer",
    company: "Monstarlab",
    period: "Aug 2017 — Jan 2019",
    location: "Philippines",
    bullets: [
      "Delivered full-stack features for monolithic Java/JSP application in government sector.",
      "Contributed to both backend and frontend development, optimizing overall performance.",
      "Executed on-site deployment of applications to ensure operational readiness.",
      "Performed data migration tasks using Python to enhance system functionality.",
      "Clarified project scope and business requirements through client-facing discussions.",
    ],
  },
  {
    role: "Java Trainee",
    company: "Monstarlab",
    period: "Jun 2017 — Aug 2017",
    location: "Philippines",
    bullets: [
      "Completed Ideyatech Java training program with distinction.",
      "Led development of probation information system as team lead.",
      "Guided Bureau of Corrections through inmate monitoring information system implementation.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" style={{ background: "var(--navy-light)" }}>
      <div className="section-container">
        <h2 className="section-heading">
          <span className="teal" style={{ fontFamily: "monospace", fontSize: "1.2rem" }}>02.</span>
          Experience
        </h2>

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              bottom: "0",
              width: "2px",
              background: "var(--navy-lighter)",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {experiences.map((exp, i) => (
              <div
                key={i}
                style={{
                  paddingLeft: "32px",
                  position: "relative",
                }}
              >
                {/* Timeline dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "-5px",
                    top: "6px",
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: i === 0 ? "var(--teal)" : "var(--navy-lighter)",
                    border: "2px solid var(--teal)",
                  }}
                />

                <div className="card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "8px",
                    }}
                  >
                    <div>
                      <h3 style={{ color: "#e6f1ff", fontWeight: 700, fontSize: "1.1rem" }}>
                        {exp.role}
                      </h3>
                      <p className="teal" style={{ fontWeight: 600 }}>{exp.company}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ color: "#8892b0", fontSize: "0.85rem", fontFamily: "monospace" }}>
                        {exp.period}
                      </p>
                      <p style={{ color: "#8892b0", fontSize: "0.8rem" }}>{exp.location}</p>
                    </div>
                  </div>

                  <ul style={{ margin: 0, paddingLeft: "16px", color: "#8892b0", lineHeight: 1.7 }}>
                    {exp.bullets.map((b, j) => (
                      <li key={j} style={{ marginBottom: "4px", fontSize: "0.95rem" }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
