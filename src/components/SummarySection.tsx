export default function SummarySection() {
  return (
    <section id="about">
      <div className="section-container">
        <h2 className="section-heading">
          <span className="teal" style={{ fontFamily: "monospace", fontSize: "1.2rem" }}>01.</span>
          About Me
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "48px", alignItems: "start" }}>
          <div>
            <p
              style={{
                color: "#8892b0",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                marginBottom: "16px",
              }}
            >
              Experienced software developer with over{" "}
              <span style={{ color: "#e6f1ff" }}>8 years</span> delivering
              comprehensive solutions across{" "}
              <span style={{ color: "#64ffda" }}>fintech</span>,{" "}
              <span style={{ color: "#64ffda" }}>IoT</span>,{" "}
              <span style={{ color: "#64ffda" }}>e-sports betting</span>, and{" "}
              <span style={{ color: "#64ffda" }}>consultancy</span> sectors.
            </p>
            <p
              style={{
                color: "#8892b0",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                marginBottom: "16px",
              }}
            >
              Demonstrated expertise in designing and maintaining scalable,
              reliable software systems. Proven track record of quickly
              mastering complex domains and delivering high-quality results.
            </p>
            <p
              style={{
                color: "#8892b0",
                fontSize: "1.05rem",
                lineHeight: 1.8,
              }}
            >
              Currently based in{" "}
              <span style={{ color: "#e6f1ff" }}>Brussels, Belgium</span>,
              working as a Senior Software Engineer at{" "}
              <span style={{ color: "#64ffda" }}>ING</span>, where I lead the
              engineering team for the Digital Business Onboarding project and
              hold the{" "}
              <span style={{ color: "#e6f1ff" }}>Blue Security Champion</span>{" "}
              certification.
            </p>
          </div>

          <div
            style={{
              width: "180px",
              height: "180px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #1d3461, #112240)",
              border: "2px solid #64ffda",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "5rem",
              flexShrink: 0,
            }}
          >
            👨‍💻
          </div>
        </div>
      </div>
    </section>
  );
}
