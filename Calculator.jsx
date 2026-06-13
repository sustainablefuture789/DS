import React, { useState, useMemo, useEffect } from "react";

// ---------------------------------------------------------------------------
// Electrochemical Metal Recovery — Interactive Business Model (GitHub edition)
// Modes: Single metal  |  Multi-metal co-recovery (several metals from one feed)
//
// Recovery & energy defaults trace to the 100-article research set.
// Metal price defaults: approximate spot levels, June 2026 (user-editable).
// All financial figures are illustrative scenario assumptions — NOT a verified
// forecast or investment advice.
// ---------------------------------------------------------------------------

const FMT = (n, d = 0) =>
  n === null || n === undefined || isNaN(n)
    ? "—"
    : n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const USD = (n, d = 0) => "$" + FMT(n, d);

// Single-metal presets (research-anchored). grade = kg metal per tonne feed.
const PRESETS = {
  "Copper — AMD / leached tailings": {
    metal: "Copper", price: 14200, grade: 4.5, recovery: 0.92, energy: 5.0,
    note: "Electrowinning: >92% Cu, ~3.5–7 kWh/kg (Cerovo AMD, SX-EW tailings).",
    electrode: "Porous Cu sheet / carbon felt cathode",
  },
  "Cobalt — spent NMC batteries": {
    metal: "Cobalt", price: 56000, grade: 110, recovery: 0.964, energy: 8.0,
    note: "Selective electrodeposition: ~96.4% Co purity (Nat. Commun. 2021).",
    electrode: "PDADMA-coated cathode, sequential deposition",
  },
  "Nickel — spent NMC batteries": {
    metal: "Nickel", price: 18000, grade: 150, recovery: 0.941, energy: 7.0,
    note: "Selective electrodeposition: ~94.1% Ni purity (Nat. Commun. 2021).",
    electrode: "Interface-controlled cathode",
  },
  "Lithium — brine / battery leachate": {
    metal: "Lithium (LCE)", price: 24000, grade: 8, recovery: 0.80, energy: 1.1,
    note: "Redox-couple electrodialysis: ~1.1 kWh/kg Li (Matter 2024).",
    electrode: "Li-conductive ceramic / λ-MnO₂ membrane",
  },
  "Gold — e-waste PCBs": {
    metal: "Gold", price: 135000000, grade: 0.25, recovery: 0.99, energy: 12.0,
    note: "Electrodeposition on porous cathode: ~99% Au (RSC Adv. 2020).",
    electrode: "Porous glassy-carbon cathode",
  },
  "Zinc — EAF dust / effluent": {
    metal: "Zinc", price: 2900, grade: 200, recovery: 0.95, energy: 3.3,
    note: "Electrowinning after purification (EAFD, electroplating effluent).",
    electrode: "Al cathode / Pb-alloy anode",
  },
};

// Co-recovery library: metals that realistically co-occur in one feed.
// Default values are research-anchored grades/recoveries; all editable.
const COREC = {
  "Spent NMC battery leachate": [
    { metal: "Cobalt", price: 56000, grade: 110, recovery: 0.964, energy: 8.0, on: true },
    { metal: "Nickel", price: 18000, grade: 150, recovery: 0.941, energy: 7.0, on: true },
    { metal: "Lithium (LCE)", price: 24000, grade: 70, recovery: 0.80, energy: 1.1, on: true },
    { metal: "Manganese", price: 2100, grade: 90, recovery: 0.85, energy: 4.0, on: false },
    { metal: "Copper", price: 14200, grade: 12, recovery: 0.95, energy: 5.0, on: true },
  ],
  "E-waste PCB leachate": [
    { metal: "Gold", price: 135000000, grade: 0.25, recovery: 0.99, energy: 12.0, on: true },
    { metal: "Silver", price: 2100000, grade: 1.0, recovery: 0.95, energy: 9.0, on: true },
    { metal: "Palladium", price: 38000000, grade: 0.11, recovery: 0.99, energy: 10.0, on: true },
    { metal: "Copper", price: 14200, grade: 200, recovery: 0.99, energy: 4.0, on: true },
    { metal: "Tin", price: 33000, grade: 30, recovery: 0.90, energy: 5.0, on: false },
  ],
  "Mine tailings (polymetallic)": [
    { metal: "Copper", price: 14200, grade: 4.5, recovery: 0.92, energy: 5.0, on: true },
    { metal: "Zinc", price: 2900, grade: 6.0, recovery: 0.90, energy: 3.3, on: true },
    { metal: "Cobalt", price: 56000, grade: 0.6, recovery: 0.80, energy: 9.0, on: true },
    { metal: "Lead", price: 1950, grade: 5.0, recovery: 0.88, energy: 3.0, on: false },
    { metal: "Gold", price: 135000000, grade: 0.0008, recovery: 0.90, energy: 12.0, on: true },
  ],
};

