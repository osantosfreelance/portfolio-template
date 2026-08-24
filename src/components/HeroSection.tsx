import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        background:
          "linear-gradient(135deg, #0a192f 0%, #112240 50%, #0a192f 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, #1d3461 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.3,
        }}
      />

      <div className="section-container" style={{ paddingTop: "120px" }}>
        <p className="teal" style={{ marginBottom: "16px", fontFamily: "monospace", fontSize: "1rem" }}>
          Hi, my name is
        </p>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            fontWeight: 800,
            color: "#e6f1ff",
            lineHeight: 1.1,
            marginBottom: "8px",
          }}
        >
          Olie Santos.
        </h1>
        <h2
          style={{
            fontSize: "clamp(1.5rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "#8892b0",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}
        >
          Senior Software Engineer.
        </h2>

        <p
          style={{
            maxWidth: "540px",
            color: "#8892b0",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "48px",
          }}
        >
          8+ years building scalable software across fintech, IoT, e-sports
          betting, and consultancy. Specializing in Java, Spring Boot, and
          cloud-native architectures. Currently at{" "}
          <span className="teal">ING</span> in Brussels, Belgium.
        </p>

        {/* Contact links */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
          <a
            href="mailto:elijaholiesantos@gmail.com"
            style={{
              padding: "12px 24px",
              border: "1px solid #64ffda",
              borderRadius: "4px",
              color: "#64ffda",
              textDecoration: "none",
              fontFamily: "monospace",
              fontSize: "0.9rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(100,255,218,0.1)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            Get In Touch
          </a>

          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <a
              href="https://linkedin.com/in/oliesantos"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              style={{ color: "#8892b0", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#64ffda")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8892b0")}
            >
              <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            <a
              href="tel:+32474705044"
              title="Phone"
              style={{ color: "#8892b0", textDecoration: "none", transition: "color 0.2s", fontFamily: "monospace", fontSize: "0.9rem" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#64ffda")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8892b0")}
            >
              +32 474 70 50 44
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
