import { useState, useEffect } from "react";

const PHASES = [
  {
    id: 1,
    label: "Phase 1",
    title: "LOI & Due Diligence Setup",
    timeline: "Days 1\u20135",
    color: "#1a6b4a",
    sections: [
      {
        id: "A",
        title: "Letter of Intent (LOI)",
        items: [
          { id: "A1", text: "Draft LOI \u2014 include purchase price, deposit, inspection rights, exclusivity (10\u201314 days), subject-to conditions", sub: ["Purchase price with currency & payment method", "Non-refundable vs. refundable deposit terms ($50K\u2013$150K typical)", "Escrow agent designation (JSSI, Aviation Finance, or similar)", "Right of inspection and right to rescind", "Delivery location and target closing date"] },
          { id: "A2", text: "Obtain seller countersignature \u2014 distribute fully executed LOI" },
          { id: "A3", text: "Confirm exclusivity window in writing with seller or seller\u2019s broker" },
          { id: "A4", text: "Collect deposit and wire to designated escrow account" },
          { id: "A5", text: "Confirm escrow receipt and issue confirmation to all parties" },
        ]
      },
      {
        id: "B",
        title: "Buyer Qualification & Setup",
        items: [
          { id: "B1", text: "Confirm buyer\u2019s identity and entity structure (individual, LLC, corp, trust, foreign entity)" },
          { id: "B2", text: "Obtain proof of funds or financing commitment letter" },
          { id: "B3", text: "Determine intended aircraft registration country (FAA N-reg, EASA, Cayman, Isle of Man, etc.)" },
          { id: "B4", text: "Identify tax structure and jurisdictional exposure (sales tax, use tax, VAT, import duties)" },
          { id: "B5", text: "Confirm pilot certificates and qualifications for CL-604 type" },
          { id: "B6", text: "Identify and retain aviation insurance broker" },
          { id: "B7", text: "Identify and retain aviation tax counsel" },
          { id: "B8", text: "Identify and retain aircraft management company if applicable" },
        ]
      }
    ]
  },
  {
    id: 2,
    label: "Phase 2",
    title: "Records & Regulatory Compliance",
    timeline: "Days 3\u201310",
    color: "#1a4a6b",
    sections: [
      {
        id: "C",
        title: "FAA / Registry Records Search",
        items: [
          { id: "C1", text: "Run FAA Aircraft Registry search for S/N 5394 (N-reg or foreign)" },
          { id: "C2", text: "Obtain FAA Aircraft Registration Certificate (AC Form 8050-3)" },
          { id: "C3", text: "Order FAA Aircraft Title Search \u2014 verify registered owner, lienholders, encumbrances" },
          { id: "C4", text: "Order International Registry (Cape Town Convention) search", sub: ["Search airframe object: S/N 5394", "Search engines: GE CF34-3B \u2014 verify MSNs and Int\u2019l Registry status"] },
          { id: "C5", text: "Review all UCC filings and security interests on airframe and engines" },
          { id: "C6", text: "Obtain lien release letters or payoff letters from all lienholders" },
          { id: "C7", text: "Verify no FAA enforcement actions or outstanding airworthiness directives (ADs)" },
        ]
      },
      {
        id: "D",
        title: "Airworthiness & Certification Records",
        items: [
          { id: "D1", text: "Obtain FAA Standard Airworthiness Certificate (AC Form 8100-2)" },
          { id: "D2", text: "Verify aircraft type certificate data sheet (TCDS A-114) compliance" },
          { id: "D3", text: "Confirm aircraft is on FAA Part 91 or Part 135 program" },
          { id: "D4", text: "Review all Airworthiness Directives (ADs) \u2014 recurring and one-time", sub: ["Confirm compliance with ALL mandatory ADs for CL-604 / GE CF34-3B", "Verify AD compliance records signed by A&P/IA with FAA Form 337 where applicable"] },
          { id: "D5", text: "Obtain complete Service Bulletin (SB) compliance status from seller", sub: ["Confirm Bombardier mandatory SBs are incorporated", "Review recommended SBs status for risk assessment"] },
          { id: "D6", text: "Verify avionics compliance: RVSM, ADS-B Out (14 CFR 91.227), TCAS II v7.1" },
          { id: "D7", text: "Confirm FANS 1/A+ and CPDLC compliance if international ops intended" },
        ]
      },
      {
        id: "E",
        title: "Maintenance Records & History",
        items: [
          { id: "E1", text: "Request COMPLETE maintenance logbooks for airframe, engines, and APU", sub: ["Airframe logbooks (continuous from 1998)", "Engine 1 logbook (GE CF34-3B, confirm MSN)", "Engine 2 logbook (GE CF34-3B, confirm MSN)", "APU logbook (Allied Signal RE-100 or equivalent)"] },
          { id: "E2", text: "Review maintenance tracking software data (CAMP, Traxxall, or equivalent)" },
          { id: "E3", text: "Verify all scheduled maintenance intervals are current", sub: ["Phase/letter checks, calendar intervals", "Confirm next due dates for all scheduled items"] },
          { id: "E4", text: "Review all major repair and alteration records (FAA Form 337s)" },
          { id: "E5", text: "Obtain list of all Supplemental Type Certificates (STCs) installed" },
          { id: "E6", text: "Verify time-limited parts compliance (Life Limited Parts \u2014 LLPs)" },
          { id: "E7", text: "Review all landing gear overhaul and time-since-overhaul records" },
          { id: "E8", text: "Confirm engine hot section inspection (HSI) and shop visit history" },
          { id: "E9", text: "Obtain Engine Trend Monitoring data and review for anomalies" },
          { id: "E10", text: "Review all Aircraft on Ground (AOG) events and repairs in history" },
        ]
      },
      {
        id: "F",
        title: "Program & Contract Status",
        items: [
          { id: "F1", text: "Confirm enrollment status on GE OnPoint engine program (or equivalent)", sub: ["Verify program is transferable \u2014 get written confirmation", "Obtain current engine program hours/cost per hour billing rate"] },
          { id: "F2", text: "Confirm enrollment on Bombardier Smart Parts or equivalent airframe program" },
          { id: "F3", text: "Review APU maintenance program status and transferability" },
          { id: "F4", text: "Obtain all warranty documentation (if any remaining)" },
          { id: "F5", text: "Review avionics maintenance contracts and transferability" },
        ]
      }
    ]
  },
  {
    id: 3,
    label: "Phase 3",
    title: "Pre-Purchase Inspection (PPI)",
    timeline: "Days 7\u201314",
    color: "#6b3a1a",
    sections: [
      {
        id: "G",
        title: "Inspection Firm Selection & Coordination",
        items: [
          { id: "G1", text: "Select independent FAA Part 145 repair station for PPI", sub: ["Must be Challenger-rated, experienced with CL-604", "Confirm firm has NO conflict of interest with seller"] },
          { id: "G2", text: "Issue inspection work order scope in writing \u2014 buyer controls scope" },
          { id: "G3", text: "Coordinate ferry or delivery flight to inspection facility" },
          { id: "G4", text: "Confirm all logbooks, records, and SB/AD compliance lists available at inspection site" },
          { id: "G5", text: "Assign buyer representative to be present or on-call during inspection" },
        ]
      },
      {
        id: "H",
        title: "Inspection Scope \u2014 Airframe",
        items: [
          { id: "H1", text: "Full visual inspection of airframe exterior \u2014 corrosion, skin damage, repairs" },
          { id: "H2", text: "Interior inspection \u2014 seats, carpet, galley, lavatory, cabinetry" },
          { id: "H3", text: "Avionics bay inspection \u2014 connectors, wiring, moisture intrusion" },
          { id: "H4", text: "Fuel system inspection \u2014 tanks, fuel caps, sumps, quantity gauging calibration" },
          { id: "H5", text: "Flight control surfaces \u2014 damage, wear, play" },
          { id: "H6", text: "Landing gear \u2014 actuators, tires, brakes, wheel wells" },
          { id: "H7", text: "Pressure vessel / fuselage inspection for fatigue cracks or repairs" },
          { id: "H8", text: "Windows and windshields \u2014 condition, delamination, crazing" },
          { id: "H9", text: "Oxygen system serviceability check" },
          { id: "H10", text: "Emergency equipment \u2014 ELT, life vests, fire extinguishers" },
        ]
      },
      {
        id: "I",
        title: "Inspection Scope \u2014 Engines & APU",
        items: [
          { id: "I1", text: "Borescope inspection \u2014 Engine 1 & Engine 2 (HPT, LPT, HPC, combustor)", sub: ["Photograph and document all findings; obtain written report"] },
          { id: "I2", text: "Oil consumption review and oil sample analysis (SOAP)" },
          { id: "I3", text: "Engine run-up and performance checks on ground" },
          { id: "I4", text: "APU borescope and run inspection" },
          { id: "I5", text: "Engine mounts and nacelles inspection" },
          { id: "I6", text: "Thrust reverser inspection and operational check" },
          { id: "I7", text: "Engine fire detection system check" },
        ]
      },
      {
        id: "J",
        title: "Test Flight",
        items: [
          { id: "J1", text: "Conduct buyer\u2019s test flight with qualified CL-604 crew", sub: ["All systems ops checks: pressurization, HVAC, avionics", "TCAS, GPWS, weather radar functional checks in flight", "Autoland / autopilot system check if Cat II/III equipped"] },
          { id: "J2", text: "Review test flight squawk sheet and resolve all open items" },
        ]
      },
      {
        id: "K",
        title: "Inspection Findings & Negotiation",
        items: [
          { id: "K1", text: "Obtain written PPI report from inspection facility" },
          { id: "K2", text: "Categorize findings: airworthiness discrepancies vs. cosmetic items" },
          { id: "K3", text: "Prepare squawk list and submit to seller for rectification or price adjustment" },
          { id: "K4", text: "Negotiate correction of all airworthiness discrepancies pre-closing OR price reduction" },
          { id: "K5", text: "Obtain written seller acknowledgment of agreed correction items and timeline" },
          { id: "K6", text: "Verify all agreed corrections are completed before closing and sign-off obtained" },
          { id: "K7", text: "Confirm aircraft returned to airworthy condition by A&P/IA signoff" },
        ]
      }
    ]
  },
  {
    id: 4,
    label: "Phase 4",
    title: "Purchase Agreement & Escrow",
    timeline: "Days 10\u201318",
    color: "#5a1a6b",
    sections: [
      {
        id: "L",
        title: "Aircraft Purchase Agreement (APA)",
        items: [
          { id: "L1", text: "Draft or review Aircraft Purchase Agreement (APA)", sub: ["Aircraft ID: make, model, S/N 5394, year 1998", "Include all installed avionics, equipment, and engines by S/N", "Purchase price and payment terms", "Representations & warranties of seller (title, liens, airworthiness)", "Buyer\u2019s representations (authorization, funding)", "Conditions precedent to closing (clear title, PPI completion)", "Delivery conditions and location", "Risk of loss provisions (pre- and post-delivery)", "Indemnification clauses", "Governing law and dispute resolution (arbitration recommended)", "Default remedies for buyer and seller"] },
          { id: "L2", text: "Ensure APA includes full equipment list as Exhibit A" },
          { id: "L3", text: "Ensure APA includes disclosure schedule from seller as Exhibit B" },
          { id: "L4", text: "Buyer\u2019s attorney review and approval of APA" },
          { id: "L5", text: "Fully execute APA with wet signatures (and notarization where required)" },
        ]
      },
      {
        id: "M",
        title: "Escrow Instructions & Closing Coordination",
        items: [
          { id: "M1", text: "Select and engage FAA-approved escrow agent (AERO-SPACE Reports, First American, or Aviation Law Firm escrow)" },
          { id: "M2", text: "Draft and execute Escrow Instructions Agreement signed by all parties" },
          { id: "M3", text: "Deposit purchase funds into escrow (wire transfer)" },
          { id: "M4", text: "Confirm escrow receipt of all funds" },
          { id: "M5", text: "Prepare closing documents package for escrow agent", sub: ["FAA Bill of Sale (AC Form 8050-2) \u2014 seller executed", "FAA Aircraft Registration Application (AC Form 8050-1) \u2014 buyer executed", "APA executed copy", "Release of lien letters from all lienholders", "International Registry Discharge Certificates (all registered interests)", "Engine enrollment transfer letters (GE OnPoint, etc.)", "Corporate authorization documents (if buyer/seller is entity)"] },
          { id: "M6", text: "Obtain seller\u2019s authorization to release title upon fund disbursement" },
        ]
      }
    ]
  },
  {
    id: 5,
    label: "Phase 5",
    title: "Registration, Import/Export & Tax",
    timeline: "Days 14\u201325",
    color: "#6b1a1a",
    sections: [
      {
        id: "N",
        title: "FAA Registration (N-Registration)",
        items: [
          { id: "N1", text: "Confirm buyer meets FAA citizenship eligibility for N-registration (U.S. citizen, resident alien, U.S. corp, U.S. LLC with eligible members)" },
          { id: "N2", text: "Prepare and file FAA AC Form 8050-1 (Aircraft Registration Application)" },
          { id: "N3", text: "Prepare and file FAA AC Form 8050-2 (Aircraft Bill of Sale)" },
          { id: "N4", text: "Coordinate with escrow for same-day or next-business-day filing at FAA Registry (Oklahoma City)" },
          { id: "N5", text: "Obtain pink copy / digital confirmation of registration filing" },
          { id: "N6", text: "Await issuance of permanent Registration Certificate (allow 3\u20136 weeks; pink copy valid in interim)" },
          { id: "N7", text: "Register aircraft with International Registry under Cape Town Convention", sub: ["Register buyer\u2019s ownership interest as Registered Owner", "Register any lender\u2019s security interest if financed"] },
        ]
      },
      {
        id: "O",
        title: "Export Certificate of Airworthiness (if applicable)",
        items: [
          { id: "O1", text: "If aircraft currently on foreign registry or selling internationally, obtain FAA Export C of A" },
          { id: "O2", text: "Coordinate de-registration from foreign registry with prior state" },
          { id: "O3", text: "Obtain de-registration confirmation letter from prior registry authority" },
          { id: "O4", text: "File EASA/Transport Canada/other authority paperwork if re-registering outside U.S." },
        ]
      },
      {
        id: "P",
        title: "Tax & Import/Export Compliance",
        items: [
          { id: "P1", text: "Determine applicable state sales/use tax obligations at delivery location", sub: ["Identify if any exemptions apply (resale, interstate commerce, 1031 exchange)", "Engage state tax counsel for written opinion letter"] },
          { id: "P2", text: "Determine federal excise tax applicability for Part 135 operations" },
          { id: "P3", text: "If importing into U.S.: file CBP entry and pay import duties (if applicable)" },
          { id: "P4", text: "Obtain U.S. Customs Form 7501 or broker customs clearance confirmation" },
          { id: "P5", text: "Review VAT exposure for any EU operations" },
          { id: "P6", text: "Obtain property tax situs opinion for aircraft base location" },
          { id: "P7", text: "Confirm no export license required for technology on board (EAR / ITAR screening)" },
        ]
      }
    ]
  },
  {
    id: 6,
    label: "Phase 6",
    title: "Closing & Delivery",
    timeline: "Days 20\u201330",
    color: "#1a5a4a",
    sections: [
      {
        id: "Q",
        title: "Pre-Closing Confirmation",
        items: [
          { id: "Q1", text: "Confirm all escrow conditions have been satisfied" },
          { id: "Q2", text: "Confirm all PPI squawks resolved and signed off" },
          { id: "Q3", text: "Confirm clean title search (no open liens)" },
          { id: "Q4", text: "Confirm all International Registry discharges filed" },
          { id: "Q5", text: "Confirm buyer\u2019s insurance policy is bound and certificates issued", sub: ["Hull/all-risk coverage (agreed hull value \u2014 typically $6M\u2013$10M)", "Liability coverage minimums ($100M\u2013$200M combined single limit recommended)", "War risk and terrorism coverage if operating internationally"] },
          { id: "Q6", text: "Confirm registration filing prepared and ready to file" },
          { id: "Q7", text: "Confirm all closing documents executed and held by escrow" },
          { id: "Q8", text: "Confirm seller\u2019s wire instructions verified (call-back verification required \u2014 wire fraud risk)" },
        ]
      },
      {
        id: "R",
        title: "Closing Day Execution",
        items: [
          { id: "R1", text: "Release escrow funds per escrow instructions upon confirmation of all conditions met" },
          { id: "R2", text: "Escrow agent files FAA Bill of Sale and Registration Application simultaneously" },
          { id: "R3", text: "Obtain closing confirmation from escrow agent in writing" },
          { id: "R4", text: "Confirm seller receives net proceeds (after payoffs and commissions)" },
          { id: "R5", text: "Obtain and distribute all closing documents to buyer\u2019s files" },
          { id: "R6", text: "Confirm International Registry ownership interest registration effective" },
        ]
      },
      {
        id: "S",
        title: "Physical Delivery",
        items: [
          { id: "S1", text: "Conduct aircraft delivery inspection at delivery location", sub: ["Verify aircraft condition matches PPI findings (no additional damage)", "Confirm fuel on board matches agreed delivery fuel state"] },
          { id: "S2", text: "Transfer physical possession of all logbooks, manuals, and records", sub: ["Airframe, engine, APU, and component logbooks", "Aircraft Flight Manual (AFM) \u2014 Bombardier CL-604", "Maintenance Manual, Illustrated Parts Catalog (IPC)", "Weight and Balance Manual and current W&B data", "All AD compliance records and 337 forms", "All STC documentation packages", "Engine program enrollment documents"] },
          { id: "S3", text: "Execute Delivery Receipt / Acceptance Certificate" },
          { id: "S4", text: "Transfer aircraft keys, access codes, and all spare parts inventory" },
          { id: "S5", text: "Transfer hangar lease, FBO agreements, and based-at documents" },
        ]
      }
    ]
  },
  {
    id: 7,
    label: "Phase 7",
    title: "Post-Closing Actions",
    timeline: "Days 30\u201345",
    color: "#2a4a1a",
    sections: [
      {
        id: "T",
        title: "Operational Setup",
        items: [
          { id: "T1", text: "Enroll aircraft with chosen maintenance tracking service (CAMP Systems strongly recommended for CL-604)" },
          { id: "T2", text: "Update aircraft in CAMP or Traxxall under new owner" },
          { id: "T3", text: "Enroll with or confirm transfer to engine on-wing monitoring program" },
          { id: "T4", text: "Update FBO fuel cards, hangar contracts, and based-at documentation" },
          { id: "T5", text: "File Operations Specifications (Ops Specs) if operating under Part 135" },
          { id: "T6", text: "Obtain or update FAA Letter of Authorization (LOA) for RVSM operations" },
          { id: "T7", text: "Update insurance certificates with new lender (if financed)" },
        ]
      },
      {
        id: "U",
        title: "Document Filing & Compliance",
        items: [
          { id: "U1", text: "Receive and file permanent FAA Aircraft Registration Certificate when issued" },
          { id: "U2", text: "Confirm International Registry ownership registration certificate received" },
          { id: "U3", text: "File copies of all closing documents in permanent aircraft records binder", sub: ["APA, Bill of Sale, Escrow Closing Statement", "Title search results and lien releases", "Insurance certificates", "Registration documents"] },
          { id: "U4", text: "Update lender\u2019s security interest on International Registry if financed" },
          { id: "U5", text: "Notify state tax authority of aircraft acquisition if required" },
          { id: "U6", text: "File any required state property tax forms" },
        ]
      },
      {
        id: "V",
        title: "Crew & Training",
        items: [
          { id: "V1", text: "Confirm pilot holds valid CL-600-2B16 type rating (CL-604 ops require this)" },
          { id: "V2", text: "Schedule or confirm initial or recurrent training at FlightSafety or CAE" },
          { id: "V3", text: "Confirm co-pilot CL-604 qualification or schedule" },
          { id: "V4", text: "Obtain copies of all crew certificates, medicals, and training records" },
          { id: "V5", text: "Verify crew duty time and rest compliance plan for intended operations" },
        ]
      },
      {
        id: "W",
        title: "Broker Closeout & Commission",
        items: [
          { id: "W1", text: "Confirm broker commission calculation per representation agreement" },
          { id: "W2", text: "Issue broker commission invoice to appropriate party" },
          { id: "W3", text: "Confirm commission disbursement from escrow or directly from closing proceeds" },
          { id: "W4", text: "Obtain closing settlement statement showing all disbursements" },
          { id: "W5", text: "Provide buyer with complete closing binder (physical and digital)" },
          { id: "W6", text: "Deliver thank-you letter and transaction summary to client" },
          { id: "W7", text: "Store all transaction files per firm document retention policy \u2014 minimum 7 years" },
        ]
      }
    ]
  }
];