const PALETTE = {
  bg: "#0E1B17", panel: "#15261F", panel2: "#1B3128",
  ink: "#EAF2EC", sub: "#9FB8A8", line: "#2C4A3B",
  cu: "#C8742E", au: "#D9B23B", li: "#5FB6C9", co: "#7E9CE0",
  pos: "#5FBF8B", neg: "#E0795F",
};

function initialsOf(name) {
  const w = (name || "").trim().split(/\s+/).filter(Boolean);
  if (!w.length) return "—";
  if (w.length === 1) return w[0].slice(0, 2).toUpperCase();
  return (w[0][0] + w[w.length - 1][0]).toUpperCase();
}
const load = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

function Field({ label, value, onChange, step = 1, min = 0, suffix, hint }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <div style={{ fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase",
        color: PALETTE.sub, marginBottom: 5 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input type="number" value={value} step={step} min={min}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          style={{ flex: 1, background: PALETTE.bg, border: `1px solid ${PALETTE.line}`,
            color: PALETTE.ink, padding: "9px 11px", borderRadius: 8, fontSize: 15,
            fontVariantNumeric: "tabular-nums", outline: "none", width: "100%" }} />
        {suffix && <span style={{ color: PALETTE.sub, fontSize: 13, minWidth: 38 }}>{suffix}</span>}
      </div>
      {hint && <div style={{ fontSize: 10.5, color: PALETTE.sub, marginTop: 4, opacity: .8 }}>{hint}</div>}
    </label>
  );
}

function Stat({ label, value, accent, big }) {
  return (
    <div style={{ background: PALETTE.panel2, border: `1px solid ${PALETTE.line}`,
      borderRadius: 10, padding: "14px 16px" }}>
      <div style={{ fontSize: 10.5, letterSpacing: ".06em", textTransform: "uppercase",
        color: PALETTE.sub, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: big ? 26 : 20, fontWeight: 600, color: accent || PALETTE.ink,
        fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>{value}</div>
    </div>
  );
}

export default function Calculator() {
  const presetKeys = Object.keys(PRESETS);
  const corecKeys = Object.keys(COREC);

  const [mode, setMode] = useState("single"); // "single" | "multi"

  // shared plant + market inputs
  const [tonnage, setTonnage] = useState(50000);
  const [power, setPower] = useState(0.08);
  const [opexOther, setOpexOther] = useState(40);
  const [capex, setCapex] = useState(28);
  const [years, setYears] = useState(10);
  const [discount, setDiscount] = useState(12);

  // single-metal state
  const [presetKey, setPresetKey] = useState(presetKeys[0]);
  const p = PRESETS[presetKey];
  const [grade, setGrade] = useState(p.grade);
  const [recovery, setRecovery] = useState(Math.round(p.recovery * 100));
  const [price, setPrice] = useState(p.price);
  const [energy, setEnergy] = useState(p.energy);
  function choosePreset(k) {
    setPresetKey(k); const np = PRESETS[k];
    setGrade(np.grade); setRecovery(Math.round(np.recovery * 100));
    setPrice(np.price); setEnergy(np.energy);
  }

  // multi-metal state
  const [corecKey, setCorecKey] = useState(corecKeys[0]);
  const [rows, setRows] = useState(COREC[corecKeys[0]].map((r) => ({ ...r })));
  function chooseCorec(k) { setCorecKey(k); setRows(COREC[k].map((r) => ({ ...r }))); }
  function updateRow(i, field, val) {
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [field]: val } : r)));
  }

  // ---- single-metal economics
  const single = useMemo(() => {
    const metalKg = tonnage * grade * (recovery / 100);
    const metalT = metalKg / 1000;
    const revenue = metalT * price;
    const energyCost = metalKg * energy * power;
    const otherOpex = tonnage * opexOther;
    const opex = energyCost + otherOpex;
    const grossProfit = revenue - opex;
    const margin = revenue > 0 ? grossProfit / revenue : 0;
    return { revenue, energyCost, otherOpex, grossProfit, margin, metalT };
  }, [tonnage, grade, recovery, price, energy, power, opexOther]);

  // ---- multi-metal economics (sum across active metals, one shared feed)
  const multi = useMemo(() => {
    let revenue = 0, energyCost = 0;
    const perMetal = rows.map((r) => {
      if (!r.on) return { ...r, rev: 0, kg: 0 };
      const kg = tonnage * r.grade * r.recovery;
      const rev = (kg / 1000) * r.price;
      const ec = kg * r.energy * power;
      revenue += rev; energyCost += ec;
      return { ...r, rev, kg };
    });
    const otherOpex = tonnage * opexOther; // charged once on the shared feed
    const grossProfit = revenue - energyCost - otherOpex;
    const margin = revenue > 0 ? grossProfit / revenue : 0;
    return { revenue, energyCost, otherOpex, grossProfit, margin, perMetal };
  }, [rows, tonnage, power, opexOther]);

  const active = mode === "single" ? single : multi;

  // investment metrics from whichever mode's gross profit
  const inv = useMemo(() => {
    const gp = active.grossProfit;
    const capexAbs = capex * 1e6;
    const payback = gp > 0 ? capexAbs / gp : null;
    const r = discount / 100;
    let npv = -capexAbs;
    for (let t = 1; t <= years; t++) npv += gp / Math.pow(1 + r, t);
    const roi = capexAbs > 0 ? (gp * years - capexAbs) / capexAbs : null;
    return { payback, npv, roi, capexAbs };
  }, [active, capex, years, discount]);

  const accent =
    mode === "multi" ? PALETTE.au
    : p.metal.includes("Gold") ? PALETTE.au
    : p.metal.includes("Lith") ? PALETTE.li
    : (p.metal.includes("Cobalt") || p.metal.includes("Nickel")) ? PALETTE.co
    : PALETTE.cu;

  const maxBar = Math.max(active.revenue, 1);
  const bar = (v) => `${Math.max(0, (Math.abs(v) / maxBar) * 100)}%`;

  return (
    <div style={{ background: PALETTE.bg, color: PALETTE.ink,
      fontFamily: "'Inter', system-ui, sans-serif", padding: "8px 0",
      borderRadius: 16, border: `1px solid ${PALETTE.line}` }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "18px 22px" }}>

        {/* mode toggle */}
        <div style={{ display: "inline-flex", background: PALETTE.panel,
          border: `1px solid ${PALETTE.line}`, borderRadius: 22, padding: 3,
          marginBottom: 18 }}>
          {[["single", "Single metal"], ["multi", "Multi-metal co-recovery"]].map(([k, lbl]) => (
            <button key={k} onClick={() => setMode(k)}
              style={{ background: mode === k ? accent : "transparent",
                color: mode === k ? PALETTE.bg : PALETTE.ink, border: "none",
                padding: "7px 16px", borderRadius: 20, fontSize: 12.5, cursor: "pointer",
                fontWeight: mode === k ? 700 : 400 }}>{lbl}</button>
          ))}
        </div>

        {/* preset / feed chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {(mode === "single" ? presetKeys : corecKeys).map((k) => {
            const on = mode === "single" ? k === presetKey : k === corecKey;
            const click = mode === "single" ? () => choosePreset(k) : () => chooseCorec(k);
            return (
              <button key={k} onClick={click}
                style={{ background: on ? accent : PALETTE.panel,
                  color: on ? PALETTE.bg : PALETTE.ink,
                  border: `1px solid ${on ? accent : PALETTE.line}`,
                  padding: "7px 13px", borderRadius: 20, fontSize: 12.5,
                  cursor: "pointer", fontWeight: on ? 600 : 400 }}>{k}</button>
            );
          })}
        </div>

        {mode === "single" && (
          <div style={{ background: PALETTE.panel, border: `1px solid ${PALETTE.line}`,
            borderRadius: 10, padding: "12px 16px", marginBottom: 22, fontSize: 12.5,
            color: PALETTE.sub }}>
            <strong style={{ color: accent }}>Process basis:</strong> {p.electrode}. {p.note}
          </div>
        )}

        {/* ============ SINGLE-METAL LAYOUT ============ */}
        {mode === "single" && (
          <div style={{ display: "grid",
            gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: 22 }}>
            <div>
              <h2 style={sectH}>Feed & process</h2>
              <Field label="Feed processed" value={tonnage} onChange={setTonnage}
                step={1000} suffix="t/yr" hint="Tonnes of tailings / waste per year" />
              <Field label="Metal grade in feed" value={grade} onChange={setGrade}
                step={0.5} suffix="kg/t" hint="Kg of target metal per tonne of feed" />
              <Field label="Electrochemical recovery" value={recovery} onChange={setRecovery}
                step={1} suffix="%" hint="Research-anchored" />
              <Field label="Energy intensity" value={energy} onChange={setEnergy}
                step={0.1} suffix="kWh/kg" hint="Electricity per kg metal" />
              <h2 style={{ ...sectH, marginTop: 20 }}>Market & cost</h2>
              <Field label="Metal price" value={price} onChange={setPrice}
                step={100} suffix="$/t" hint="≈ June 2026 spot — editable" />
              <Field label="Electricity price" value={power} onChange={setPower}
                step={0.01} suffix="$/kWh" hint="Lower with renewables" />
              <Field label="Other opex" value={opexOther} onChange={setOpexOther}
                step={5} suffix="$/t" hint="Reagents, labour, maintenance per tonne" />
              <h2 style={{ ...sectH, marginTop: 20 }}>Capital</h2>
              <Field label="Plant capex" value={capex} onChange={setCapex}
                step={1} suffix="$M" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label="Project life" value={years} onChange={setYears} step={1} suffix="yr" />
                <Field label="Discount rate" value={discount} onChange={setDiscount} step={1} suffix="%" />
              </div>
            </div>
            <OutputPanel active={single} inv={inv} accent={accent} years={years}
              bar={bar} />
          </div>
        )}

        {/* ============ MULTI-METAL LAYOUT ============ */}
        {mode === "multi" && (
          <div>
            <div style={{ display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12,
              marginBottom: 18 }}>
              <Field label="Feed processed" value={tonnage} onChange={setTonnage}
                step={1000} suffix="t/yr" />
              <Field label="Electricity price" value={power} onChange={setPower}
                step={0.01} suffix="$/kWh" />
              <Field label="Other opex" value={opexOther} onChange={setOpexOther}
                step={5} suffix="$/t" />
              <Field label="Plant capex" value={capex} onChange={setCapex} step={1} suffix="$M" />
              <Field label="Project life" value={years} onChange={setYears} step={1} suffix="yr" />
              <Field label="Discount rate" value={discount} onChange={setDiscount} step={1} suffix="%" />
            </div>

            <h2 style={sectH}>Metals recovered from this feed</h2>
            <div style={{ overflowX: "auto", marginBottom: 18 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5,
                minWidth: 640 }}>
                <thead>
                  <tr style={{ color: PALETTE.sub, textAlign: "left" }}>
                    {["On", "Metal", "Grade kg/t", "Recovery %", "Energy kWh/kg",
                      "Price $/t", "Revenue $/yr"].map((h) => (
                      <th key={h} style={{ padding: "6px 8px", fontWeight: 600,
                        borderBottom: `1px solid ${PALETTE.line}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {multi.perMetal.map((r, i) => (
                    <tr key={i} style={{ opacity: r.on ? 1 : 0.4,
                      borderBottom: `1px solid ${PALETTE.line}` }}>
                      <td style={td}>
                        <input type="checkbox" checked={r.on}
                          onChange={(e) => updateRow(i, "on", e.target.checked)}
                          style={{ accentColor: accent, width: 16, height: 16 }} />
                      </td>
                      <td style={{ ...td, fontWeight: 600 }}>{r.metal}</td>
                      <td style={td}><NumCell v={r.grade} on={(x) => updateRow(i, "grade", x)} step={0.0001} /></td>
                      <td style={td}><NumCell v={Math.round(r.recovery * 100)} suffix
                        on={(x) => updateRow(i, "recovery", x / 100)} step={1} /></td>
                      <td style={td}><NumCell v={r.energy} on={(x) => updateRow(i, "energy", x)} step={0.5} /></td>
                      <td style={td}><NumCell v={r.price} on={(x) => updateRow(i, "price", x)} step={100} wide /></td>
                      <td style={{ ...td, color: accent, fontVariantNumeric: "tabular-nums",
                        fontWeight: 600 }}>{USD(r.rev)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <OutputPanel active={multi} inv={inv} accent={accent} years={years}
              bar={bar} wide />
          </div>
        )}

        {/* business model canvas */}
        <h2 style={{ fontSize: 15, fontWeight: 700, margin: "30px 0 14px" }}>
          The ideal business model
        </h2>
        <div style={cardGrid}>
          {[
            ["Value proposition", "Recover critical & precious metals from waste others discard. Lower-emission, modular, renewable-powered electrochemical plants sited at the tailings dam or recycler — turning a remediation liability into a metal revenue stream."],
            ["Customers & buyers", "Battery & cathode makers, copper smelters, EV and electronics OEMs seeking traceable 'green' metal; mine owners paying for tailings remediation; refiners buying concentrate."],
            ["Revenue streams", "1) Sale of recovered metal (primary). 2) Tolling / processing fees per tonne treated. 3) Remediation & water-treatment service fees. 4) Green-premium / certified-recycled offtake contracts."],
            ["Cost structure", "Electricity (the swing variable — slashed by renewables), electrodes & reagents, labour, maintenance, modular capex. Feed is cheap or negative-cost (paid to take waste)."],
            ["Key advantage", "Selectivity & purity at low temperature; small modular footprint deployable on-site; pairs with renewables for low-carbon metal; avoids smelting CO₂ and large reagent sludge."],
            ["Moat & scaling", "Process IP on electrode/electrolyte selectivity; offtake lock-ins; replicable modular units across many sites; data flywheel from each deployment improving recovery."],
          ].map(([h, b], i) => (
            <div key={i} style={card}>
              <div style={{ ...cardH, color: accent }}>{h}</div>
              <div style={cardB}>{b}</div>
            </div>
          ))}
        </div>

        {/* future scope */}
        <h2 style={{ fontSize: 15, fontWeight: 700, margin: "30px 0 14px" }}>
          Future scope for mining
        </h2>
        <div style={cardGrid}>
          {[
            ["Reprocess the backlog", "Billions of tonnes of legacy tailings hold dispersed Cu, Co, Ni, REE and precious metals. Electrochemical in-situ and direct-electrodeposition routes can mine waste without re-excavation."],
            ["Renewable-powered metal", "Co-locating with solar/wind turns electricity from the main cost into the main edge, producing certified low-carbon metal that commands an offtake premium."],
            ["On-site modular plants", "Container-scale units at the dam or recycler cut transport and tailings risk, and let one operator replicate the same unit across a whole portfolio of sites."],
            ["Closing the battery loop", "As EV batteries retire en masse, selective Co/Ni/Li electro-recovery feeds cathode makers directly — secondary supply becomes a structural, not marginal, source."],
            ["Supply-chain security", "With cobalt and lithium increasingly treated as strategic national assets, domestic electrochemical recovery hedges export-quota shocks and price volatility."],
            ["AI-optimised operation", "Each deployment generates process data; models tune potential, electrolyte and scheduling to lift recovery and cut energy — a flywheel improving margins over time."],
          ].map(([h, b], i) => (
            <div key={i} style={{ ...card, background: PALETTE.panel2 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 7 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: accent }}>
                  {String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{h}</span>
              </div>
              <div style={cardB}>{b}</div>
            </div>
          ))}
        </div>

        {/* disclaimer */}
        <div style={{ marginTop: 26, paddingTop: 16, borderTop: `1px solid ${PALETTE.line}`,
          fontSize: 11.5, color: PALETTE.sub, lineHeight: 1.55 }}>
          <strong style={{ color: PALETTE.ink }}>Read this.</strong> Recovery rates and
          energy intensities are anchored to the cited research; metal prices are
          approximate June 2026 spot levels and move daily. Tonnage, grade, capex and opex
          are scenario assumptions you set, not a verified projection. This is an
          illustrative decision tool for exploring economics — not investment, financial,
          or engineering advice. Validate every figure against site-specific data, a
          bankable feasibility study and current markets before any real decision.
        </div>
      </div>
    </div>
  );
}

const sectH = { fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase",
  color: PALETTE.sub, margin: "0 0 14px" };
const td = { padding: "8px 8px", verticalAlign: "middle" };
const cardGrid = { display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 };
const card = { background: PALETTE.panel, border: `1px solid ${PALETTE.line}`,
  borderRadius: 10, padding: "15px 16px" };
const cardH = { fontSize: 11, letterSpacing: ".05em", textTransform: "uppercase",
  marginBottom: 7 };
const cardB = { fontSize: 12.5, color: PALETTE.ink, lineHeight: 1.5, opacity: .92 };

function NumCell({ v, on, step = 1, wide }) {
  return (
    <input type="number" value={v} step={step}
      onChange={(e) => on(parseFloat(e.target.value) || 0)}
      style={{ width: wide ? 110 : 78, background: PALETTE.bg,
        border: `1px solid ${PALETTE.line}`, color: PALETTE.ink, padding: "5px 7px",
        borderRadius: 6, fontSize: 12.5, fontVariantNumeric: "tabular-nums",
        outline: "none" }} />
  );
}

function OutputPanel({ active, inv, accent, years, bar, wide }) {
  return (
    <div>
      <h2 style={sectH}>Annual outcome</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12,
        marginBottom: 12 }}>
        <Stat label="Revenue" value={USD(active.revenue)} accent={accent} big />
        <Stat label="Gross profit / yr" value={USD(active.grossProfit)}
          accent={active.grossProfit >= 0 ? PALETTE.pos : PALETTE.neg} big />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12,
        marginBottom: 18 }}>
        <Stat label="Gross margin" value={`${FMT(active.margin * 100, 1)}%`}
          accent={active.margin >= 0 ? PALETTE.pos : PALETTE.neg} />
        <Stat label="Payback"
          value={inv.payback ? `${FMT(inv.payback, 1)} yr` : "—"}
          accent={inv.payback && inv.payback < years ? PALETTE.pos : PALETTE.neg} />
        <Stat label={`NPV (${years}yr)`} value={USD(inv.npv / 1e6, 1) + "M"}
          accent={inv.npv >= 0 ? PALETTE.pos : PALETTE.neg} />
      </div>

      <div style={{ background: PALETTE.panel, border: `1px solid ${PALETTE.line}`,
        borderRadius: 10, padding: "16px 18px", marginBottom: 8 }}>
        <div style={{ fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase",
          color: PALETTE.sub, marginBottom: 12 }}>Revenue → profit (per year)</div>
        {[
          ["Revenue", active.revenue, accent],
          ["– Energy cost", active.energyCost, PALETTE.li],
          ["– Other opex", active.otherOpex, "#8aa0b8"],
          ["= Gross profit", active.grossProfit,
            active.grossProfit >= 0 ? PALETTE.pos : PALETTE.neg],
        ].map(([label, val, col], i) => (
          <div key={i} style={{ marginBottom: 11 }}>
            <div style={{ display: "flex", justifyContent: "space-between",
              fontSize: 12.5, marginBottom: 4 }}>
              <span style={{ color: PALETTE.sub }}>{label}</span>
              <span style={{ fontVariantNumeric: "tabular-nums", color: col }}>{USD(val)}</span>
            </div>
            <div style={{ height: 7, background: PALETTE.bg, borderRadius: 4,
              overflow: "hidden" }}>
              <div style={{ width: bar(val), height: "100%", background: col,
                borderRadius: 4, transition: "width .35s ease" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
