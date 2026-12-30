"use client";

import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import SummarySection from "@/components/SummarySection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ProjectsSection from "@/components/ProjectsSection";
import ApplicationsSection from "@/components/ApplicationsSection";
import SectionTracker from "@/components/SectionTracker";
import { trackEvent } from "@/lib/analytics";

export default function Home() {
  const handleDownload = () => {
    trackEvent("resume_download", { method: "floating_button" });
  };

  return (
    <>
      <NavBar />

      <main>
        <HeroSection />

        <SectionTracker sectionName="about">
          <SummarySection />
        </SectionTracker>

        <SectionTracker sectionName="experience">
          <ExperienceSection />
        </SectionTracker>

        <SectionTracker sectionName="skills">
          <SkillsSection />
        </SectionTracker>

        <SectionTracker sectionName="education">
          <EducationSection />
        </SectionTracker>

<SectionTracker sectionName="highlights">
          <ProjectsSection />
        </SectionTracker>

        <SectionTracker sectionName="applications">
          <ApplicationsSection />
        </SectionTracker>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "40px 24px",
            color: "#8892b0",
            fontSize: "0.85rem",
            fontFamily: "monospace",
            borderTop: "1px solid var(--navy-lighter)",
          }}
        >
          <p>
            Built with{" "}
            <span style={{ color: "#64ffda" }}>Next.js 14</span> &{" "}
            <span style={{ color: "#64ffda" }}>Tailwind CSS</span>
          </p>
          <p style={{ marginTop: "8px" }}>
            &copy; {new Date().getFullYear()} Olie Santos. All rights reserved.
          </p>
        </footer>
      </main>

      {/* Floating action buttons */}
      <div style={{ position: "fixed", bottom: "32px", right: "32px", zIndex: 50, display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
        {/* Save as PDF */}
        <a
          href="/print"
          style={{
            padding: "11px 18px",
            background: "transparent",
            border: "1px solid var(--teal)",
            color: "var(--teal)",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.85rem",
            boxShadow: "0 2px 12px rgba(100,255,218,0.15)",
            display: "flex",
            alignItems: "center",
            gap: "7px",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(100,255,218,0.08)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 8h-1V3H6v5H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9v4H6V3h12z"/>
          </svg>
          Save as PDF
        </a>
        {/* Download original CV */}
        <a
          href="/OLIE_SANTOS_Resume.pdf"
          download
          onClick={handleDownload}
          style={{
            padding: "13px 20px",
            background: "var(--teal)",
            color: "var(--navy)",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "0.9rem",
            boxShadow: "0 4px 24px rgba(100,255,218,0.3)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(100,255,218,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 24px rgba(100,255,218,0.3)";
          }}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 16l-6-6h4V4h4v6h4l-6 6zm-6 2h12v2H6v-2z" />
          </svg>
          Download CV
        </a>
      </div>
    </>
  );
}
