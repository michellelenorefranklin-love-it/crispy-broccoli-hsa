// Builds Architecture_Firm_Leadership_Development.pptx
// Usage (from this directory): node build_deck.js
// Requires: pptxgenjs, sharp, react, react-dom, react-icons (see package.json)

const path = require("path");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const Fi = require("react-icons/fi");
const { applyTheme } = require("./apply_theme.js");

const OUT_DIR = path.resolve(__dirname, "..");
const ASSETS = path.join(OUT_DIR, "assets");
const OUT_FILE = path.join(OUT_DIR, "Architecture_Firm_Leadership_Development.pptx");

// ---------------------------------------------------------------- theme
const HEX = {
  charcoal: "24282C",
  white: "FFFFFF",
  slate: "5A6570",
  warm: "F6F4EF",
  terracotta: "A9573A",
  blue: "4D6A7C",
  stone: "DDD7CC",
  sand: "ECE8E0",
  graphite: "3A434C",
  mist: "9AA3AB",
};
const THEME = {
  name: "Atelier Leadership",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: HEX.charcoal, lt1: HEX.white, dk2: HEX.slate, lt2: HEX.warm,
    accent1: HEX.terracotta, accent2: HEX.blue, accent3: HEX.stone,
    accent4: HEX.sand, accent5: HEX.graphite, accent6: HEX.mist,
    hlink: HEX.blue, folHlink: HEX.slate,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Building the Next Generation of Leaders";
pres.subject = "Executive Leadership Development Program — proposal for discussion";
pres.author = "Leadership Development Proposal";

const C = pres.SchemeColor;
const COL = {
  ink: C.text1, white: C.background1, slate: C.text2, warm: C.background2,
  accent: C.accent1, blue: C.accent2, stone: C.accent3, sand: C.accent4,
  graphite: C.accent5, mist: C.accent6,
};

const W = 13.333, H = 7.5, MX = 0.6, CW = W - 2 * MX; // content width 12.133

// ---------------------------------------------------------------- layouts
pres.defineSlideMaster({
  title: "Dark Title",
  background: { color: COL.ink },
  objects: [],
});

pres.defineSlideMaster({
  title: "Content",
  background: { color: COL.warm },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: MX, y: 0.42, w: 10.6, h: 0.3, fontSize: 10, bold: true, color: COL.accent, charSpacing: 2, margin: 0, valign: "top" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.74, w: 11.0, h: 0.95, fontSize: 25, color: COL.ink, align: "left", margin: 0, valign: "top", lineSpacingMultiple: 0.95 }, text: "" } },
    { text: { text: "Executive Leadership Development Program  ·  Proposal for discussion  ·  Program elements shown are proposed, not established", options: { x: MX, y: 7.02, w: 10.5, h: 0.25, fontSize: 9, color: COL.slate, margin: 0 } } },
  ],
  slideNumber: { x: 12.23, y: 7.02, w: 0.5, h: 0.25, fontSize: 9, color: COL.slate, align: "right", margin: 0 },
});

pres.defineSlideMaster({
  title: "Dark Closing",
  background: { color: COL.ink },
  objects: [],
  slideNumber: { x: 12.23, y: 7.02, w: 0.5, h: 0.25, fontSize: 9, color: COL.mist, align: "right", margin: 0 },
});

