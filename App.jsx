import React, { useState, useEffect } from "react";
import "./styles.css";
import HeroArt from "./components/HeroArt.jsx";
import Calculator from "./Calculator.jsx";

const CONTACT = "sarix.mel.au@gmail.com";
const NAV = [
  ["home", "Home"],
  ["services", "Services"],
  ["rnd", "R&D & Analysis"],
  ["model", "Revenue Model"],
  ["about", "About"],
  ["contact", "Contact"],
];

function useHashRoute() {
  const [route, setRoute] = useState(
    (window.location.hash || "#home").replace("#", "") || "home"
  );
  useEffect(() => {
    const on = () => {
      setRoute((window.location.hash || "#home").replace("#", "") || "home");
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

function Logo() {
  return (
    <a href="#home" style={{ display: "flex", alignItems: "center", gap: 10,
      textDecoration: "none" }}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3E8C66" />
            <stop offset="1" stopColor="#6FCF97" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#lg)" />
        <path d="M20 9 C13 13 11 22 14 30 C22 28 27 21 26 12 C24 13 21 16 19 21
          C19 17 19 12 20 9 Z" fill="#07130E" opacity="0.85" />
        <circle cx="27" cy="27" r="3" fill="#C8742E" />
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div className="display" style={{ fontSize: 18, color: "var(--ink)" }}>SARIX</div>
        <div style={{ fontSize: 8.5, letterSpacing: ".24em", color: "var(--sub)",
          marginTop: 2 }}>PTY LTD</div>
      </div>
    </a>
  );
}

function Nav({ route }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="wrap" style={{ display: "flex", alignItems: "center",
        justifyContent: "space-between", height: 66 }}>
        <Logo />
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}
          className="navlinks">
          {NAV.map(([k, label]) => (
            <a key={k} href={`#${k}`}
              className={"nav-link" + (route === k ? " active" : "")}>{label}</a>
          ))}
          <a href="#contact" className="btn btn-primary"
            style={{ padding: "9px 18px" }}>Get a quote</a>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="navtoggle"
          aria-label="Menu" style={{ display: "none", background: "transparent",
            border: "1px solid var(--line-2)", borderRadius: 8, color: "var(--ink)",
            padding: "6px 10px", cursor: "pointer" }}>&#9776;</button>
      </div>
      {open && (
        <div className="wrap" style={{ paddingBottom: 14, display: "flex",
          flexDirection: "column", gap: 10 }}>
          {NAV.map(([k, label]) => (
            <a key={k} href={`#${k}`} className="nav-link"
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
      )}
      <style>{`
        @media (max-width: 860px) {
          .navlinks { display: none !important; }
          .navtoggle { display: inline-block !important; }
        }
      `}</style>
    </nav>
  );
}

function Home() {
  return (
    <>
      <header style={{ position: "relative", overflow: "hidden",
        background: "radial-gradient(120% 100% at 80% 0%, var(--pine-600), var(--pine-900) 70%)" }}>
        <HeroArt />
        <div className="wrap" style={{ position: "relative", padding: "92px 24px 96px" }}>
          <div style={{ maxWidth: 660 }}>
            <div className="eyebrow">Metal recovery &middot; Victoria, Australia</div>
            <h1 className="display" style={{ fontSize: "clamp(34px, 6vw, 60px)",
              margin: "18px 0 0" }}>
              We recover the metals<br />the world throws away.
            </h1>
            <p style={{ fontSize: 18, color: "var(--sub)", marginTop: 20,
              maxWidth: 560, lineHeight: 1.6 }}>
              Sarix uses electrochemical processes to recover critical and precious
              metals from electronic waste and other secondary streams &mdash; turning
              discarded material into clean, traceable, low-carbon metal.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              <a href="#services" className="btn btn-primary">Our services &rarr;</a>
              <a href="#rnd" className="btn btn-ghost">R&amp;D &amp; analysis</a>
            </div>
            <div style={{ display: "flex", gap: 28, marginTop: 40, flexWrap: "wrap" }}>
              {[["Cu&middot;Co&middot;Ni&middot;Li", "Critical metals"],
                ["Au&middot;Ag&middot;Pd", "Precious metals"],
                ["Low-carbon", "Electrochemical process"]].map(([a, b]) => (
                <div key={b}>
                  <div className="display" style={{ fontSize: 20, color: "var(--leaf-200)" }}
                    dangerouslySetInnerHTML={{ __html: a }} />
                  <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="eyebrow">Why it matters</div>
          <h2 className="display" style={{ fontSize: "clamp(24px,3.5vw,34px)",
            margin: "14px 0 0", maxWidth: 760 }}>
            E-waste is the fastest-growing waste stream on earth &mdash; and one of the
            richest untapped metal sources.
          </h2>
          <div className="grid" style={{ gridTemplateColumns:
            "repeat(auto-fit, minmax(230px,1fr))", marginTop: 34 }}>
            {[
              ["Recover, don't deplete", "Every gram pulled from a circuit board is a gram not mined from the ground, easing pressure on primary reserves and tailings dams."],
              ["Cleaner by chemistry", "Electrochemical recovery runs at low temperature, uses fewer reagents, makes less sludge and pairs naturally with renewable power."],
              ["Traceable green metal", "Recovered metal carries a verifiable recycled origin \u2014 exactly what battery, electronics and clean-energy supply chains now demand."],
            ].map(([h, b]) => (
              <div key={h} className="card">
                <div className="display" style={{ fontSize: 17, color: "var(--leaf-200)" }}>{h}</div>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, marginTop: 10,
                  marginBottom: 0 }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function Services() {
  const items = [
    ["E-waste metal recovery", "Recovery of copper, gold, silver, palladium, tin and more from printed circuit boards, connectors and electronic scrap using electrochemical leaching and deposition.", "Au \u00b7 Ag \u00b7 Pd \u00b7 Cu \u00b7 Sn"],
    ["Battery & critical-metal recovery", "Selective recovery of cobalt, nickel, lithium and manganese from spent lithium-ion battery material and leachates for the EV and storage supply chain.", "Co \u00b7 Ni \u00b7 Li \u00b7 Mn"],
    ["Tailings & secondary streams", "Recovery from mine tailings, acid mine drainage, effluents and process streams \u2014 pairing metal value with waste remediation.", "Cu \u00b7 Zn \u00b7 REE"],
    ["Process design & feasibility", "Bench-to-pilot process development, recovery-rate and energy modelling, and techno-economic assessment for your specific feed.", "Design \u00b7 TEA"],
  ];
  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Services</div>
        <h2 className="display" style={{ fontSize: "clamp(26px,4vw,40px)",
          margin: "14px 0 8px" }}>What we recover</h2>
        <p className="muted" style={{ maxWidth: 620, fontSize: 15.5, lineHeight: 1.6 }}>
          Sarix turns end-of-life electronics and other waste into recovered metal.
          All services are quote-based and tailored to your material and volume.
        </p>
        <div className="grid" style={{ gridTemplateColumns:
          "repeat(auto-fit, minmax(280px,1fr))", marginTop: 30 }}>
          {items.map(([h, b, tag]) => (
            <div key={h} className="card">
              <div style={{ display: "inline-block", fontSize: 11, fontWeight: 600,
                letterSpacing: ".06em", color: "var(--copper-2)",
                border: "1px solid var(--line-2)", borderRadius: 999,
                padding: "4px 11px", marginBottom: 14 }}>{tag}</div>
              <div className="display" style={{ fontSize: 19 }}>{h}</div>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, marginTop: 10,
                marginBottom: 0 }}>{b}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 30 }}>
          <a href="#contact" className="btn btn-primary">Request a recovery quote &rarr;</a>
        </div>
      </div>
    </section>
  );
}

function RnD() {
  const caps = [
    ["Voltammetry & potentiostatic studies", "Cyclic voltammetry, LSV, chronoamperometry and chronopotentiometry to characterise redox behaviour, deposition potentials and reaction kinetics."],
    ["Electrodeposition & electrowinning trials", "Bench-scale deposition and winning tests to determine recovery rate, current efficiency, deposit purity and energy intensity for your feed."],
    ["Electrolyte & electrode optimisation", "Screening of electrolyte composition, pH and electrode materials to maximise selectivity between competing metals."],
    ["Leachate & material characterisation", "Compositional analysis of leachates, tailings and electronic-scrap fractions to map what is recoverable and at what grade."],
    ["Impedance & corrosion analysis", "Electrochemical impedance spectroscopy and corrosion testing for electrode durability and process robustness."],
    ["Techno-economic modelling", "Recovery, energy and revenue modelling per feed \u2014 see our live model on the Revenue Model page."],
  ];
  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">R&amp;D &amp; electrochemical analysis</div>
        <h2 className="display" style={{ fontSize: "clamp(26px,4vw,40px)",
          margin: "14px 0 8px" }}>Bring us your material.</h2>
        <p className="muted" style={{ maxWidth: 660, fontSize: 15.5, lineHeight: 1.6 }}>
          Our R&amp;D facility is equipped with electrochemical instrumentation, and we
          are happy to run electrochemical analysis of materials on a quote basis.
          Whether you are evaluating a waste stream or developing a recovery process,
          we can help you understand what is recoverable.
        </p>
        <div className="grid" style={{ gridTemplateColumns:
          "repeat(auto-fit, minmax(280px,1fr))", marginTop: 30 }}>
          {caps.map(([h, b]) => (
            <div key={h} className="card">
              <div className="display" style={{ fontSize: 17, color: "var(--leaf-200)" }}>{h}</div>
              <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.6, marginTop: 9,
                marginBottom: 0 }}>{b}</p>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 24, display: "flex",
          flexWrap: "wrap", alignItems: "center", justifyContent: "space-between",
          gap: 16, borderColor: "var(--line-2)" }}>
          <div>
            <div className="display" style={{ fontSize: 18 }}>
              Need electrochemical analysis of a material?
            </div>
            <div className="muted" style={{ fontSize: 14, marginTop: 4 }}>
              Send us the details and we will prepare a quote.
            </div>
          </div>
          <a href="#contact" className="btn btn-primary">Request analysis quote &rarr;</a>
        </div>
      </div>
    </section>
  );
}

function ModelPage() {
  return (
    <section style={{ padding: "32px 0 60px" }}>
      <div className="wrap">
        <div className="eyebrow">Tool</div>
        <h2 className="display" style={{ fontSize: "clamp(24px,3.5vw,34px)",
          margin: "12px 0 6px" }}>Recovery revenue model</h2>
        <p className="muted" style={{ maxWidth: 660, fontSize: 15, lineHeight: 1.6,
          marginBottom: 22 }}>
          An interactive, research-anchored model of the economics of electrochemical
          metal recovery. Adjust any input to test a scenario. Illustrative only &mdash; not
          investment advice.
        </p>
      </div>
      <div className="wrap"><Calculator /></div>
    </section>
  );
}

function About() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <div className="eyebrow">About Sarix</div>
        <h2 className="display" style={{ fontSize: "clamp(26px,4vw,40px)",
          margin: "14px 0 16px" }}>
          A Victorian company built around recovery, not extraction.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--ink)" }}>
          Sarix Pty Ltd is an Australian company based in Victoria, working on the
          recovery of metals from electronic waste and other secondary streams using
          electrochemical techniques. We believe the materials our economy needs are
          already in circulation &mdash; in old devices, batteries and mine waste &mdash; waiting
          to be recovered cleanly rather than mined again.
        </p>
        <p className="muted" style={{ fontSize: 15.5, lineHeight: 1.7, marginTop: 14 }}>
          Alongside recovery, we run an R&amp;D and electrochemical analysis service,
          helping partners characterise their materials and develop viable recovery
          processes. Sustainability is not a side note for us &mdash; it is the reason the
          company exists.
        </p>
        <div className="grid" style={{ gridTemplateColumns:
          "repeat(auto-fit, minmax(160px,1fr))", marginTop: 30 }}>
          {[["Sarix Pty Ltd", "Registered company"],
            ["ACN 698 649 188", "Australian Company Number"],
            ["Victoria, Australia", "Based in"],
            ["Limited by shares", "Proprietary company"]].map(([a, b]) => (
            <div key={a} className="card" style={{ padding: 18 }}>
              <div className="display" style={{ fontSize: 15.5, color: "var(--leaf-200)" }}>{a}</div>
              <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const subject = encodeURIComponent("Enquiry \u2014 Sarix Pty Ltd");
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <div className="eyebrow">Contact</div>
        <h2 className="display" style={{ fontSize: "clamp(26px,4vw,40px)",
          margin: "14px 0 12px" }}>Let&rsquo;s talk recovery.</h2>
        <p className="muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
          Tell us about your material &mdash; electronic waste, batteries, tailings or a
          stream you want analysed &mdash; and we will get back to you with a quote.
        </p>
        <div className="card" style={{ marginTop: 26, borderColor: "var(--line-2)" }}>
          <div className="muted" style={{ fontSize: 12, letterSpacing: ".06em",
            textTransform: "uppercase" }}>Email us</div>
          <a href={`mailto:${CONTACT}?subject=${subject}`} className="display"
            style={{ fontSize: "clamp(20px,3.5vw,30px)", color: "var(--copper-2)",
              textDecoration: "none", display: "inline-block", marginTop: 8,
              wordBreak: "break-all" }}>{CONTACT}</a>
          <div style={{ marginTop: 22 }}>
            <a href={`mailto:${CONTACT}?subject=${subject}`} className="btn btn-primary">
              Compose email &rarr;</a>
          </div>
        </div>
        <p className="muted" style={{ fontSize: 13.5, marginTop: 18 }}>
          Prefer to share documents? Mention your material type, approximate volume,
          and which metals you are targeting, and we will advise on next steps.
        </p>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{ padding: "10px 0 70px" }}>
      <div className="wrap">
        <div className="card" style={{
          background: "linear-gradient(110deg, var(--moss-500), var(--pine-700))",
          borderColor: "var(--line-2)", display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "space-between", gap: 18,
          padding: 30 }}>
          <div>
            <h3 className="display" style={{ fontSize: "clamp(20px,3vw,26px)",
              margin: 0 }}>Have material to recover or analyse?</h3>
            <p style={{ color: "var(--leaf-200)", fontSize: 14.5, margin: "8px 0 0" }}>
              Quote-based &middot; Based in Victoria &middot; Electrochemical recovery &amp; R&amp;D.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary">Get a quote &rarr;</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "34px 0",
      background: "var(--pine-900)" }}>
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap",
        justifyContent: "space-between", gap: 18 }}>
        <div style={{ maxWidth: 320 }}>
          <Logo />
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.6, marginTop: 12 }}>
            Electrochemical recovery of metals from electronic waste and secondary
            streams. Sustainable by design.
          </p>
        </div>
        <div style={{ fontSize: 13.5, color: "var(--sub)", lineHeight: 1.9 }}>
          <div style={{ color: "var(--ink)", fontWeight: 600, marginBottom: 6 }}>Sarix Pty Ltd</div>
          ACN 698 649 188<br />
          Victoria, Australia<br />
          <a href={`mailto:${CONTACT}`} style={{ color: "var(--copper-2)",
            textDecoration: "none" }}>{CONTACT}</a>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.9 }}>
          {NAV.map(([k, label]) => (
            <div key={k}><a href={`#${k}`} style={{ color: "var(--sub)",
              textDecoration: "none" }}>{label}</a></div>
          ))}
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 26 }}>
        <hr className="divider" />
        <p className="muted" style={{ fontSize: 11.5, marginTop: 16, lineHeight: 1.6 }}>
          &copy; {new Date().getFullYear()} Sarix Pty Ltd (ACN 698 649 188). The revenue
          model on this site is an illustrative decision tool with research-anchored
          recovery figures and approximate market prices &mdash; not investment, financial
          or engineering advice. Validate against site-specific data before any
          decision.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const route = useHashRoute();
  let page;
  if (route === "services") page = <Services />;
  else if (route === "rnd") page = <RnD />;
  else if (route === "model") page = <ModelPage />;
  else if (route === "about") page = <About />;
  else if (route === "contact") page = <Contact />;
  else page = <Home />;
  return (
    <>
      <Nav route={route} />
      {page}
      {(route === "services" || route === "rnd" || route === "about") && <CTA />}
      <Footer />
    </>
  );
}