function getAllItemIds() {
  const ids = [];
  PHASES.forEach(p => p.sections.forEach(s => s.items.forEach(i => ids.push(i.id))));
  return ids;
}

function countItems(phase) {
  return phase.sections.reduce((acc, s) => acc + s.items.length, 0);
}

function countChecked(phase, checked) {
  return phase.sections.reduce((acc, s) => acc + s.items.filter(i => checked[i.id]).length, 0);
}

export default function App() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("cl604_checked");
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [activePhase, setActivePhase] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedSubs, setExpandedSubs] = useState({});
  const [saveFlash, setSaveFlash] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("cl604_checked", JSON.stringify(checked));
      setSaveFlash(true);
      const t = setTimeout(() => setSaveFlash(false), 1200);
      return () => clearTimeout(t);
    } catch {}
  }, [checked]);

  const toggle = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSection = (id) => setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSub = (id) => setExpandedSubs(prev => ({ ...prev, [id]: !prev[id] }));

  const totalItems = getAllItemIds().length;
  const totalChecked = Object.values(checked).filter(Boolean).length;
  const globalPct = Math.round((totalChecked / totalItems) * 100);

  const phase = activePhase !== null ? PHASES.find(p => p.id === activePhase) : null;

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#0d0d0f",
      minHeight: "100vh",
      color: "#e8e4dc",
      maxWidth: 480,
      margin: "0 auto",
      position: "relative"
    }}>
      <div style={{
        background: "linear-gradient(135deg, #0d1f17 0%, #0a1520 100%)",
        padding: "20px 20px 16px",
        borderBottom: "1px solid #1e2e28",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        {phase && (
          <button onClick={() => setActivePhase(null)} style={{
            background: "none", border: "none", color: "#6eb88a", fontSize: 13,
            fontWeight: 600, letterSpacing: "0.05em", cursor: "pointer",
            padding: "0 0 10px", display: "flex", alignItems: "center", gap: 6
          }}>
            \u2190 ALL PHASES
          </button>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.12em", color: "#6eb88a", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>
              \u2708 Challenger 604 \u00b7 S/N 5394
            </div>
            <div style={{ fontSize: phase ? 17 : 20, fontWeight: 700, lineHeight: 1.2, color: "#f0ebe0" }}>
              {phase ? phase.title : "Acquisition Checklist"}
            </div>
            {phase && <div style={{ fontSize: 12, color: "#7a8f85", marginTop: 3 }}>{phase.timeline}</div>}
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: globalPct === 100 ? "#6eb88a" : "#f0ebe0", lineHeight: 1 }}>
              {globalPct}%
            </div>
            <div style={{ fontSize: 11, color: "#7a8f85", marginTop: 2 }}>{totalChecked}/{totalItems}</div>
            <div style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", marginTop: 4,
              color: saveFlash ? "#6eb88a" : "transparent",
              transition: "color 0.3s"
            }}>\u2713 SAVED</div>
          </div>
        </div>
        <div style={{ marginTop: 14, height: 4, background: "#1a2520", borderRadius: 2, overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${globalPct}%`,
            background: "linear-gradient(90deg, #2d7a52, #6eb88a)",
            borderRadius: 2,
            transition: "width 0.4s ease"
          }} />
        </div>
      </div>

      {!phase && (
        <div style={{ padding: "16px 16px 80px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.1em", color: "#7a8f85", fontWeight: 600, marginBottom: 12, textTransform: "uppercase", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>Transaction Phases</span>
            {totalChecked > 0 && (
              <button onClick={() => { if (window.confirm("Reset all checkboxes?")) { setChecked({}); } }} style={{
                background: "none", border: "1px solid #2a3a30", borderRadius: 8,
                color: "#6a7a72", fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
                padding: "4px 10px", cursor: "pointer", textTransform: "uppercase"
              }}>Reset All</button>
            )}
          </div>
          {PHASES.map(p => {
            const total = countItems(p);
            const done = countChecked(p, checked);
            const pct = Math.round((done / total) * 100);
            const allDone = done === total;
            return (
              <button key={p.id} onClick={() => {
                setActivePhase(p.id);
                if (p.sections.length > 0) {
                  setExpandedSections(prev => ({ ...prev, [p.sections[0].id]: true }));
                }
              }} style={{
                display: "block", width: "100%", textAlign: "left",
                background: allDone ? "rgba(46,122,82,0.12)" : "#13181a",
                border: allDone ? "1px solid #2d7a5240" : "1px solid #1e2a26",
                borderRadius: 14, marginBottom: 10, padding: "14px 16px",
                cursor: "pointer", transition: "all 0.2s"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: allDone ? "#6eb88a" : "#7a9a88", textTransform: "uppercase" }}>
                      {p.label} \u00b7 {p.timeline}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#e8e4dc", marginTop: 3, lineHeight: 1.3 }}>
                      {p.title}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginLeft: 12 }}>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 17, fontWeight: 700, color: allDone ? "#6eb88a" : "#c0bfba" }}>{pct}%</div>
                      <div style={{ fontSize: 10, color: "#7a8f85" }}>{done}/{total}</div>
                    </div>
                    <div style={{ color: "#4a6a5a", fontSize: 16 }}>\u203a</div>
                  </div>
                </div>
                <div style={{ marginTop: 10, height: 3, background: "#1a2520", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${pct}%`,
                    background: allDone ? "#6eb88a" : "linear-gradient(90deg, #2d5a42, #4a9a6a)",
                    borderRadius: 2, transition: "width 0.4s ease"
                  }} />
                </div>
              </button>
            );
          })}

          <div style={{
            marginTop: 20, background: "#0f1a15", border: "1px solid #1e2e26",
            borderRadius: 14, padding: "16px"
          }}>
            <div style={{ fontSize: 11, letterSpacing: "0.1em", color: "#6eb88a", fontWeight: 700, marginBottom: 12, textTransform: "uppercase" }}>
              \ud83d\udccb Aircraft Quick Reference
            </div>
            {[
              ["Type", "Bombardier Challenger 604 (CL-600-2B16)"],
              ["S/N", "5394 \u00b7 MFR 1998"],
              ["Engines", "2\u00d7 GE CF34-3B turbofan"],
              ["APU", "Allied Signal RE100 / APS 1000"],
              ["MTOW", "47,600 lbs"],
              ["Range", "~4,000 nm (NBAA IFR)"],
              ["Avionics", "Collins ProLine 4"],
              ["Est. FMV", "~$5M\u2013$9M (2025)"],
              ["Phase Check", "Every 400 flight hours (CAMP)"],
              ["Engine HSI", "~4,000 hrs on condition (GE OnPoint)"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #1a2520", gap: 12 }}>
                <span style={{ fontSize: 12, color: "#7a9a88", fontWeight: 600, flexShrink: 0 }}>{k}</span>
                <span style={{ fontSize: 12, color: "#c8c2b8", textAlign: "right" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {phase && (
        <div style={{ padding: "12px 12px 100px" }}>
          {phase.sections.map(section => {
            const isOpen = expandedSections[section.id];
            const sectionDone = section.items.filter(i => checked[i.id]).length;
            const sectionTotal = section.items.length;
            const sectionComplete = sectionDone === sectionTotal;

            return (
              <div key={section.id} style={{
                marginBottom: 10,
                background: "#13181a",
                border: sectionComplete ? "1px solid #2d7a5240" : "1px solid #1e2a26",
                borderRadius: 14, overflow: "hidden"
              }}>
                <button onClick={() => toggleSection(section.id)} style={{
                  width: "100%", background: "none", border: "none", cursor: "pointer",
                  padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center"
                }}>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 11, color: sectionComplete ? "#6eb88a" : "#6a8a7a", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      Section {section.id}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#e8e4dc", marginTop: 2 }}>
                      {section.title}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0, marginLeft: 8 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 700,
                      color: sectionComplete ? "#6eb88a" : "#8a9a8e",
                      background: sectionComplete ? "rgba(110,184,138,0.12)" : "#1a2520",
                      padding: "3px 8px", borderRadius: 20
                    }}>
                      {sectionDone}/{sectionTotal}
                    </span>
                    <span style={{ color: "#4a6a5a", fontSize: 16, transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>\u203a</span>
                  </div>
                </button>

                {isOpen && (
                  <div style={{ borderTop: "1px solid #1a2520" }}>
                    {section.items.map((item, idx) => {
                      const isChecked = !!checked[item.id];
                      const hasSubItems = item.sub && item.sub.length > 0;
                      const subOpen = expandedSubs[item.id];

                      return (
                        <div key={item.id}>
                          <div style={{
                            display: "flex", alignItems: "flex-start", gap: 12,
                            padding: "13px 16px",
                            borderBottom: idx < section.items.length - 1 ? "1px solid #141e1a" : "none",
                            background: isChecked ? "rgba(46,122,82,0.07)" : "transparent",
                            transition: "background 0.2s"
                          }}>
                            <button onClick={() => toggle(item.id)} style={{
                              flexShrink: 0, width: 24, height: 24, borderRadius: 7,
                              border: isChecked ? "none" : "2px solid #2d4a38",
                              background: isChecked ? "#2d7a52" : "transparent",
                              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                              transition: "all 0.2s", marginTop: 1
                            }}>
                              {isChecked && <span style={{ color: "white", fontSize: 13, fontWeight: 700 }}>\u2713</span>}
                            </button>

                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{
                                fontSize: 13.5, lineHeight: 1.45, fontWeight: 500,
                                color: isChecked ? "#7a9a8a" : "#d8d4cc",
                                textDecoration: isChecked ? "line-through" : "none",
                                transition: "color 0.2s"
                              }}>
                                {item.text}
                              </div>

                              {hasSubItems && (
                                <button onClick={() => toggleSub(item.id)} style={{
                                  background: "none", border: "none", cursor: "pointer",
                                  color: subOpen ? "#6eb88a" : "#4a7a5a",
                                  fontSize: 11, fontWeight: 700, letterSpacing: "0.06em",
                                  padding: "5px 0 0", textTransform: "uppercase",
                                  display: "flex", alignItems: "center", gap: 4
                                }}>
                                  <span style={{ transform: subOpen ? "rotate(90deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>\u203a</span>
                                  {subOpen ? "Hide" : `${item.sub.length} details`}
                                </button>
                              )}

                              {hasSubItems && subOpen && (
                                <div style={{ marginTop: 8, paddingLeft: 12, borderLeft: "2px solid #1e3a2a" }}>
                                  {item.sub.map((s, si) => (
                                    <div key={si} style={{
                                      fontSize: 12, color: "#7a9a86", lineHeight: 1.5,
                                      padding: "3px 0",
                                      borderBottom: si < item.sub.length - 1 ? "1px solid #141e18" : "none"
                                    }}>
                                      \u25e6 {s}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {phase && (
        <div style={{
          position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
          width: "100%", maxWidth: 480,
          background: "linear-gradient(180deg, transparent, #0d0d0f 40%)",
          padding: "20px 20px 24px",
          pointerEvents: "none"
        }}>
          <div style={{
            background: "#13181a", border: "1px solid #1e2e26",
            borderRadius: 14, padding: "12px 16px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            pointerEvents: "all"
          }}>
            <div>
              <div style={{ fontSize: 11, color: "#6a8a7a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {phase.label} Progress
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#e8e4dc", marginTop: 2 }}>
                {countChecked(phase, checked)}/{countItems(phase)} items complete
              </div>
            </div>
            <div style={{
              width: 48, height: 48, borderRadius: "50%",
              background: countChecked(phase, checked) === countItems(phase) ? "#2d7a52" : "#1a2a24",
              border: "2px solid #2d4a38",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15, fontWeight: 800,
              color: countChecked(phase, checked) === countItems(phase) ? "white" : "#6a9a7a"
            }}>
              {Math.round((countChecked(phase, checked) / countItems(phase)) * 100)}%
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