// ---------------------------------------------------------------- helpers
async function icon(Comp, hex, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + hex, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

function text(slide, t, o) {
  slide.addText(t, Object.assign({ isTextBox: true, margin: 0, valign: "top", fontSize: 12, color: COL.ink }, o));
}

function rect(slide, o) {
  slide.addShape(pres.shapes.RECTANGLE, Object.assign({ line: { type: "none" } }, o));
}

// The deck's motif: a three-step "section" glyph, read as the three tiers.
// Each step is a floor plate; the active tier is drawn in the accent color.
function tierGlyph(slide, active) {
  const x = 12.0, y = 0.44, h = 0.1, gap = 0.06;
  const widths = [0.36, 0.54, 0.73];
  widths.forEach((w, i) => {
    const on = active === "all" || active === i + 1;
    rect(slide, { x, y: y + i * (h + gap), w, h, fill: { color: on ? COL.accent : COL.stone }, objectName: `Tier glyph ${i + 1}` });
  });
}

function addContent(eyebrow, title, opts = {}) {
  const s = pres.addSlide({ masterName: "Content", sectionTitle: opts.section });
  s.addText(eyebrow, { placeholder: "eyebrow" });
  s.addText(title, { placeholder: "title" });
  if (opts.tier) tierGlyph(s, opts.tier);
  return s;
}

// ================================================================ build
(async () => {
  const ICON = {
    users: await icon(Fi.FiUsers, HEX.terracotta),
    user: await icon(Fi.FiUser, HEX.terracotta),
    map: await icon(Fi.FiCompass, HEX.terracotta),
    cycle: await icon(Fi.FiRefreshCw, HEX.terracotta),
    target: await icon(Fi.FiTarget, HEX.blue),
    heart: await icon(Fi.FiHeart, HEX.blue),
    trend: await icon(Fi.FiTrendingUp, HEX.blue),
    star: await icon(Fi.FiStar, HEX.blue),
    award: await icon(Fi.FiAward, HEX.blue),
    check: await icon(Fi.FiCheckSquare, HEX.blue),
    arrowR: await icon(Fi.FiArrowRight, HEX.terracotta),
    arrowRMist: await icon(Fi.FiArrowRight, HEX.mist),
  };

  // ============================================================ 1. Title
  pres.addSection({ title: "Proposition" });
  {
    const s = pres.addSlide({ masterName: "Dark Title", sectionTitle: "Proposition" });
    s.addImage({ path: path.join(ASSETS, "photo-tower.jpg"), x: 8.1, y: 0, w: 5.233, h: 7.5, sizing: { type: "cover", w: 5.233, h: 7.5 }, altText: "Architectural study: a tower of stacked, offset floor plates with vertical fins, seen from below", objectName: "Cover image" });
    text(s, "EXECUTIVE LEADERSHIP DEVELOPMENT PROGRAM", { x: 0.7, y: 0.7, w: 7, h: 0.3, fontSize: 10, bold: true, charSpacing: 2, color: COL.stone });
    text(s, "Building the Next Generation of Leaders", { x: 0.7, y: 1.55, w: 6.9, h: 1.7, fontSize: 40, color: COL.white, lineSpacingMultiple: 0.95, valign: "bottom" });
    text(s, "A Comprehensive Executive Coaching and Leadership Development Program for a 200-Person Architecture Firm", { x: 0.7, y: 3.45, w: 6.6, h: 0.8, fontSize: 16, color: COL.stone });
    text(s, "The firm’s next chapter will be led by people who hold four things in balance — while staying hungry, humble and smart. That capability can be deliberately built.", { x: 0.7, y: 4.4, w: 6.6, h: 0.9, fontSize: 14, italic: true, color: COL.white });
    const four = ["Design excellence", "Business performance", "Client relationships", "People leadership"];
    four.forEach((t, i) => {
      const x = 0.7 + i * 1.68;
      rect(s, { x, y: 5.5, w: 1.52, h: 0.05, fill: { color: i === 1 ? COL.accent : COL.mist }, objectName: `Balance mark ${i + 1}` });
      text(s, t, { x, y: 5.65, w: 1.52, h: 0.5, fontSize: 12, bold: true, color: COL.white });
    });
    text(s, "Prepared for the CEO, Managing Principals and Executive Leadership Team  ·  Discussion document  ·  December 2026", { x: 0.7, y: 6.8, w: 7.2, h: 0.3, fontSize: 9, color: COL.mist });
    s.addNotes(
`PURPOSE (about 2 minutes)

Open with the proposition, not the program. This is a proposal to build an organizational capability, not to buy a training course.

Talking points:
• Every leader in this room got here because they were exceptional at something — design, delivery, client work. The next generation will need all of that, plus the ability to run a business and lead people.
• The four words on the slide are the balance we are asking leaders to hold: design excellence, business performance, client relationships and people leadership. Most firms develop the first one deliberately and leave the other three to chance.
• What follows is a proposal for a 12-month, three-tier program that develops that balance at every level of the firm — with particular emphasis on the people who will become our next principals.

How to frame the discussion: "I'd like us to leave today with a decision on sponsorship and a mandate to prepare the launch. Everything in this deck is a proposal for us to shape together; the figures are planning estimates, not quotes."

Note on imagery: the architectural images in this deck are abstract studies created for this presentation. Consider replacing them with photography of the firm's own projects before presenting.`);
  }

  // ============================================================ 2. Why
  pres.addSection({ title: "The case for action" });
  {
    const s = addContent("01  ·  THE CASE FOR ACTION", "As the firm grows, leadership capacity — not design talent — becomes the constraint on performance", { section: "The case for action" });
    const items = [
      ["Practice maturity", "From founder-led instinct to shared systems — without diluting a hungry, humble, smart culture"],
      ["Principal succession", "Preparing the next generation to lead, own and govern the firm"],
      ["Technical to business leadership", "Equipping strong architects to lead clients, finances and teams"],
      ["Profitability and accountability", "Turning delivery discipline into predictable project margins"],
      ["Talent retention", "Giving high-potential professionals a visible path to grow here"],
      ["Firm-wide alignment", "Connecting studios and disciplines to one firm strategy"],
    ];
    text(s, "SIX PRESSURES FACING A GROWING PRACTICE", { x: MX, y: 2.0, w: 6, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    items.forEach(([h, d], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = MX + col * 3.1, y = 2.45 + row * 1.45;
      text(s, String(i + 1).padStart(2, "0"), { x, y, w: 0.5, h: 0.35, fontSize: 18, color: COL.accent });
      text(s, h, { x: x + 0.55, y: y + 0.02, w: 2.35, h: 0.6, fontSize: 13, bold: true });
      text(s, d, { x: x + 0.55, y: y + 0.66, w: 2.35, h: 0.7, fontSize: 11, color: COL.slate });
    });

    // Right: the leadership transition as three rising steps
    rect(s, { x: 7.0, y: 1.95, w: 5.73, h: 4.85, fill: { color: COL.white }, objectName: "Transition panel" });
    text(s, "THE LEADERSHIP TRANSITION", { x: 7.3, y: 2.15, w: 5, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const steps = [
      { t: "Project leadership", f: "Scope: one project and its team", m: "Success: on time, on budget, design quality", hgt: 1.75, fill: COL.stone, fc: COL.ink },
      { t: "Studio leadership", f: "Scope: a portfolio, a studio, its people", m: "Success: studio growth, margin, talent", hgt: 2.75, fill: COL.blue, fc: COL.white },
      { t: "Enterprise leadership", f: "Scope: the whole firm", m: "Success: firm performance, culture, continuity", hgt: 3.75, fill: COL.ink, fc: COL.white },
    ];
    const baseY = 6.55, sw = 1.67, sg = 0.08;
    steps.forEach((st, i) => {
      const x = 7.3 + i * (sw + sg), y = baseY - st.hgt;
      rect(s, { x, y, w: sw, h: st.hgt, fill: { color: st.fill }, objectName: `Step ${i + 1}` });
      text(s, st.t, { x: x + 0.12, y: y + 0.12, w: sw - 0.24, h: 0.5, fontSize: 12, bold: true, color: st.fc });
      text(s, st.f, { x: x + 0.12, y: y + 0.65, w: sw - 0.24, h: 0.5, fontSize: 10, color: st.fc });
      text(s, st.m, { x: x + 0.12, y: y + 1.12, w: sw - 0.24, h: 0.55, fontSize: 10, color: st.fc });
    });
    s.addShape(pres.shapes.LINE, { x: 7.3, y: 2.62, w: 1.95, h: 0, line: { color: HEX.terracotta, width: 1.25, endArrowType: "triangle" }, objectName: "Scope arrow" });
    text(s, "Scope of accountability widens; the skills that earned promotion are no longer enough", { x: 7.3, y: 2.72, w: 3.35, h: 0.55, fontSize: 10, italic: true, color: COL.accent });
    s.addNotes(
`WHY THIS MATTERS (about 3 minutes)

Headline message: as a firm grows, the constraint shifts. Design talent is necessary but no longer sufficient; the limit on performance becomes how many people can lead projects, studios and the enterprise well.

Walk the six pressures briefly — invite leaders to say which they feel most:
1. Practice maturity — moving from decisions made by a few founders or senior principals to shared systems, roles and accountability.
2. Principal succession — who will lead, own and govern the firm in ten years?
3. Technical to business leadership — our best architects are promoted for technical excellence, then asked to manage clients, money and people.
4. Profitability and accountability — consistent project leadership is how delivery discipline turns into predictable margins.
5. Talent retention — high-potential people stay where they can see a path.
6. Firm-wide alignment — studios and disciplines pulling in one direction.

The visual on the right: each step up widens the scope of accountability and changes what success means. The point is that each transition requires new skills — and today most people make those transitions without structured support.

Important: these are common pressures in growing A/E practices, offered as a framework for discussion. Ask the room to validate which apply most strongly here; the needs assessment in Q1 will confirm them with the firm's own data.`);
  }

  // ============================================================ 3. Three-tier model
  pres.addSection({ title: "The framework" });
  {
    const s = addContent("02  ·  THE PROPOSED FRAMEWORK", "One integrated leadership pipeline in three tiers — not three separate training programs", { section: "The framework", tier: "all" });
    const tiers = [
      { n: "TIER 1", name: "Senior Executive Leadership", p: "6–8 participants", roles: "CEO, COO, managing principals, senior principals", focus: "Lead the enterprise", w: 4.3, fill: COL.ink, fc: COL.white },
      { n: "TIER 2", name: "Emerging Principals and Business Leaders", p: "12–15 participants", roles: "Associates, senior associates, studio directors, future principals", focus: "Build the future principal group", w: 5.9, fill: COL.accent, fc: COL.white },
      { n: "TIER 3", name: "Project and People Leaders", p: "20–30 participants", roles: "Project managers, project architects, team leaders, emerging managers", focus: "Lead projects and people", w: 7.5, fill: COL.stone, fc: COL.ink },
    ];
    const x0 = 1.25, y0 = 1.95, bh = 0.98, gap = 0.1;
    tiers.forEach((t, i) => {
      const y = y0 + i * (bh + gap);
      rect(s, { x: x0, y, w: t.w, h: bh, fill: { color: t.fill }, objectName: `${t.n} band` });
      text(s, t.n, { x: x0 + 0.22, y: y + 0.12, w: 1.2, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: t.fc });
      text(s, t.name, { x: x0 + 0.22, y: y + 0.36, w: t.w - 2.2, h: 0.58, fontSize: 15, bold: true, color: t.fc });
      text(s, t.p, { x: x0 + t.w - 1.95, y: y + 0.12, w: 1.75, h: 0.3, fontSize: 12, bold: true, color: t.fc, align: "right" });
      text(s, t.focus, { x: x0 + t.w - 1.95, y: y + 0.42, w: 1.75, h: 0.55, fontSize: 10, color: t.fc, align: "right" });
      // leader line from band to the roles column
      if (x0 + t.w < 9.05) s.addShape(pres.shapes.LINE, { x: x0 + t.w + 0.12, y: y + bh / 2, w: 9.0 - (x0 + t.w + 0.12), h: 0, line: { color: HEX.mist, width: 0.75, dashType: "sysDot" }, objectName: `${t.n} leader` });
      text(s, t.roles, { x: 9.2, y: y + 0.07, w: 3.5, h: 0.84, fontSize: 12, color: COL.slate, valign: "middle" });
    });
    // progression arrow on the left
    s.addShape(pres.shapes.LINE, { x: 0.8, y: y0, w: 0, h: 3 * bh + 2 * gap, line: { color: HEX.terracotta, width: 1.5, beginArrowType: "triangle" }, objectName: "Progression arrow" });
    text(s, "Progression", { x: 0.18, y: y0, w: 0.4, h: 3 * bh + 2 * gap, fontSize: 9, bold: true, color: COL.accent, vert: "vert270", align: "center", valign: "middle" });

    // Foundation slab: the firm's culture, on which every tier is built
    const fy = y0 + 3 * bh + 3 * gap + 0.02, fh = 1.3, fx = x0, fw = W - MX - x0;
    rect(s, { x: fx, y: fy, w: fw, h: fh, fill: { color: COL.graphite }, objectName: "Culture foundation" });
    text(s, "FOUNDATION", { x: fx + 0.22, y: fy + 0.13, w: 2.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    text(s, "Our culture: hungry, humble, smart", { x: fx + 0.22, y: fy + 0.38, w: 2.5, h: 0.5, fontSize: 13, bold: true, color: COL.white });
    text(s, "After Patrick Lencioni, The Ideal Team Player (2016)", { x: fx + 0.22, y: fy + 0.88, w: 2.6, h: 0.36, fontSize: 10, italic: true, color: COL.mist });
    const virtues = [
      ["Humble", "Shares credit; puts the team’s success ahead of personal status"],
      ["Hungry", "Self-motivated; takes initiative, keeps learning, goes beyond the minimum"],
      ["Smart", "People smart; reads the room and knows how words and actions land"],
    ];
    const vx = fx + 3.0, vw = (fx + fw - 0.2 - vx - 2 * 0.25) / 3;
    virtues.forEach(([v, d], i) => {
      const x = vx + i * (vw + 0.25);
      rect(s, { x, y: fy + 0.16, w: 0.05, h: fh - 0.32, fill: { color: COL.accent }, objectName: `${v} marker` });
      text(s, v, { x: x + 0.18, y: fy + 0.13, w: vw - 0.2, h: 0.3, fontSize: 13, bold: true, color: COL.white });
      text(s, d, { x: x + 0.18, y: fy + 0.46, w: vw - 0.2, h: 0.7, fontSize: 11, color: COL.stone });
    });
    text(s, [
      { text: "38–53 participants in total", options: { bold: true, color: COL.ink } },
      { text: " — roughly one in five to one in four of a 200-person firm. Each tier prepares participants for the next; each tier’s leaders mentor the tier below.", options: { color: COL.slate } },
    ], { x: MX, y: 6.58, w: CW, h: 0.3, fontSize: 11, valign: "middle" });
    s.addNotes(
`THE THREE-TIER MODEL (about 2.5 minutes)

Headline: this is one pipeline, not three courses.

Walk the tiers top to bottom:
• Tier 1 — Senior Executive Leadership, 6–8 people: CEO, COO, managing principals, senior principals. Their job in the program is to lead the enterprise — and to model what they ask of others.
• Tier 2 — Emerging Principals and Business Leaders, 12–15 people: associates, senior associates, studio directors, future principals. This is the centerpiece (highlighted in terracotta) because it is where the firm's future ownership and leadership come from.
• Tier 3 — Project and People Leaders, 20–30 people: project managers, project architects, team leaders, emerging managers. This is where most clients and most employees experience leadership day to day.

The foundation — hungry, humble, smart: the three virtues of Patrick Lencioni's "ideal team player" (The Ideal Team Player, 2016), and already how this firm describes its culture. Lencioni's argument is that great teamwork needs all three together:
• Humble — lacks excessive ego, shares credit, puts team success ahead of personal status.
• Hungry — strong work ethic, self-motivated, takes initiative, keeps learning, goes beyond the bare minimum.
• Smart — "people smart": emotional intelligence, reads group dynamics, understands how words and actions affect others.
Why it is drawn as the foundation: the program develops capability (finance, clients, strategy) on top of a culture we already value. It should never produce leaders who are skilled but not humble, driven but not people smart. The virtues give every tier a shared language for selection, feedback and coaching. (Be careful to present them as Lencioni's model that the firm has adopted, not as research findings.)

Why "pipeline": the stepped shape is deliberate. Each tier prepares people for the next, and leaders in each tier mentor the tier below. Participants should be able to see where they could go next.

Scale check: 38–53 participants is roughly 19–27% of a 200-person firm (simple arithmetic from the proposed cohort sizes). Cohort sizes are proposals and can be adjusted once participants are identified.`);
  }

  // ============================================================ 4. Tier 1
  {
    const s = addContent("03  ·  TIER 1 — SENIOR EXECUTIVE LEADERSHIP", "Tier 1 moves senior leaders from managing studios and projects to leading the enterprise", { section: "The framework", tier: 1 });
    // Left: audience and shifts
    rect(s, { x: MX, y: 1.95, w: 3.7, h: 4.85, fill: { color: COL.ink }, objectName: "Tier 1 audience panel" });
    text(s, "6–8", { x: MX + 0.3, y: 2.15, w: 3.1, h: 0.75, fontSize: 40, color: COL.white });
    text(s, "CEO, COO, managing principals and senior principals", { x: MX + 0.3, y: 2.95, w: 3.1, h: 0.55, fontSize: 12, color: COL.stone });
    text(s, "THE SHIFT", { x: MX + 0.3, y: 3.75, w: 3.1, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    const shifts = [["Studio performance", "Firm performance"], ["Project decisions", "Portfolio and investment decisions"], ["Leading my team", "Building the leadership team"]];
    shifts.forEach(([a, b], i) => {
      const y = 4.1 + i * 0.85;
      text(s, a, { x: MX + 0.3, y, w: 3.1, h: 0.3, fontSize: 11, color: COL.mist });
      s.addImage({ data: ICON.arrowR, x: MX + 0.3, y: y + 0.33, w: 0.2, h: 0.2, altText: "becomes" });
      text(s, b, { x: MX + 0.6, y: y + 0.3, w: 2.8, h: 0.3, fontSize: 12, bold: true, color: COL.white });
    });

    // Right: 8 curriculum tiles (4 x 2)
    const cur = [
      ["Enterprise leadership and strategic vision", "Set direction beyond any one studio"],
      ["Financial and business performance", "Read and steer the firm’s economics"],
      ["Executive team effectiveness", "Operate as one team, not a federation"],
      ["Organizational design and accountability", "Clarify roles and decision rights"],
      ["Talent, culture and retention", "Model hungry, humble, smart from the top"],
      ["Client and market strategy", "Choose markets and key clients deliberately"],
      ["Change leadership", "Lead the firm through its own transition"],
      ["Governance and succession planning", "Secure continuity of leadership and ownership"],
    ];
    const gx = 4.65, gw = W - MX - gx, tw = (gw - 3 * 0.15) / 4, th = 1.62;
    text(s, "CURRICULUM", { x: gx, y: 1.95, w: 4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    cur.forEach(([h, d], i) => {
      const x = gx + (i % 4) * (tw + 0.15), y = 2.3 + Math.floor(i / 4) * (th + 0.15);
      rect(s, { x, y, w: tw, h: th, fill: { color: COL.white }, objectName: `T1 module ${i + 1}` });
      text(s, String(i + 1).padStart(2, "0"), { x: x + 0.15, y: y + 0.12, w: 0.5, h: 0.25, fontSize: 11, bold: true, color: COL.accent });
      text(s, h, { x: x + 0.15, y: y + 0.4, w: tw - 0.3, h: 0.7, fontSize: 12, bold: true });
      text(s, d, { x: x + 0.15, y: y + 1.12, w: tw - 0.3, h: 0.45, fontSize: 10, color: COL.slate });
    });
    // Delivery format
    const fy = 5.88;
    text(s, "DELIVERY FORMAT", { x: gx, y: fy - 0.05, w: 4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const fmt = [[ICON.users, "Monthly executive workshops"], [ICON.user, "Individual executive coaching"], [ICON.map, "Strategic retreats"], [ICON.cycle, "360-degree assessments"]];
    fmt.forEach(([ic, t], i) => {
      const x = gx + i * (tw + 0.15);
      s.addImage({ data: ic, x, y: fy + 0.32, w: 0.32, h: 0.32, altText: t });
      text(s, t, { x: x + 0.45, y: fy + 0.25, w: tw - 0.5, h: 0.5, fontSize: 11, bold: true, valign: "middle" });
    });
    s.addNotes(
`TIER 1 — SENIOR EXECUTIVE LEADERSHIP (about 2.5 minutes)

Headline: the hardest leadership transition in a growing firm is the one at the top — from running the studio or project you came from to leading the whole enterprise.

Left panel — the shift:
• From studio performance to firm performance.
• From project decisions to portfolio and investment decisions.
• From leading my team to building the leadership team.

Curriculum (eight areas): enterprise leadership and strategic vision; financial and business performance; executive team effectiveness; organizational design and accountability; talent, culture and retention; client and market strategy; change leadership; governance and succession planning.

Delivery format (proposed): monthly executive workshops; individual executive coaching; strategic retreats; 360-degree assessments at the start and end of the year.

Culture: Tier 1 sets the tone for hungry, humble and smart. If senior leaders take credit, stop learning or misread the room, no program below them will hold. The talent, culture and retention module and the 360s should make the three virtues visible at the top.

Point to make: Tier 1 is not remedial. Its purpose is to align the executive team on direction and to make the senior group visibly own the program — the rest of the firm will take its cue from whether Tier 1 is fully engaged.

Question for the room: which of these eight areas would you want to prioritize in the first quarter?`);
  }

  // ============================================================ 5. Tier 2 (centerpiece)
  {
    const s = addContent("04  ·  TIER 2 — EMERGING PRINCIPALS AND BUSINESS LEADERS  ·  PROGRAM CENTERPIECE", "Tier 2 is the centerpiece: it builds the firm’s future principals and ownership pipeline", { section: "The framework", tier: 2 });
    // Top band: audience + why it matters most
    text(s, "12–15", { x: MX, y: 1.88, w: 2.4, h: 0.8, fontSize: 44, color: COL.accent });
    text(s, "high-potential leaders: associates, senior associates, studio directors and future principals", { x: MX, y: 2.68, w: 3.3, h: 0.5, fontSize: 11, color: COL.slate });
    text(s, "Nominated for potential and for living hungry, humble, smart", { x: MX, y: 3.16, w: 3.3, h: 0.4, fontSize: 11, bold: true, color: COL.accent });
    const why = [
      ["Succession", "Principal succession is a question of firm continuity, not only of individual careers"],
      ["Ownership", "An orderly ownership transition depends on successors who are ready to lead and invest"],
      ["Clients", "Key client relationships need to be shared with the next generation before they are handed over"],
    ];
    text(s, "WHY TIER 2 MATTERS MOST", { x: 4.2, y: 1.95, w: 5, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    why.forEach(([h, d], i) => {
      const x = 4.2 + i * 2.88;
      text(s, h, { x, y: 2.3, w: 2.7, h: 0.3, fontSize: 13, bold: true, color: COL.accent });
      text(s, d, { x, y: 2.62, w: 2.7, h: 0.85, fontSize: 11, color: COL.slate });
    });

    // Journey: three phases + capstone
    const phases = [
      { k: "PHASE A", t: "From expert to business leader", m: ["Transitioning from technical expert to business leader", "Business of architecture", "Financial and project profitability management"] },
      { k: "PHASE B", t: "Leading growth and people", m: ["Business development and client relationships", "Leading people and developing teams", "Strategic thinking and market positioning"] },
      { k: "PHASE C", t: "Ready for principal", m: ["Accountability and performance management", "Principal readiness, ownership and governance"] },
    ];
    const jy = 3.75, jh = 3.05, cw = (CW - 3 * 0.25) / 4;
    phases.forEach((p, i) => {
      const x = MX + i * (cw + 0.25);
      rect(s, { x, y: jy, w: cw, h: jh, fill: { color: COL.white }, objectName: `T2 ${p.k}` });
      text(s, p.k, { x: x + 0.2, y: jy + 0.18, w: cw - 0.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.accent });
      text(s, p.t, { x: x + 0.2, y: jy + 0.45, w: cw - 0.4, h: 0.6, fontSize: 14, bold: true });
      p.m.forEach((m, j) => {
        const my = jy + 1.15 + j * 0.62;
        rect(s, { x: x + 0.2, y: my + 0.08, w: 0.08, h: 0.08, fill: { color: COL.accent }, objectName: "Module marker" });
        text(s, m, { x: x + 0.4, y: my, w: cw - 0.6, h: 0.55, fontSize: 11, color: COL.ink });
      });
      s.addImage({ data: ICON.arrowR, x: x + cw + 0.03, y: jy + jh / 2 - 0.1, w: 0.19, h: 0.19, altText: "next phase" });
    });
    const cx = MX + 3 * (cw + 0.25);
    rect(s, { x: cx, y: jy, w: cw, h: jh, fill: { color: COL.accent }, objectName: "T2 capstone" });
    text(s, "CAPSTONE", { x: cx + 0.2, y: jy + 0.18, w: cw - 0.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.white });
    text(s, "A real business initiative, presented to the executive team", { x: cx + 0.2, y: jy + 0.45, w: cw - 0.4, h: 0.9, fontSize: 14, bold: true, color: COL.white });
    text(s, "Teams develop an initiative that matters to the firm — a market, service, or operational improvement — and present the business case to the executive leadership team in Q4.", { x: cx + 0.2, y: jy + 1.4, w: cw - 0.4, h: 1.5, fontSize: 11, color: COL.white });
    s.addNotes(
`TIER 2 — THE CENTERPIECE (about 3.5 minutes — spend the most time here)

Headline: if the firm funds only one part of this program, it should be this one. Tier 2 is the firm's future principal and ownership pipeline.

Audience: 12–15 high-potential leaders — associates, senior associates, studio directors, future principals.

Why it matters most:
• Succession — principal succession is a firm-continuity question, not just a career question.
• Ownership — an orderly ownership transition needs successors who are ready to lead and to invest.
• Clients — key relationships have to be shared with the next generation well before they are handed over.

The journey (proposed sequence):
• Phase A — From expert to business leader: the transition itself, the business of architecture, financial and project profitability management.
• Phase B — Leading growth and people: business development and client relationships, leading and developing teams, strategic thinking and market positioning.
• Phase C — Ready for principal: accountability and performance management; principal readiness, ownership and governance.
• Capstone — teams develop a real business initiative and present it to the executive leadership team. This gives Tier 1 direct visibility of the pipeline and gives participants a real stage.

Culture: nominations should weigh hungry, humble and smart alongside performance. Future principals will be the firm's culture carriers and, in time, its owners. A brilliant candidate who is not humble, or not people smart, is a succession risk, not a solution. Capstone teams also show the virtues in action: who shares credit, who takes initiative, who reads the room.

Point to make: the capstone is also an assessment tool. It shows the executive team, in a practical setting, who is ready for greater responsibility.

Ask: are we willing to commit executive time to sponsor capstone teams and attend the Q4 presentations?`);
  }

  // ============================================================ 6. Tier 3
  {
    const s = addContent("05  ·  TIER 3 — PROJECT AND PEOPLE LEADERS", "Tier 3 builds the everyday leadership that clients and employees experience on every project", { section: "The framework", tier: 3 });
    rect(s, { x: MX, y: 1.95, w: 3.3, h: 4.85, fill: { color: COL.graphite }, objectName: "Tier 3 audience panel" });
    text(s, "20–30", { x: MX + 0.3, y: 2.15, w: 2.8, h: 0.75, fontSize: 40, color: COL.white });
    text(s, "project managers, project architects, team leaders and emerging managers", { x: MX + 0.3, y: 2.95, w: 2.7, h: 0.75, fontSize: 12, color: COL.stone });
    text(s, "PROPOSED FORMAT", { x: MX + 0.3, y: 4.0, w: 2.7, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    text(s, [
      { text: "Practical cohort workshops", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Tools applied on live projects", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Peer learning circles", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Mentoring from Tier 2 leaders", options: { bullet: { indent: 12 } } },
    ], { x: MX + 0.3, y: 4.35, w: 2.8, h: 1.6, fontSize: 12, color: COL.white, paraSpaceAfter: 6 });
    text(s, "CULTURE IN PRACTICE", { x: MX + 0.3, y: 5.85, w: 2.7, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    text(s, "Feedback and coaching use one shared language: hungry, humble, smart", { x: MX + 0.3, y: 6.12, w: 2.75, h: 0.55, fontSize: 11, color: COL.white });

    const clusters = [
      { t: "Leading the transition", m: ["Transitioning from designer to manager", "Resource and time management"], out: "Confident new managers" },
      { t: "Leading people", m: ["Communication and feedback", "Managing and motivating teams", "Coaching and employee development", "Conflict resolution"], out: "Employee engagement" },
      { t: "Leading projects and clients", m: ["Project financial management", "Project delivery and risk management", "Client relationship management"], out: "Delivery and client satisfaction" },
    ];
    const gx = 4.2, gw = W - MX - gx, ccw = (gw - 2 * 0.2) / 3;
    clusters.forEach((c, i) => {
      const x = gx + i * (ccw + 0.2);
      rect(s, { x, y: 1.95, w: ccw, h: 3.75, fill: { color: COL.white }, objectName: `T3 cluster ${i + 1}` });
      text(s, c.t, { x: x + 0.2, y: 2.12, w: ccw - 0.4, h: 0.6, fontSize: 14, bold: true });
      c.m.forEach((m, j) => {
        const my = 2.85 + j * 0.68;
        rect(s, { x: x + 0.2, y: my + 0.08, w: 0.08, h: 0.08, fill: { color: COL.blue }, objectName: "Module marker" });
        text(s, m, { x: x + 0.4, y: my, w: ccw - 0.6, h: 0.6, fontSize: 12 });
      });
      // outcome
      s.addImage({ data: ICON.arrowR, x: x + 0.2, y: 6.07, w: 0.2, h: 0.2, altText: "leads to" });
      text(s, c.out, { x: x + 0.5, y: 5.95, w: ccw - 0.6, h: 0.45, fontSize: 12, bold: true, color: COL.blue, valign: "middle" });
    });
    text(s, "WHERE IT SHOWS UP", { x: gx, y: 5.82, w: 3, h: 0.2, fontSize: 9, bold: true, charSpacing: 1.5, color: COL.slate });
    text(s, "Practical skills, applied on live projects the following week — not theory.", { x: gx, y: 6.5, w: gw, h: 0.3, fontSize: 11, italic: true, color: COL.slate });
    s.addNotes(
`TIER 3 — PROJECT AND PEOPLE LEADERS (about 2.5 minutes)

Headline: Tier 3 is where most clients and most employees actually experience the firm's leadership — on the project, every week.

Audience: 20–30 project managers, project architects, team leaders and emerging managers.

Curriculum, grouped into three clusters:
• Leading the transition — moving from designer to manager; resource and time management.
• Leading people — communication and feedback; managing and motivating teams; coaching and employee development; conflict resolution.
• Leading projects and clients — project financial management; project delivery and risk management; client relationship management.

Where it shows up: confident new managers, employee engagement, and project delivery and client satisfaction. These are the outcomes we propose to track (see the measures slide).

Proposed format: practical cohort workshops, tools applied on live projects, peer learning circles, and mentoring from Tier 2 leaders — which also develops the Tier 2 mentors.

Culture: Tier 3 is where hungry, humble and smart turn into everyday behavior. Hungry is taking ownership of a project, humble is sharing credit with the team, and smart is reading a client meeting or a tense team well. Feedback, coaching and conflict resolution will use those three words as their shared language.

Point to make: this tier is deliberately practical. The test is whether a project manager uses a tool on a live project the following week.`);
  }

  // ============================================================ 7. How the tiers connect
  pres.addSection({ title: "Making it work" });
  {
    const s = addContent("06  ·  HOW THE TIERS WORK TOGETHER", "The tiers work as one system: direction flows down, talent and insight flow up", { section: "Making it work", tier: "all" });
    const rows = [
      { k: "TIER 1", v: "Sets direction", d: "Strategy, standards, and a hungry, humble, smart culture", fill: COL.ink, fc: COL.white },
      { k: "TIER 2", v: "Translates strategy into performance", d: "Business results today and firm leadership tomorrow", fill: COL.accent, fc: COL.white },
      { k: "TIER 3", v: "Executes through projects and people", d: "Delivery, teams and client experience", fill: COL.stone, fc: COL.ink },
    ];
    const dx = 1.45, dw = 5.15, ry = 2.05, rh = 1.3, rg = 0.25;
    rows.forEach((r, i) => {
      const y = ry + i * (rh + rg);
      rect(s, { x: dx, y, w: dw, h: rh, fill: { color: r.fill }, objectName: `${r.k} role` });
      text(s, r.k, { x: dx + 0.25, y: y + 0.18, w: 1.2, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: r.fc });
      text(s, r.v, { x: dx + 0.25, y: y + 0.45, w: dw - 0.5, h: 0.35, fontSize: 15, bold: true, color: r.fc });
      text(s, r.d, { x: dx + 0.25, y: y + 0.85, w: dw - 0.5, h: 0.3, fontSize: 11, color: r.fc });
    });
    const top = ry, bot = ry + 3 * rh + 2 * rg;
    // down arrow (left) and up arrow (right)
    s.addShape(pres.shapes.LINE, { x: 1.0, y: top, w: 0, h: bot - top, line: { color: HEX.charcoal, width: 1.5, endArrowType: "triangle" }, objectName: "Direction arrow" });
    text(s, "Direction and culture", { x: 0.55, y: top, w: 0.35, h: bot - top, fontSize: 10, bold: true, color: COL.ink, vert: "vert270", align: "center", valign: "middle" });
    s.addShape(pres.shapes.LINE, { x: 7.05, y: top, w: 0, h: bot - top, line: { color: HEX.terracotta, width: 1.5, beginArrowType: "triangle" }, objectName: "Readiness arrow" });
    text(s, "Readiness, insight and feedback", { x: 7.15, y: top, w: 0.35, h: bot - top, fontSize: 10, bold: true, color: COL.accent, vert: "vert270", align: "center", valign: "middle" });

    const mech = [
      ["Cross-tier mentoring", "Tier 1 mentors Tier 2; Tier 2 mentors Tier 3", "1 → 2 → 3"],
      ["Executive presentations", "Tier 2 capstones presented to the executive team", "2 → 1"],
      ["Shared strategic initiatives", "Mixed-tier teams work on real firm priorities", "1 · 2 · 3"],
      ["Knowledge transfer", "Client, technical and business know-how passed to the next generation", "1 → 2 → 3"],
    ];
    const mx = 7.85, mw = W - MX - mx, mh = 1.04;
    text(s, "INTEGRATION MECHANISMS", { x: mx, y: 1.95, w: 4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    mech.forEach(([h, d, tag], i) => {
      const y = 2.3 + i * (mh + 0.12);
      rect(s, { x: mx, y, w: mw, h: mh, fill: { color: COL.white }, objectName: `Mechanism ${i + 1}` });
      text(s, h, { x: mx + 0.2, y: y + 0.14, w: mw - 1.7, h: 0.3, fontSize: 13, bold: true });
      text(s, d, { x: mx + 0.2, y: y + 0.48, w: mw - 0.4, h: 0.5, fontSize: 11, color: COL.slate });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: mx + mw - 1.35, y: y + 0.14, w: 1.17, h: 0.3, rectRadius: 0.15, fill: { color: COL.sand }, line: { type: "none" }, objectName: "Tier tag" });
      text(s, "Tiers " + tag, { x: mx + mw - 1.35, y: y + 0.14, w: 1.17, h: 0.3, fontSize: 9, bold: true, color: COL.accent, align: "center", valign: "middle" });
    });
    s.addNotes(
`HOW THE TIERS WORK TOGETHER (about 2.5 minutes)

Headline: the value of the program comes from the connections between tiers, not from any single tier on its own.

Read the diagram:
• Tier 1 sets direction — strategy, culture and standards.
• Tier 2 translates strategy into business performance and becomes the firm's future leadership.
• Tier 3 executes through effective project and people management.
• Direction and culture flow down; readiness, insight and feedback flow up.

Four integration mechanisms (proposed):
1. Cross-tier mentoring — Tier 1 mentors Tier 2; Tier 2 mentors Tier 3. Mentoring is also how Tier 2 participants practice leadership.
2. Executive presentations — Tier 2 capstones are presented to the executive team.
3. Shared strategic initiatives — mixed-tier teams work on real firm priorities, so the program produces useful work, not only learning.
4. Knowledge transfer — client, technical and business know-how is deliberately passed to the next generation.

Culture: cross-tier mentoring is how hungry, humble and smart are passed on. They are learned more from watching senior people than from any workshop.

Point to make: this is what distinguishes a capability-building initiative from a training catalog. Without these connections, you have three separate courses.`);
  }

  // ============================================================ 8. Roadmap
  {
    const s = addContent("07  ·  IMPLEMENTATION ROADMAP", "A 12-month roadmap: assess and align, build business capability, deepen leadership, then prove readiness", { section: "Making it work" });
    const lx = MX, lw = 1.75, gx = MX + lw + 0.15, gw = W - MX - gx, qw = (gw - 3 * 0.1) / 4;
    const qx = (i) => gx + i * (qw + 0.1);
    const Q = [
      ["Q1", "Assess and launch"],
      ["Q2", "Build business capability"],
      ["Q3", "Lead people and culture"],
      ["Q4", "Succeed and evaluate"],
    ];
    Q.forEach(([q, t], i) => {
      rect(s, { x: qx(i), y: 1.95, w: qw, h: 0.5, fill: { color: i === 3 ? COL.accent : COL.ink }, objectName: `${q} header` });
      text(s, [{ text: q + "  ", options: { bold: true } }, { text: t }], { x: qx(i) + 0.15, y: 1.95, w: qw - 0.3, h: 0.5, fontSize: 12, color: COL.white, valign: "middle" });
    });
    const rowLabel = (t, y, h) => text(s, t, { x: lx, y, w: lw, h, fontSize: 10, bold: true, charSpacing: 1, color: COL.slate, valign: "middle" });

    // Row: curriculum focus
    const focus = [
      "Leadership assessment · Program launch · Strategic alignment · Initial curriculum",
      "Financial management · Business development · Communication · Project leadership",
      "People leadership · Culture: hungry, humble, smart · Organizational effectiveness · Strategic thinking",
      "Governance · Succession planning · Capstone presentations · Final assessments and evaluation",
    ];
    const fy = 2.55, fh = 1.0;
    rowLabel("CURRICULUM FOCUS", fy, fh);
    focus.forEach((f, i) => {
      rect(s, { x: qx(i), y: fy, w: qw, h: fh, fill: { color: COL.white }, objectName: "Focus cell" });
      text(s, f, { x: qx(i) + 0.15, y: fy + 0.08, w: qw - 0.3, h: fh - 0.16, fontSize: 11, valign: "middle" });
    });

    // Row: participation and coaching cadence (Gantt bars)
    const py = 3.7;
    rowLabel("PARTICIPANTS AND COACHING CADENCE", py, 1.3);
    const bars = [
      { t: "Tier 1 · monthly executive workshop + individual coaching", fill: COL.ink, fc: COL.white },
      { t: "Tier 2 · monthly module + group coaching", fill: COL.accent, fc: COL.white, cap: true },
      { t: "Tier 3 · workshops every other month + peer learning circles", fill: COL.stone, fc: COL.ink },
    ];
    bars.forEach((b, i) => {
      const y = py + 0.05 + i * 0.43;
      rect(s, { x: gx, y, w: gw, h: 0.34, fill: { color: b.fill }, objectName: `Tier ${i + 1} bar` });
      text(s, b.t, { x: gx + 0.15, y, w: gw * 0.62, h: 0.34, fontSize: 10, bold: true, color: b.fc, valign: "middle" });
      if (b.cap) {
        rect(s, { x: qx(2) + qw * 0.25, y: y + 0.05, w: qx(3) + qw - (qx(2) + qw * 0.25) - 0.05, h: 0.24, fill: { color: COL.white }, objectName: "Capstone segment" });
        text(s, "Capstone projects  →  presented in Q4", { x: qx(2) + qw * 0.25 + 0.1, y: y + 0.05, w: 3.5, h: 0.24, fontSize: 9, bold: true, color: COL.accent, valign: "middle" });
      }
    });

    // Row: milestones
    const my = 5.15, mh = 0.72;
    rowLabel("MILESTONES", my, mh);
    s.addShape(pres.shapes.LINE, { x: gx, y: my + 0.2, w: gw, h: 0, line: { color: HEX.mist, width: 0.75 }, objectName: "Milestone axis" });
    const ms = [
      [0.04, "Kick-off and baseline 360s"], [0.72, "Executive retreat: strategic alignment"],
      [1.7, "Mid-point review with executive team"], [2.5, "Executive retreat: culture and talent"],
      [3.35, "Capstones, final 360s, program evaluation"],
    ];
    ms.forEach(([q, t]) => {
      const x = gx + (q / 4) * gw * 1.0;
      s.addShape(pres.shapes.DIAMOND, { x: x, y: my + 0.1, w: 0.2, h: 0.2, fill: { color: COL.accent }, line: { type: "none" }, objectName: "Milestone" });
      text(s, t, { x: x - 0.02, y: my + 0.33, w: 1.4, h: 0.42, fontSize: 9, color: COL.ink });
    });

    // Row: deliverables
    const dy = 5.98, dh = 0.85;
    rowLabel("MAJOR DELIVERABLES", dy, dh);
    const del = [
      "Leadership needs assessment · Individual development plans",
      "Mid-point progress report · Capstone teams and briefs agreed",
      "Culture and talent priorities · Capstone business cases drafted",
      "Succession-readiness view · Program results and Year-2 recommendation",
    ];
    del.forEach((d, i) => {
      rect(s, { x: qx(i), y: dy, w: qw, h: dh, fill: { color: COL.sand }, objectName: "Deliverable cell" });
      text(s, d, { x: qx(i) + 0.15, y: dy + 0.06, w: qw - 0.3, h: dh - 0.12, fontSize: 10, valign: "middle" });
    });
    s.addNotes(
`IMPLEMENTATION ROADMAP (about 3 minutes)

Headline: a single 12-month arc — assess and align, build business capability, deepen leadership, then prove readiness.

By quarter:
• Q1 — Assess and launch: leadership assessment, program launch, strategic alignment, initial curriculum. Baseline 360s and the needs assessment give us the starting point we will measure against.
• Q2 — Build business capability: financial management, business development, communication, project leadership. Capstone teams and briefs are agreed.
• Q3 — Lead people and culture: people leadership, culture, organizational effectiveness, strategic thinking. Capstone business cases are drafted.
• Q4 — Succeed and evaluate: governance, succession planning, capstone presentations, final assessments and program evaluation, with a recommendation on Year 2.

Culture: the Q1 baseline 360s should include the hungry, humble and smart behaviors, so they can be measured again in Q4. Q3's culture work makes them explicit at every tier.

Cadence (proposed, to be confirmed with the facilitation partner): Tier 1 meets monthly with individual coaching; Tier 2 has a monthly module with group coaching and a capstone running from Q3 into Q4; Tier 3 meets every other month, with peer learning circles between sessions. Two executive retreats are shown as an illustration; timing is flexible.

Point to make: participation time is the real cost of this program, not only the budget. Sessions should be scheduled around project deadlines, and studio leaders need to protect that time.`);
  }

  // ============================================================ 9. Investment and success
  pres.addSection({ title: "Investment and decision" });
  {
    const s = addContent("08  ·  INVESTMENT AND MEASURING SUCCESS", "An indicative $130K–$250K a year, measured against outcomes the firm already manages", { section: "Investment and decision" });
    // Left: range chart
    const lx = MX, lw = 5.9;
    rect(s, { x: lx, y: 1.95, w: lw, h: 4.85, fill: { color: COL.white }, objectName: "Investment panel" });
    text(s, "INDICATIVE ANNUAL INVESTMENT", { x: lx + 0.25, y: 2.12, w: 3.6, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx + 0.25, y: 2.45, w: lw - 0.5, h: 0.32, rectRadius: 0.05, fill: { color: COL.white }, line: { color: HEX.terracotta, width: 0.75 }, objectName: "Estimate disclaimer" });
    text(s, "Preliminary planning estimates — not vendor quotes", { x: lx + 0.25, y: 2.45, w: lw - 0.5, h: 0.32, fontSize: 10, bold: true, color: COL.accent, align: "center", valign: "middle" });
    const rows = [
      ["Tier 1  ·  Senior executives", 50, 100, COL.ink],
      ["Tier 2  ·  Emerging principals", 40, 75, COL.accent],
      ["Tier 3  ·  Project and people leaders", 30, 55, COL.blue],
      ["Administration, assessments, retreats", 10, 20, COL.mist],
    ];
    const tx = lx + 0.25, tw = lw - 0.5, scale = tw / 100; // $0–100K across the track
    rows.forEach(([l, lo, hi, col], i) => {
      const y = 3.0 + i * 0.68;
      text(s, l, { x: tx, y, w: 3.6, h: 0.25, fontSize: 11, bold: true });
      text(s, `$${lo}K–$${hi}K`, { x: tx + tw - 1.4, y, w: 1.4, h: 0.25, fontSize: 11, bold: true, align: "right" });
      rect(s, { x: tx, y: y + 0.32, w: tw, h: 0.16, fill: { color: COL.warm }, objectName: "Scale track" });
      rect(s, { x: tx + lo * scale, y: y + 0.32, w: (hi - lo) * scale, h: 0.16, fill: { color: col }, objectName: "Estimate range" });
    });
    text(s, "$0", { x: tx, y: 5.72, w: 0.6, h: 0.2, fontSize: 9, color: COL.slate });
    text(s, "$100K", { x: tx + tw - 0.8, y: 5.72, w: 0.8, h: 0.2, fontSize: 9, color: COL.slate, align: "right" });
    text(s, [{ text: "$130K–$250K", options: { bold: true, color: COL.ink } }, { text: "  total per year", options: { color: COL.slate, fontSize: 12 } }], { x: tx, y: 6.0, w: tw, h: 0.42, fontSize: 22 });
    text(s, "Equivalent to roughly $650–$1,250 per employee across a 200-person firm", { x: tx, y: 6.42, w: tw, h: 0.3, fontSize: 10, color: COL.slate });

    // Right: KPI tiles
    const kx = 6.85, kw = W - MX - kx, kt = (kw - 2 * 0.15) / 3, kh = 1.4;
    text(s, "HOW WE WILL MEASURE SUCCESS", { x: kx, y: 1.95, w: 4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const kpis = [
      [ICON.target, "Leadership effectiveness", "360s, including hungry, humble, smart"],
      [ICON.heart, "Engagement and retention", "Survey scores; retention of participants"],
      [ICON.trend, "Project profitability and utilization", "Project margin; utilization vs. target"],
      [ICON.star, "Client satisfaction and repeat business", "Client feedback; repeat-client work"],
      [ICON.award, "Internal promotions and succession", "Roles filled internally; ready successors"],
      [ICON.check, "Delivery and accountability", "Schedule, budget and quality performance"],
    ];
    kpis.forEach(([ic, h, d], i) => {
      const x = kx + (i % 3) * (kt + 0.15), y = 2.3 + Math.floor(i / 3) * (kh + 0.15);
      rect(s, { x, y, w: kt, h: kh, fill: { color: COL.white }, objectName: `KPI ${i + 1}` });
      s.addImage({ data: ic, x: x + 0.15, y: y + 0.15, w: 0.28, h: 0.28, altText: h });
      text(s, h, { x: x + 0.15, y: y + 0.48, w: kt - 0.3, h: 0.5, fontSize: 11, bold: true });
      text(s, d, { x: x + 0.15, y: y + 0.95, w: kt - 0.3, h: 0.4, fontSize: 10, color: COL.slate });
    });
    // Business case
    const by = 5.4;
    rect(s, { x: kx, y: by, w: kw, h: 1.4, fill: { color: COL.ink }, objectName: "Business case" });
    text(s, "THE BUSINESS CASE", { x: kx + 0.25, y: by + 0.15, w: 3, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    text(s, "Weigh the investment against the cost of the alternative: external principal hires, unplanned departures of high-potential staff, and margin lost to inconsistent project leadership. We set Q1 baselines so the return is measured with the firm’s own data, not assumed.", { x: kx + 0.25, y: by + 0.45, w: kw - 0.5, h: 0.9, fontSize: 11, color: COL.white });
    s.addNotes(
`INVESTMENT AND MEASURING SUCCESS (about 3 minutes)

Headline: an indicative $130K–$250K a year, judged against outcomes the firm already manages.

Investment — be explicit that these are preliminary planning estimates, not vendor quotes:
• Tier 1: $50K–$100K
• Tier 2: $40K–$75K
• Tier 3: $30K–$55K
• Program administration, assessments and retreats: $10K–$20K
• Total: $130K–$250K per year. Across 200 employees, that is roughly $650–$1,250 per employee (simple arithmetic). Final costs depend on the partner selected, the cohort sizes confirmed and the share of delivery handled internally.

Measures (proposed key performance indicators):
• Leadership effectiveness — 360-degree feedback at start and end, including the hungry, humble, smart behaviors.
• Employee engagement and retention — survey results and retention of program participants.
• Project profitability and utilization.
• Client satisfaction and repeat business.
• Internal promotions and succession readiness.
• Project delivery and operational accountability.

Business case: we are not promising a specific return, and this deck quotes no industry statistics. The honest framing is a comparison with the cost of the alternative — hiring principals externally, losing high-potential people, and the margin lost to inconsistent project leadership. Suggest that finance put the firm's own numbers against those three items before the budget is finalized; that tests the case using the firm's own data.

Ask: which two or three of these measures matter most to this group? Those should be the headline indicators reported to the executive team.`);
  }

  // ============================================================ 10. Recommendation
  {
    const s = pres.addSlide({ masterName: "Dark Closing", sectionTitle: "Investment and decision" });
    s.addImage({ path: path.join(ASSETS, "photo-colonnade.jpg"), x: 0, y: 0, w: 4.4, h: 7.5, sizing: { type: "cover", w: 4.4, h: 7.5 }, altText: "Architectural study: a colonnade casting long shadows across a plaza", objectName: "Closing image" });
    const x0 = 5.0, w0 = W - MX - x0;
    text(s, "09  ·  RECOMMENDATION AND NEXT STEPS", { x: x0, y: 0.55, w: w0, h: 0.3, fontSize: 10, bold: true, charSpacing: 2, color: COL.stone });
    text(s, [
      { text: "Launch a 12-month, three-tier leadership development program — ", options: { color: COL.white } },
      { text: "with particular emphasis on developing the next generation of principals.", options: { color: COL.stone } },
    ], { x: x0, y: 0.95, w: w0, h: 1.45, fontSize: 24, lineSpacingMultiple: 0.98 });

    const steps = [
      ["Confirm executive sponsorship", "Name a CEO-level sponsor and a program owner"],
      ["Identify participants", "Tier 2 first; select for hungry, humble, smart"],
      ["Assess leadership needs", "Set baselines and individual priorities"],
      ["Select an external partner", "Coaching and facilitation, with A/E experience"],
      ["Finalize curriculum and budget", "Tailor modules; confirm the investment range"],
      ["Launch the program", "Executive alignment, then cohort kick-offs"],
    ];
    const sw = (w0 - 2 * 0.3) / 3, sh = 1.55;
    steps.forEach(([h, d], i) => {
      const x = x0 + (i % 3) * (sw + 0.3), y = 2.6 + Math.floor(i / 3) * (sh + 0.15);
      rect(s, { x, y, w: sw, h: 0.04, fill: { color: i === 0 ? COL.accent : COL.mist }, objectName: `Step ${i + 1} rule` });
      text(s, String(i + 1).padStart(2, "0"), { x, y: y + 0.15, w: 0.6, h: 0.35, fontSize: 18, color: i === 0 ? COL.stone : COL.mist });
      text(s, h, { x, y: y + 0.52, w: sw, h: 0.55, fontSize: 13, bold: true, color: COL.white });
      text(s, d, { x, y: y + 1.08, w: sw, h: 0.45, fontSize: 11, color: COL.stone });
    });
    text(s, [
      { text: "Decision requested today:  ", options: { bold: true, color: COL.white } },
      { text: "confirm sponsorship and authorize steps 2–5 to prepare the launch.", options: { color: COL.stone } },
    ], { x: x0, y: 5.95, w: w0, h: 0.3, fontSize: 12 });
    text(s, "“Build the leadership capacity today that will determine the firm’s success tomorrow.”", { x: x0, y: 6.35, w: w0, h: 0.7, fontSize: 18, italic: true, color: COL.white, valign: "middle" });
    s.addNotes(
`RECOMMENDATION AND NEXT STEPS (about 3 minutes, then open discussion)

Recommendation: launch a 12-month, three-tier leadership development program, with particular emphasis on developing the next generation of principals.

Next steps:
1. Confirm executive sponsorship — a CEO-level sponsor and a named program owner.
2. Identify participants for each tier — start with Tier 2 nominations, because that is the centerpiece. Use hungry, humble and smart as explicit selection criteria alongside performance.
3. Conduct a leadership needs assessment — establish baselines and individual priorities; this also tests the pressures we discussed on slide 2.
4. Select an external coaching and facilitation partner — ideally with experience in architecture and engineering firms; compare at least two or three options. Appendix A covers Insperity; Appendices C and D compare BetterUp and its alternatives and set out the evaluation criteria.
5. Finalize curriculum and budget — replace the planning estimates with real proposals.
6. Launch the program — executive alignment first, then cohort kick-offs.

The decision requested today: confirm sponsorship and authorize steps 2–5 so that we come back with a firm launch plan and budget.

Close by reading the line on the slide: "Build the leadership capacity today that will determine the firm's success tomorrow."

Then open the floor: what would need to be true for this group to commit?`);
  }

  // ============================================================ 11. Appendix A — Insperity resources
  pres.addSection({ title: "Appendix" });
  {
    const s = addContent("APPENDIX A  ·  INSPERITY LEARNING AND DEVELOPMENT RESOURCES", "Insperity’s learning portal could supply the self-paced and virtual content between coached sessions", { section: "Appendix" });
    const AI = {
      monitor: await icon(Fi.FiMonitor, HEX.terracotta),
      video: await icon(Fi.FiVideo, HEX.terracotta),
      play: await icon(Fi.FiPlayCircle, HEX.terracotta),
      book: await icon(Fi.FiBookOpen, HEX.terracotta),
      path: await icon(Fi.FiGitBranch, HEX.terracotta),
    };
    // Column 1: library and formats
    const c1x = MX, c1w = 3.95, top = 1.95, ph = 4.3;
    rect(s, { x: c1x, y: top, w: c1w, h: ph, fill: { color: COL.white }, objectName: "Library panel" });
    text(s, "LEARNING LIBRARY", { x: c1x + 0.25, y: top + 0.18, w: 3.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    text(s, "6,500+", { x: c1x + 0.25, y: top + 0.45, w: 3.4, h: 0.7, fontSize: 36, color: COL.accent });
    text(s, "self-paced learning titles from more than 200 publishers, including leadership and business skills content", { x: c1x + 0.25, y: top + 1.12, w: 3.45, h: 0.62, fontSize: 11, color: COL.slate });
    text(s, "FORMATS", { x: c1x + 0.25, y: top + 1.92, w: 3.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const fmts = [[AI.monitor, "Self-paced online courses"], [AI.video, "Instructor-led virtual classes"], [AI.play, "Videos"], [AI.book, "Book summaries"], [AI.path, "Customized learning paths"]];
    fmts.forEach(([ic, t], i) => {
      const y = top + 2.27 + i * 0.4;
      s.addImage({ data: ic, x: c1x + 0.25, y: y + 0.03, w: 0.24, h: 0.24, altText: t });
      text(s, t, { x: c1x + 0.62, y, w: 3.0, h: 0.3, fontSize: 12, valign: "middle" });
    });

    // Column 2: other advertised services
    const c2x = c1x + c1w + 0.25, c2w = 3.6;
    text(s, "ALSO ADVERTISED BY INSPERITY", { x: c2x, y: top, w: c2w, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const svc = [
      ["Leadership coaching and consulting", "Could support Tier 1 and Tier 2 coaching"],
      ["Leadership assessments", "Could support the Q1 and Q4 assessments"],
      ["Programs for emerging leaders and experienced executives", "Compare against Tier 2 and Tier 1 needs"],
      ["Career pathing and succession planning", "Relevant to principal readiness and governance"],
    ];
    const sh = 0.9, sg = 0.12;
    svc.forEach(([h, d], i) => {
      const y = top + 0.35 + i * (sh + sg);
      rect(s, { x: c2x, y, w: c2w, h: sh, fill: { color: COL.white }, objectName: `Service ${i + 1}` });
      text(s, h, { x: c2x + 0.2, y: y + 0.1, w: c2w - 0.4, h: 0.45, fontSize: 12, bold: true });
      text(s, d, { x: c2x + 0.2, y: y + 0.58, w: c2w - 0.4, h: 0.25, fontSize: 10, color: COL.slate });
    });

    // Column 3: how it fits
    const c3x = c2x + c2w + 0.25, c3w = W - MX - c3x;
    rect(s, { x: c3x, y: top, w: c3w, h: ph, fill: { color: COL.ink }, objectName: "Fit panel" });
    text(s, "HOW IT COULD FIT THE PROGRAM", { x: c3x + 0.25, y: top + 0.18, w: c3w - 0.5, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    text(s, "Insperity could provide", { x: c3x + 0.25, y: top + 0.55, w: c3w - 0.5, h: 0.3, fontSize: 13, bold: true, color: COL.white });
    text(s, [
      { text: "Foundation content between sessions", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Virtual classes for Tier 3 skills", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Learning paths for each tier", options: { bullet: { indent: 12 } } },
    ], { x: c3x + 0.25, y: top + 0.9, w: c3w - 0.45, h: 1.0, fontSize: 11, color: COL.stone, paraSpaceAfter: 4 });
    text(s, "The program still needs", { x: c3x + 0.25, y: top + 2.0, w: c3w - 0.5, h: 0.3, fontSize: 13, bold: true, color: COL.white });
    text(s, [
      { text: "Facilitation grounded in A/E practice", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Capstones, retreats, mentoring", options: { bullet: { indent: 12 }, breakLine: true } },
      { text: "Coaching on hungry, humble, smart", options: { bullet: { indent: 12 } } },
    ], { x: c3x + 0.25, y: top + 2.35, w: c3w - 0.45, h: 1.0, fontSize: 11, color: COL.stone, paraSpaceAfter: 4 });
    text(s, "Evaluate Insperity alongside other partners in next step 4.", { x: c3x + 0.25, y: top + 3.55, w: c3w - 0.5, h: 0.55, fontSize: 11, italic: true, color: COL.white });

    text(s, "Source: Insperity’s published learning and development information, as summarized for this proposal (December 2026). Capabilities are as advertised by Insperity and have not been independently verified; confirm content, access and pricing for the firm’s account.", { x: MX, y: 6.38, w: CW, h: 0.45, fontSize: 10, italic: true, color: COL.slate });
    s.addNotes(
`APPENDIX A — INSPERITY LEARNING AND DEVELOPMENT RESOURCES (reference; use if asked about content sources or cost)

What Insperity offers, according to its own published learning and development information:
• A learning portal with 6,500+ self-paced learning titles from more than 200 publishers, including leadership and business skills content.
• Formats: self-paced online courses, instructor-led virtual classes, videos, book summaries and customized learning paths.
• Also advertised: leadership coaching and consulting; leadership assessments; development programs for emerging leaders and experienced executives; career pathing and succession planning.

How it could fit (proposal):
• Insperity is best placed as the content layer: foundation knowledge that participants complete between coached sessions, virtual classes for practical Tier 3 skills, and a learning path for each tier.
• It does not replace the parts of the program that make it a capability-building initiative: facilitation grounded in architecture practice, Tier 2 capstones, executive retreats, cross-tier mentoring, and coaching on hungry, humble and smart.
• Insperity's coaching, assessment and succession offerings should be evaluated in next step 4 (select an external coaching and facilitation partner), side by side with other options.

Cost: if the firm already has access to the Insperity portal, check what our current agreement includes. Self-paced content may cost little or nothing extra, which could reduce the Tier 3 and administration estimates. That has not been confirmed.

Caveat: these figures and services come from Insperity's own published materials and have not been independently verified for this proposal.`);
  }

  // ============================================================ 12. Appendix B — subject areas
  {
    const s = addContent("APPENDIX B  ·  LEADERSHIP SUBJECT AREAS FOR THE INSPERITY CATALOG", "Ten subject areas mapped to the three tiers; five form the priority foundation", { section: "Appendix" });
    const areas = [
      ["New manager development", "Moving from employee to manager; supervisory skills; fundamentals of management", "", "○", "●", true],
      ["Communication skills", "Leadership communication; active listening; communicating with confidence", "", "○", "●", true],
      ["Coaching and mentoring", "Coaching employees; mentoring; developing employee potential", "○", "●", "●", true],
      ["Emotional intelligence", "Self-awareness; empathy; managing emotions", "●", "●", "●", true],
      ["Performance management", "Setting expectations; goal setting; feedback; performance reviews", "", "●", "●", true],
      ["Conflict resolution", "Difficult conversations; workplace conflict; negotiation", "", "○", "●", false],
      ["Team leadership", "High-performing teams; collaboration; delegation; engagement", "", "●", "●", false],
      ["Change management", "Leading change; managing resistance; adapting to change", "●", "●", "○", false],
      ["Strategic leadership", "Strategic thinking; decision-making; problem-solving; business leadership", "●", "●", "", false],
      ["Diversity and inclusion", "Inclusive leadership; diverse teams; workplace belonging", "●", "●", "●", false],
    ];
    const hdr = (t, align = "left") => ({ text: t, options: { bold: true, fontSize: 9, color: COL.slate, fill: { color: COL.warm }, align, charSpacing: 1 } });
    const rows = [[hdr("#"), hdr("SUBJECT AREA"), hdr("TOPICS TO SEARCH"), hdr("T1", "center"), hdr("T2", "center"), hdr("T3", "center")]];
    areas.forEach(([a, t, t1, t2, t3, pri], i) => {
      const fill = { color: pri ? COL.white : COL.warm };
      const dot = (v) => ({ text: v, options: { align: "center", color: COL.accent, fontSize: 12, fill } });
      rows.push([
        { text: String(i + 1), options: { bold: true, color: pri ? COL.accent : COL.slate, fill } },
        { text: a, options: { bold: true, color: COL.ink, fill } },
        { text: t, options: { color: COL.slate, fontSize: 10, fill } },
        dot(t1), dot(t2), dot(t3),
      ]);
    });
    const tw = 8.55;
    s.addTable(rows, {
      x: MX, y: 1.95, w: tw, colW: [0.35, 2.15, 4.55, 0.5, 0.5, 0.5], rowH: [0.32].concat(Array(10).fill(0.39)),
      fontSize: 11, color: COL.ink, valign: "middle", margin: [0.03, 0.08, 0.03, 0.08],
      border: { type: "solid", pt: 0.5, color: HEX.stone },
      objectName: "Subject areas table",
    });
    text(s, [
      { text: "●  primary   ○  supporting   ", options: { color: COL.accent } },
      { text: "White rows: the five priority areas. These are recommended subjects and search terms, not a verified list of Insperity course titles.", options: { color: COL.slate } },
    ], { x: MX, y: 6.33, w: tw, h: 0.5, fontSize: 10, italic: true });

    // Right: priorities and how to find
    const rx = MX + tw + 0.3, rw = W - MX - rx;
    rect(s, { x: rx, y: 1.95, w: rw, h: 2.72, fill: { color: COL.accent }, objectName: "Priority panel" });
    text(s, "FIVE PRIORITY AREAS", { x: rx + 0.22, y: 2.1, w: rw - 0.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.white });
    const pri = ["Leadership and management fundamentals", "Emotional intelligence", "Effective communication", "Coaching and developing employees", "Performance management and accountability"];
    pri.forEach((p, i) => {
      text(s, String(i + 1), { x: rx + 0.22, y: 2.45 + i * 0.42, w: 0.25, h: 0.4, fontSize: 11, bold: true, color: COL.white });
      text(s, p, { x: rx + 0.5, y: 2.45 + i * 0.42, w: rw - 0.65, h: 0.4, fontSize: 11, color: COL.white });
    });
    text(s, "WHERE TO FIND THE COURSES", { x: rx, y: 4.85, w: rw, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const find = ["Log into the Insperity employee portal", "Open Training or the Learning Portal", "Select Full Catalog", "Search the subject areas in the table", "Review curricula and virtual classes"];
    find.forEach((f, i) => {
      const y = 5.17 + i * 0.33;
      s.addShape(pres.shapes.OVAL, { x: rx, y: y + 0.03, w: 0.26, h: 0.26, fill: { color: COL.ink }, line: { type: "none" }, objectName: "Step marker" });
      text(s, String(i + 1), { x: rx, y: y + 0.03, w: 0.26, h: 0.26, fontSize: 9, bold: true, color: COL.white, align: "center", valign: "middle" });
      text(s, f, { x: rx + 0.38, y, w: rw - 0.38, h: 0.34, fontSize: 10, valign: "middle" });
    });
    s.addNotes(
`APPENDIX B — LEADERSHIP SUBJECT AREAS FOR THE INSPERITY CATALOG (reference)

Ten subject areas to search for in the Insperity catalog, mapped to the tiers (● primary, ○ supporting; the mapping is a proposal):
1. New manager development — moving from employee to manager, supervisory skills, fundamentals of management.
2. Communication skills — leadership communication, active listening, communicating with confidence.
3. Coaching and mentoring — coaching employees, mentoring, developing employee potential.
4. Emotional intelligence — self-awareness, empathy, managing emotions.
5. Performance management — setting expectations, goal setting, giving feedback, performance reviews.
6. Conflict resolution — difficult conversations, workplace conflict, negotiation.
7. Team leadership — high-performing teams, collaboration, delegation, employee engagement.
8. Change management — leading organizational change, managing resistance, adapting to change.
9. Strategic leadership — strategic thinking, decision-making, problem-solving, business leadership.
10. Diversity and inclusion — inclusive leadership, managing diverse teams, workplace belonging.

Five priority areas, which give supervisors, managers and emerging leaders a good foundation: leadership and management fundamentals; emotional intelligence; effective communication; coaching and developing employees; performance management and accountability.

Link to the culture: emotional intelligence is the "smart" in hungry, humble and smart, which is why it is primary for all three tiers. Coaching and mentoring supports the cross-tier mentoring described on slide 7.

Where to find the courses: log into the Insperity employee portal, open Training or the Learning Portal, select Full Catalog, search the subject areas above, and check the targeted curricula and virtual instructor-led courses.

Important: these are recommended subjects and search terms, not a verified list of Insperity course titles. Once we have a catalog export or screenshots from the firm's account, the specific courses can be mapped into each tier's learning path.`);
  }

  // ============================================================ 13. Appendix C — coaching platform landscape
  {
    const s = addContent("APPENDIX C  ·  COACHING PROVIDER LANDSCAPE  ·  BETTERUP AND ALTERNATIVES", "Eight coaching platforms compared: offers differ widely, and almost none publish standard pricing", { section: "Appendix" });
    const SHORT = ["CoachHub", "EZRA", "Torch", "Growthspace", "Bravely"];
    const data = [
      ["BetterUp", "Leadership and employee coaching", "Large global coaching network, AI coaching, wellbeing", "Comprehensive employee development", "Enterprise cost and implementation", "Custom enterprise quote; per employee/seat"],
      ["CoachHub", "Digital coaching and leadership development", "Global coach network and AI assistant", "International scalability", "Similar enterprise pricing model", "Custom enterprise quote; per employee/seat"],
      ["EZRA", "Executive and employee coaching", "Unlimited coaching options and global reach", "Executive coaching at scale", "Less emphasis on broader development formats", "Custom enterprise quote; enterprise contract"],
      ["Torch", "Leadership coaching and mentoring", "Combines external coaching with internal mentoring", "Coaching plus mentoring", "More specialized leadership approach", "Custom enterprise quote; enterprise contract"],
      ["Growthspace", "Leadership and skills development", "Expert-led programs and measurable outcomes", "Skills-based development", "Less traditional coaching-centric model", "Custom annual contract"],
      ["Bravely", "Employee coaching", "On-demand coaching and employee accessibility", "Accessible employee coaching", "Different service and contract structure", "Annual subscription; ~$43K average contract value (Vendr)*"],
      ["Exec.com", "Executive and manager development", "Human coaching combined with AI roleplay", "AI practice and manager development", "Platform and coaching costs may be separate", "$20–$39/seat/month (platform); coaching may cost extra*"],
      ["Valence", "AI leadership coaching", "AI-powered coaching at workforce scale", "Scalable AI coaching", "No traditional human coach network", "Custom enterprise quote; enterprise contract"],
    ];
    const hdr = (t) => ({ text: t, options: { bold: true, fontSize: 9, color: COL.white, fill: { color: COL.ink }, charSpacing: 1 } });
    const rows = [[hdr("PROVIDER"), hdr("CORE OFFERING"), hdr("KEY DIFFERENTIATOR"), hdr("BIGGEST STRENGTH"), hdr("POTENTIAL CONSIDERATION"), hdr("PUBLIC PRICING")]];
    data.forEach((r) => {
      const sl = SHORT.includes(r[0]);
      const fill = { color: sl ? COL.white : COL.warm };
      rows.push(r.map((c, j) => ({ text: c, options: {
        fill, fontSize: j === 0 ? 11 : 10, bold: j === 0,
        color: j === 0 ? (sl ? COL.accent : COL.ink) : (j === 5 ? COL.ink : COL.slate),
      } })));
    });
    s.addTable(rows, {
      x: MX, y: 1.95, w: CW, colW: [1.3, 1.85, 2.3, 1.85, 2.13, 2.703], rowH: [0.32].concat(Array(8).fill(0.46)),
      fontSize: 10, valign: "middle", margin: [0.03, 0.08, 0.03, 0.08],
      border: { type: "solid", pt: 0.5, color: HEX.stone }, objectName: "Provider comparison table",
    });
    text(s, [
      { text: "Highlighted names and white rows: recommended shortlist.   ", options: { color: COL.accent, bold: true } },
      { text: "*Bravely’s figure is a reported average contract value, not a published per-employee price; Exec.com’s price covers the platform, not all human coaching. Pricing in USD from publicly available information and third-party market comparisons as supplied for this proposal (December 2026); not independently verified.", options: { color: COL.slate } },
    ], { x: MX, y: 6.32, w: CW, h: 0.6, fontSize: 10, italic: true });
    s.addNotes(
`APPENDIX C — COACHING PROVIDER LANDSCAPE (reference for next step 4: select an external coaching and facilitation partner)

What the table shows: BetterUp and seven alternatives in corporate coaching and leadership development, with each one's core offering, differentiator, main strength, main consideration and public pricing.

Key finding on pricing: most providers do not publish standard enterprise pricing. BetterUp, CoachHub, EZRA, Torch, Growthspace and Valence all require a quote. The only public figures are:
• Bravely — about $43,000 average contract value, as reported by Vendr. This is an average contract value, not a published per-employee price.
• Exec.com — $20–$39 per seat per month for the platform. Human coaching may cost extra, so this is not an all-inclusive coaching price.

How to read the landscape for our firm:
• Several of these platforms are built to coach large workforces. Our program involves about 38–53 participants, so ask each provider to scope and price the program for those cohorts, not per head across the whole firm.
• Valence is AI coaching without a traditional human coach network. It could add support between sessions, but it does not replace the executive coaching proposed for Tier 1 and Tier 2.

Source caveat: the information comes from provider websites, published pricing and third-party market comparisons, as summarized for this proposal in December 2026. None of it has been independently verified.`);
  }

  // ============================================================ 14. Appendix D — shortlist and evaluation
  {
    const s = addContent("APPENDIX D  ·  PROVIDER SHORTLIST AND EVALUATION CRITERIA", "Shortlist five providers and request like-for-like proposals scoped to our program’s cohorts", { section: "Appendix" });
    const top = 1.95;
    // Column 1: network size chart
    const c1x = MX, c1w = 3.85, ch = 4.05;
    rect(s, { x: c1x, y: top, w: c1w, h: ch, fill: { color: COL.white }, objectName: "Network chart panel" });
    text(s, "REPORTED COACH AND EXPERT NETWORK SIZE", { x: c1x + 0.2, y: top + 0.15, w: c1w - 0.4, h: 0.45, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    s.addChart(pres.charts.BAR, [{ name: "Coaches / experts", labels: ["BetterUp", "CoachHub", "Growthspace", "EZRA"], values: [4000, 3500, 2500, 2000] }], {
      x: c1x + 0.1, y: top + 0.6, w: c1w - 0.2, h: 2.4,
      barDir: "bar", catAxisOrientation: "maxMin", barGapWidthPct: 55,
      chartColors: [HEX.terracotta], showLegend: false, showTitle: false,
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '#,##0"+"',
      dataLabelColor: HEX.charcoal, dataLabelFontSize: 10, dataLabelFontFace: "+mn-lt",
      catAxisLabelColor: HEX.slate, catAxisLabelFontSize: 10, catAxisLabelFontFace: "+mn-lt",
      catAxisLineShow: false, valAxisHidden: true, valAxisMaxVal: 5000, valAxisMinVal: 0,
      valGridLine: { style: "none" }, catGridLine: { style: "none" },
      altText: "Bar chart of provider-reported coach and expert network sizes: BetterUp 4,000+, CoachHub 3,500+, Growthspace 2,500+, EZRA 2,000+",
      objectName: "Network size chart",
    });
    text(s, "Approximate, provider-reported figures; not independently audited, and network definitions differ. Size alone says little about fit for an architecture firm.", { x: c1x + 0.2, y: top + 3.05, w: c1w - 0.4, h: 0.9, fontSize: 10, italic: true, color: COL.slate });

    // Column 2: shortlist
    const c2x = c1x + c1w + 0.25, c2w = 4.15;
    text(s, "RECOMMENDED SHORTLIST", { x: c2x, y: top, w: c2w, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.slate });
    const sl = [
      ["CoachHub", "Closest direct BetterUp competitor", "Global coaching and workforce development"],
      ["EZRA", "Executive coaching, unlimited-session options", "Tier 1 and Tier 2 executive coaching"],
      ["Torch", "Coaching combined with mentoring", "Cross-tier mentoring and leadership change"],
      ["Growthspace", "Measurable skill development", "Tier 3 skills and outcome reporting"],
      ["Bravely", "Accessible, on-demand coaching", "Coaching access beyond the cohorts"],
    ];
    const sh = 0.66, sg = 0.08;
    sl.forEach(([n, d, f], i) => {
      const y = top + 0.33 + i * (sh + sg);
      rect(s, { x: c2x, y, w: c2w, h: sh, fill: { color: COL.white }, objectName: `Shortlist ${n}` });
      text(s, String(i + 1), { x: c2x + 0.15, y: y + 0.1, w: 0.3, h: 0.3, fontSize: 14, color: COL.accent });
      text(s, [{ text: n, options: { bold: true, color: COL.ink } }, { text: "  ·  " + d, options: { color: COL.slate, fontSize: 10 } }], { x: c2x + 0.45, y: y + 0.08, w: c2w - 0.55, h: 0.3, fontSize: 12 });
      text(s, "Compare for: " + f, { x: c2x + 0.45, y: y + 0.38, w: c2w - 0.55, h: 0.26, fontSize: 10, color: COL.accent });
    });

    // Column 3: what to request
    const c3x = c2x + c2w + 0.25, c3w = W - MX - c3x;
    rect(s, { x: c3x, y: top, w: c3w, h: ch, fill: { color: COL.ink }, objectName: "Request panel" });
    text(s, "REQUEST FROM EACH PROVIDER", { x: c3x + 0.2, y: top + 0.15, w: c3w - 0.4, h: 0.25, fontSize: 10, bold: true, charSpacing: 1.5, color: COL.stone });
    const req = ["Annual cost per participant", "Cost per coaching session", "Sessions included", "Coach qualifications and credentials", "Executive vs. general employee coaching", "AI coaching capabilities", "International availability and languages", "Utilization and engagement data", "ROI and leadership outcome reporting", "Minimum commitment and contract length"];
    const chk = await icon(Fi.FiCheck, HEX.stone);
    req.forEach((r, i) => {
      const y = top + 0.5 + i * 0.345;
      s.addImage({ data: chk, x: c3x + 0.2, y: y + 0.05, w: 0.18, h: 0.18, altText: "criterion" });
      text(s, r, { x: c3x + 0.48, y, w: c3w - 0.6, h: 0.3, fontSize: 10, color: COL.white, valign: "middle" });
    });

    rect(s, { x: MX, y: 6.15, w: CW, h: 0.7, fill: { color: COL.sand }, objectName: "Scoping note" });
    text(s, [
      { text: "Scope every request the same way: ", options: { bold: true, color: COL.ink } },
      { text: "the same 38–53 participants by tier, coaching frequency and 12-month term. Compare the results with Insperity (Appendix A) and with boutique coaches who specialize in A/E firms.", options: { color: COL.slate } },
    ], { x: MX + 0.25, y: 6.15, w: CW - 0.5, h: 0.7, fontSize: 11, valign: "middle" });
    s.addNotes(
`APPENDIX D — SHORTLIST AND EVALUATION CRITERIA (reference for next step 4)

Network size (left): BetterUp about 4,000+, CoachHub 3,500+, Growthspace 2,500+, EZRA 2,000+ coaches or experts. These are approximate figures reported by the providers, not independently audited, and each defines its network differently. For a firm of our size, coach quality and familiarity with professional-services firms matter more than network size.

Recommended shortlist of five:
1. CoachHub — the closest direct competitor to BetterUp, especially relevant for large multinational organizations. Compare for global coaching and workforce development. (coachhub.com)
2. EZRA — a strong option for executive and leadership coaching, with global coverage and unlimited-session offerings. Compare for executive coaching, the closest match to Tier 1 and Tier 2. (helloezra.com)
3. Torch — combines coaching, mentoring and leadership development. Compare for leadership transformation; it fits our cross-tier mentoring design. (torch.io)
4. Growthspace — focuses on measurable skill development, expert-led programs and organizational outcomes. Compare for measurable employee development. (growthspace.com)
5. Bravely — accessible, on-demand professional coaching across employee populations. Compare for employee coaching access. (workbravely.com)
BetterUp itself should stay in the comparison as the benchmark.

Request the same ten metrics from each provider: annual cost per participant (or per employee), cost per coaching session, number of sessions included, coach qualifications and credentials, executive versus general employee coaching, AI coaching capabilities, international availability and languages, employee utilization and engagement, ROI and leadership outcome reporting, and minimum commitment and contract length.

To compare like for like, give every provider the same brief: the same participants by tier, the same coaching frequency and the same 12-month term. Then compare the responses with Insperity's offering (Appendix A) and with boutique executive coaches who know architecture and engineering firms. This feeds directly into next step 5: finalize curriculum and budget.

Source caveat: provider descriptions and figures are as supplied for this proposal (December 2026) and have not been independently verified.`);
  }

  await pres.writeFile({ fileName: OUT_FILE });
  await applyTheme(OUT_FILE, THEME);
  console.log("wrote", OUT_FILE);
})();
