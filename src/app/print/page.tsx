"use client";

import { useEffect } from "react";
import "./print.css";

const resume = {
  name: "Olie Santos",
  title: "Senior Software Engineer",
  contact: {
    location: "Uccle, Belgium",
    phone: "+32 474 70 50 44",
    email: "elijaholiesantos@gmail.com",
    linkedin: "linkedin.com/in/oliesantos",
    linkedinUrl: "https://linkedin.com/in/oliesantos",
  },
  summary:
    "Experienced software developer with over 8 years delivering comprehensive solutions across fintech, IoT, e-sports betting, and consultancy sectors. Demonstrated expertise in designing and maintaining scalable, reliable software systems. Proven track record of quickly mastering complex domains and delivering high-quality results.",
  experience: [
    {
      role: "Senior Software Engineer — Java",
      company: "ING",
      period: "Dec 2021 — Present",
      location: "Brussels, Belgium",
      bullets: [
        "Led engineering team for Digital Business Onboarding project, overseeing all phases.",
        "Delivered time-critical applications through multithreading with FutureAPI and StreamsAPI, enhancing application performance.",
        "Executed UI and API automation tests utilizing Cucumber, Java, Postman, and Newman.",
        "Promoted DevOps culture by motivating developers to create efficient pipelines.",
        "Fostered a quality assurance culture that encouraged test writing among developers.",
        "Led R&D of technologies, enabling support for various squads' project needs.",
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
        "Executed full stack development using Java for backend and Angular for frontend.",
        "Oversaw development team, facilitating story creation and conducting training sessions.",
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
        "Guided Bureau of Corrections through inmate monitoring system implementation.",
      ],
    },
  ],
  skills: [
    { category: "Backend", items: ["Java (Core & Advanced)", "Spring / Spring Boot", "Hibernate / JPA", "Microservices Architecture", "Multithreading", "API Development", "Maven"] },
    { category: "Frontend", items: ["TypeScript", "JavaScript", "Angular", "HTML5", "CSS"] },
    { category: "Databases", items: ["MySQL", "PostgreSQL", "Couchbase", "Firebase"] },
    { category: "Cloud & DevOps", items: ["AWS", "CI/CD Pipelines", "Developer-driven DevOps"] },
    { category: "Testing", items: ["Cucumber (Java)", "Postman / Newman", "UI & API Automation"] },
    { category: "Gen AI", items: ["Ollama", "KiloCode", "GitHub Copilot"] },
    { category: "Version Control", items: ["Git", "SVN", "Perforce"] },
    { category: "Leadership", items: ["Team Leadership", "Mentoring", "Client Communication", "Public Speaking"] },
  ],
  education: [
    { degree: "BS Computer Science", school: "Polytechnic University of the Philippines", year: "2017" },
    { degree: "High School Diploma", school: "Blessed Hope Christian Academy", year: "2012" },
  ],
  certifications: [
    { name: "Blue Security Champion Certification", issuer: "ING Hubs PH", date: "Sep 2023" },
    { name: "Lateral Leadership — The Art of Leading Without Formal Authority", issuer: "ING", date: "May 2026" },
    { name: "Combined Spring & JPA/Hibernate Training", issuer: "Orange and Bronze Software Labs", date: "Jun 2020" },
    { name: "Public Speaking 101", issuer: "Amdocs Philippines Inc. in partnership with Noble Prog", date: "Feb 2020" },
    { name: "Monstar Lab Java Training", issuer: "Monstar Lab Inc.", date: "Jun 2017" },
  ],
  accomplishments: [
    "Awarded CX Days 2025 — Digital Business Onboarding for pioneering a self-healing onboarding feature.",
    "Earned top KPI performance score reflecting exceptional delivery and reliability in 2025.",
    "Earned a KPI 5 (the highest rating) for two consecutive years at Job.",
    "Recognized as Optima Competency Awardee at Amdocs Inc.",
    "Honorary recognition at Hillsong Church for serving as drummer across Amsterdam & Brussels campuses.",
  ],
};

export default function PrintPage() {
  useEffect(() => {
    document.title = "Olie Santos — Resume";
  }, []);

  return (
    <>
      {/* Toolbar — hidden when printing */}
      <div className="print-toolbar no-print">
        <p className="print-hint">
          Click <strong>Save as PDF</strong> → set destination to <em>Save as PDF</em>.
          Enable <strong>Background graphics</strong> for best results.
        </p>
        <button className="print-btn" onClick={() => window.print()}>
          🖨️ Save as PDF / Print
        </button>
        <a href="/" className="back-link">← Back to site</a>
      </div>

      {/* Resume document */}
      <div className="resume">
        {/* Header */}
        <header className="resume-header">
          <h1 className="resume-name">{resume.name}</h1>
          <p className="resume-title">{resume.title}</p>
          <div className="resume-contact">
            <span>{resume.contact.location}</span>
            <span className="sep">|</span>
            <a href={`tel:${resume.contact.phone}`}>{resume.contact.phone}</a>
            <span className="sep">|</span>
            <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
            <span className="sep">|</span>
            <a href={resume.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
              {resume.contact.linkedin}
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="resume-section">
          <h2 className="section-title">Summary</h2>
          <p className="summary-text">{resume.summary}</p>
        </section>

        {/* Skills */}
        <section className="resume-section">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            {resume.skills.map((group) => (
              <div key={group.category} className="skill-row">
                <span className="skill-category">{group.category}:</span>
                <span className="skill-items">{group.items.join(" · ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="resume-section">
          <h2 className="section-title">Experience</h2>
          {resume.experience.map((exp, i) => (
            <div key={i} className="exp-entry">
              <div className="exp-header">
                <div>
                  <span className="exp-role">{exp.role}</span>
                  <span className="exp-company"> — {exp.company}</span>
                </div>
                <div className="exp-meta">
                  {exp.period} · {exp.location}
                </div>
              </div>
              <ul className="exp-bullets">
                {exp.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Education & Certifications — two columns */}
        <div className="edu-cert-grid">
          <section className="resume-section">
            <h2 className="section-title">Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.school} className="edu-entry">
                <strong>{edu.degree}</strong>
                <br />
                <span>{edu.school}</span>
                <span className="edu-year"> · {edu.year}</span>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h2 className="section-title">Certifications</h2>
            {resume.certifications.map((cert) => (
              <div key={cert.name} className="cert-entry">
                <strong>{cert.name}</strong>
                <br />
                <span className="cert-meta">{cert.issuer} · {cert.date}</span>
              </div>
            ))}
          </section>
        </div>

        {/* Accomplishments */}
        <section className="resume-section">
          <h2 className="section-title">Accomplishments</h2>
          <ul className="exp-bullets">
            {resume.accomplishments.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
