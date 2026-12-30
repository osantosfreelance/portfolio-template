"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Highlights", href: "#projects" },
  { label: "Apps", href: "#applications" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled
          ? "rgba(10, 25, 47, 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(29,52,97,0.5)" : "none",
        transition: "all 0.3s",
      }}
    >
      {/* Logo */}
      <a
        href="#hero"
        style={{
          color: "#64ffda",
          fontFamily: "monospace",
          fontSize: "1.2rem",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        OS
      </a>

      {/* Desktop nav */}
      <div
        style={{
          display: "flex",
          gap: "32px",
          alignItems: "center",
        }}
        className="desktop-nav"
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              color: "#a8b2d8",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontFamily: "monospace",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#64ffda")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a8b2d8")}
          >
            <span style={{ color: "#64ffda" }}>0{i + 1}.</span> {link.label}
          </a>
        ))}

        <a
          href="/OLIE_SANTOS_Resume.pdf"
          download
          style={{
            padding: "8px 16px",
            border: "1px solid #64ffda",
            borderRadius: "4px",
            color: "#64ffda",
            textDecoration: "none",
            fontSize: "0.85rem",
            fontFamily: "monospace",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(100,255,218,0.1)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          Resume
        </a>
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "#64ffda",
          cursor: "pointer",
          fontSize: "1.5rem",
        }}
        className="hamburger"
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            left: 0,
            right: 0,
            background: "rgba(17, 34, 64, 0.98)",
            backdropFilter: "blur(10px)",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            borderBottom: "1px solid var(--navy-lighter)",
          }}
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "#a8b2d8",
                textDecoration: "none",
                fontSize: "1rem",
                fontFamily: "monospace",
              }}
            >
              <span style={{ color: "#64ffda" }}>0{i + 1}.</span> {link.label}
            </a>
          ))}
          <a
            href="/OLIE_SANTOS_Resume.pdf"
            download
            style={{
              padding: "10px 20px",
              border: "1px solid #64ffda",
              borderRadius: "4px",
              color: "#64ffda",
              textDecoration: "none",
              textAlign: "center",
              fontFamily: "monospace",
            }}
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
