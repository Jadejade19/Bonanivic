"use strict";
// ============================================================================
//  LE PERSONNAGE EST UN GARÇON : coiffures de garçon (cadeaux), garde-robe
//  masculine (t-shirts à formules, maillots de basket et de foot, shorts,
//  chaussettes maths / physique / chimie). Chargé après garde-robe2.js.
// ============================================================================
(function () {
  const X = window.GARDEROBE, G = window.CADEAUX; if (!X || !G) return;
  const { A, F, tee, FOLD, pants } = X.kit;
  const { dk, lt, footPath, legSeg } = CORPS, { P, N } = CORPS.brush;
  const EX = [], pat = (id, w, h, bg, s) => { EX.push(`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${h}" fill="${bg}"/>${s}</pattern>`); return `url(#${id})`; };
  const TX = (x, y, s, z, c, w = 900, x2 = "") => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="middle" font-family="Nunito,sans-serif" ${x2}>${s}</text>`;

  // ---------- 1. on retire ce qui est féminin (l'XP dépensé est rendu par app.js) ----------
  const OUT = it => ["top", "dtop", "robe"].includes(it.cat) || /^(Dos-nu|Crop-top|Jupe|Palazzo|Longs gants)/.test(it.name);
  const removed = X.items.filter(OUT);
  for (let i = X.items.length - 1; i >= 0; i--) if (OUT(X.items[i])) X.items.splice(i, 1);
  delete X.CATS.top; delete X.CATS.dtop; delete X.CATS.robe;
  X.items.forEach(i => { if (i.cat === "short") i.name = i.name.replace(/^Short/, "Boxer"); if (i.uni) i.uni = i.uni.replace(/^Short/, "Boxer"); });

  // ---------- 2. t-shirts à formules et blagues de prépa ----------
  const sup = s => `<tspan font-size="70%" dy="-6">${s}</tspan>`, dn = s => `<tspan dy="6">${s}</tspan>`;
  const TEES = [
    ["emc2", "E = mc²", "blanc", [TX(200, 244, `E = mc${sup("2")}`, 21, "#2f4a86"), TX(200, 264, "énergie de masse", 8, "#5a6b9a", 800)]],
    ["ohm", "Ohm sweet Ohm", "sapin", [TX(200, 248, "Ω", 30, "#fff"), TX(200, 268, "Ohm sweet Ohm", 9.5, "#fff")]],
    ["euler", "e^(iπ) + 1 = 0", "marine", [TX(200, 246, `e${sup("iπ")}${dn(" + 1 = 0")}`, 17, "#ffe08a"), TX(200, 266, "la plus belle formule", 8, "#cfe0ff", 800)]],
    ["gp", "PV = nRT", "ciel", [TX(200, 244, "PV = nRT", 18, "#1d3557"), TX(200, 262, "gaz parfait, comme moi", 8, "#1d3557", 800)]],
    ["pfd", "Newton approuve", "rouge", [TX(200, 244, "Σ F = m a", 17, "#fff"), N("M182,226 h8 m-3,-2 l3,2 l-3,2 M224,226 h8 m-3,-2 l3,2 l-3,2", "#fff", 1.4), TX(200, 264, "Newton approuve", 9, "#ffe1e5")]],
    ["derive", "Keep calm and dérive", "jaune", [TX(200, 234, "KEEP CALM", 11, "#3b3f4c"), TX(200, 246, "AND", 8, "#3b3f4c"), TX(200, 261, "DÉRIVE", 14, "#3b3f4c"), TX(200, 274, "(g ∘ f)′ = f′ × (g′ ∘ f)", 7, "#6b5a1a", 800)]],
    ["entropie", "Ma chambre : ΔS ≥ 0", "gris", [TX(200, 242, "ΔS ≥ 0", 18, "#2f2b3a"), TX(200, 258, "le désordre augmente", 8, "#2f2b3a", 800), TX(200, 268, "(système isolé, 2nd principe)", 6, "#3b3f4c", 700)]],
    ["avogadro", "Avogadro, mon pote", "violet", [TX(200, 242, `6,022·10${sup("23")}${dn(" mol")}${sup("−1")}`, 10, "#fff"), TX(200, 262, "Avogadro, mon pote", 8.5, "#efe4ff")]],
    ["trigo", "cos² + sin² = 1", "turquoise", [TX(200, 244, `cos${sup("2")}${dn("x + sin")}${sup("2")}${dn("x = 1")}`, 10, "#fff"), TX(200, 264, "toujours 1, jamais seul", 8, "#e6fffb")]],
    ["eau", "2 H₂ + O₂ → 2 H₂O", "citron", [TX(200, 242, "2 H₂ + O₂ → 2 H₂O", 9.5, "#2f5a1f"), TX(200, 260, "je suis en pleine réaction", 8, "#2f5a1f", 800)]],
    ["binaire", "1 + 1 = 10", "noir", [TX(200, 246, "1 + 1 = 10", 18, "#5fffc0"), TX(200, 264, "(en binaire)", 8.5, "#9dfcd8", 800)]],
    ["heisen", "Incertitude", "chocolat", [TX(200, 244, "Δx · Δp ≥ ħ/2", 14, "#ffe3c4"), TX(200, 260, "je ne sais pas où je suis,", 7.5, "#ffe3c4", 800), TX(200, 270, "mais je vais vite", 7.5, "#ffe3c4", 800)]],
    ["schro", "Le chat de Schrödinger", "beige", [TX(200, 238, "|vivant⟩ + |mort⟩", 9.5, "#3b2a1a"), `<g transform="translate(200 254)"><path d="M-12,8 C-14,-4 -8,-10 -8,-10 L-6,-4 L6,-4 L8,-10 C8,-10 14,-4 12,8Z" fill="#3b3f4c"/><circle cx="-4" cy="0" r="1.5" fill="#ffe08a"/><circle cx="4" cy="0" r="1.5" fill="#ffe08a"/></g>`, TX(200, 276, "chat de Schrödinger", 7, "#3b2a1a", 800)]],
    ["integrale", "∫ eˣ dx", "orange", [TX(200, 246, `∫ e${sup("x")}${dn(" dx = e")}${sup("x")}${dn(" + C")}`, 11, "#fff"), TX(200, 264, "je ne change pas, moi", 8, "#fff3e6")]],
    ["pi", "π", "bleu", [TX(200, 252, "π", 34, "#fff"), TX(200, 270, "3,14159 26535…", 8.5, "#e3edff")]],
    ["limite", "Quand tu t'éloignes…", "menthe", [TX(196, 242, "lim  1/x = 0", 14, "#1f5a4f"), TX(181, 252, "x→+∞", 6.5, "#1f5a4f", 800), TX(200, 268, "quand tu t'éloignes…", 8, "#1f5a4f", 800)]],
    ["pythagore", "Pythagore", "ciel", [TX(200, 244, `a${sup("2")}${dn(" + b")}${sup("2")}${dn(" = c")}${sup("2")}`, 15, "#1d3557"), TX(200, 264, "le triangle a raison", 8, "#1d3557", 800)]],
    ["coulomb", "Opposés attirés", "rouge", [TX(200, 242, "+  −", 22, "#fff"), TX(200, 262, "les opposés s'attirent", 8.5, "#ffe1e5", 800)]],
    ["sinx", "sin x ≈ x", "marine", [TX(200, 244, "sin x ≈ x", 17, "#9ef0ff"), TX(200, 262, "(quand x est petit)", 8, "#cfe0ff", 800)]],
    ["mole", "Une mole de fun", "jaune", [TX(200, 244, "n = m / M", 17, "#3b3f4c"), TX(200, 262, "une mole de fun", 8.5, "#3b3f4c", 800)]],
    ["snell", "Je me réfracte", "turquoise", [TX(200, 242, "n₁ sin i₁ = n₂ sin i₂", 9.5, "#fff"), TX(200, 260, "je change de milieu", 8, "#e6fffb", 800)]],
    ["gravite", "Gravité zéro stress", "noir", [TX(200, 244, "g = 9,81 m·s⁻²", 12, "#ffd34d"), TX(200, 262, "la gravité me retient", 8, "#ffe9a8", 800)]],
    ["moivre", "(cos θ + i sin θ)ⁿ", "violet", [TX(200, 242, "(cos θ + i sin θ)ⁿ", 10.5, "#fff"), TX(200, 256, "= cos nθ + i sin nθ", 9.5, "#efe4ff"), TX(200, 270, "merci Moivre", 7.5, "#efe4ff", 800)]],
    ["ph", "pH = 7", "menthe", [TX(200, 246, "pH = 7", 18, "#1f5a4f"), TX(200, 264, "neutre (à 25 °C)", 8.5, "#1f5a4f", 800)]]
  ];
  TEES.forEach(([id, nom, col, deco], k) => A("haut", "g-tee-" + id, "T-shirt « " + nom + " »", 200 + k * 10, 1 + Math.floor(k / 3), tee(F[col], deco.join(""))));

  // ---------- 3. maillots et shorts de basket ----------
  const BASK = [["quarks", "QUARKS", 23, "#d63c4f", "#ffd34d"], ["photons", "PHOTONS", 7, "#5b3aa8", "#ffd34d"], ["electrons", "ÉLECTRONS", 12, "#2f6fd6", "#ffffff"], ["neutrons", "NEUTRONS", 0, "#3b3f4c", "#ff8a3c"], ["bosons", "BOSONS", 42, "#1f9a6f", "#ffffff"], ["muons", "MUONS", 33, "#f2b84b", "#7a3b0c"], ["protons", "PROTONS", 1, "#ffffff", "#d63c4f"], ["fermions", "FERMIONS", 9, "#0f6e8c", "#9ef0ff"], ["gluons", "GLUONS", 33, "#ff8a3c", "#1d1d2b"], ["leptons", "LEPTONS", 8, "#111827", "#39e08a"]];
  const bD = b => `M163,181 L178,178 ${b ? "C182,190 190,196 200,196 C210,196 218,190 222,178" : "C180,204 190,214 200,214 C210,214 220,204 222,178"} L237,181 C238,206 247,228 254,240 C252,262 249,290 250,318 Q200,330 150,318 C151,290 148,262 146,240 C153,228 162,206 163,181Z`;
  BASK.forEach(([id, nom, n, c, t], k) => {
    const st = dk(c, .4), ol = `stroke="${dk(c === "#ffffff" ? t : c, .5)}" stroke-width=".8"`, trim = N("M163,182 C162,206 153,228 146,240 M237,182 C238,206 247,228 254,240", t, 3.4);
    const f = P(bD(0), c, st, 2) + N("M178,179 C180,204 190,214 200,214 C210,214 220,204 222,179", t, 3.4) + trim + FOLD + TX(200, 234, nom, nom.length > 7 ? 9.5 : 11, t, 900, ol) + TX(200, 270, n, 30, t, 900, ol);
    const b = P(bD(1), c, st, 2) + N("M178,179 C182,190 190,196 200,196 C210,196 218,190 222,179", t, 3.4) + trim + FOLD + TX(200, 222, "PCSI", 11, t, 900, ol) + TX(200, 266, n, 38, t, 900, ol);
    A("haut", "g-bask-" + id, "Maillot de basket " + nom, 260 + k * 15, 2 + Math.floor(k / 2), { s: "haut", l: 4, f, b });
    const sh = { fill: c, st }, base = pants(sh, 100, N("M142,336 L141,366 M258,336 L259,366", t, 4));
    base.leg = P(legSeg(4, 100, 4, 0, 6), c, st, 2) + `<path d="${legSeg(4, 100, 4, 0, 6)}" fill="url(#gLimb)"/>` + N("M-31,10 L-25,98", t, 4);
    A("bas", "g-shbask-" + id, "Short de basket " + nom, 180 + k * 10, 2, base);
  });

  // ---------- 4. maillots et shorts de foot (clubs imaginaires de scientifiques) ----------
  const stripesV = (id, a, b) => pat(id, 16, 16, a, `<rect width="8" height="16" fill="${b}"/>`);
  const hoops = (id, a, b) => pat(id, 16, 18, a, `<rect width="16" height="9" fill="${b}"/>`);
  const FOOT = [
    ["newton", "FC Newton", stripesV("gfNew", "#d63c4f", "#ffffff"), "#d63c4f", "#1d1d2b", "FCN", 10],
    ["pascal", "AS Pascal", "#2f6fd6", "#ffffff", "#ffffff", "ASP", 7],
    ["ampere", "Olympique Ampère", "#ffffff", "#7fb3ff", "#1d3a7a", "OA", 4],
    ["kelvin", "Racing Kelvin", hoops("gfKel", "#22314f", "#7fd3ff"), "#22314f", "#ffffff", "RK", 11],
    ["euler", "Sporting Euler", stripesV("gfEul", "#1f9a6f", "#ffffff"), "#1f9a6f", "#123d2c", "SE", 8],
    ["lavoisier", "Stade Lavoisier", "#f2b84b", "#3b3f4c", "#3b3f4c", "SL", 14],
    ["curie", "Union Curie", "#6b2d8f", "#ffd34d", "#ffd34d", "UC", 5],
    ["faraday", "Dynamo Faraday", "#111827", "#39e08a", "#39e08a", "DF", 9],
    ["maxwell", "Real Maxwell", "#ffffff", "#d4a017", "#d4a017", "RM", 6],
    ["gauss", "Inter Gauss", stripesV("gfGau", "#1d3a7a", "#111827"), "#1d3a7a", "#ffffff", "IG", 3],
    ["fourier", "Fourier United", "#c8102e", "#ffffff", "#ffffff", "FU", 17],
    ["bohr", "Bohr Dortmund", "#ffd34d", "#111827", "#111827", "BD", 19]
  ];
  FOOT.forEach(([id, nom, fill, c2, t, ini, n], k) => {
    const base = fill.startsWith("#") ? fill : c2, st = dk(base, .45), it = tee({ fill, st }, "");
    const sash = id === "ampere" || id === "lavoisier" ? `<path d="M150,214 L166,204 L252,272 L249,290Z" fill="${c2}" opacity=".95"/>` : id === "pascal" || id === "curie" ? `<rect x="146" y="252" width="108" height="10" fill="${c2}"/>` : "";
    const collar = P("M168,181 Q176,198 200,200 Q224,198 232,181 L224,180 Q216,192 200,193 Q184,192 176,180Z", t, dk(t, .4), 1.4);
    const crest = `<g transform="translate(178 224)"><path d="M-9,-10 H9 V2 Q9,10 0,13 Q-9,10 -9,2Z" fill="${t === "#1d1d2b" ? "#ffffff" : t}" stroke="${dk(base, .5)}" stroke-width="1.2"/>${TX(0, 3, ini, ini.length > 2 ? 6 : 7.5, base === "#ffffff" || base === "#f2b84b" ? "#1d3a7a" : base)}</g>`;
    const tc = fill.startsWith("url") ? "#ffffff" : t, ol = `stroke="${dk(base, .55)}" stroke-width=".8"`;
    it.f += sash + collar + crest;
    it.b += (sash.startsWith("<rect") ? sash : "") + collar + TX(200, 220, "PCSI", 11, tc, 900, ol) + TX(200, 264, n, 34, tc, 900, ol);
    A("haut", "g-foot-" + id, "Maillot de foot " + nom, 280 + k * 15, 2 + Math.floor(k / 2), it);
    const sc = base === "#ffffff" ? "#1d3a7a" : id === "newton" ? "#1d1d2b" : base, sh = { fill: sc, st: dk(sc, .45) }, bs = pants(sh, 56, N("M143,338 L141,366 M257,338 L259,366", c2 === sc ? "#ffffff" : c2, 3));
    bs.leg = P(legSeg(4, 56, 3.4, 0, 5), sc, sh.st, 2) + `<path d="${legSeg(4, 56, 3.4, 0, 5)}" fill="url(#gLimb)"/>` + N("M-30,8 L-28,56", c2 === sc ? "#ffffff" : c2, 3);
    A("bas", "g-shfoot-" + id, "Short de foot " + nom, 160 + k * 10, 2, bs);
  });

  X.items.forEach(i => { if (/^w-bas-g-shbask-/.test(i.id)) { i.uni = "Short de basket"; i.col = i.leg.match(/fill="(#[0-9a-f]+)"/i)?.[1] || "#888"; } if (/^w-bas-g-shfoot-/.test(i.id)) { i.uni = "Short de foot"; i.col = i.leg.match(/fill="(#[0-9a-f]+)"/i)?.[1] || "#888"; } });
  // ---------- 5. chaussettes maths / physique / chimie (motifs symétriques : la jambe droite est un miroir) ----------
  X.CATS.chaussettes = ["Chaussettes", "pieds"];
  const sockOf = (fill, cuff) => ({ s: "chaussettes", l: 3, leg: P(footPath(150, 2), fill, dk(cuff, .2), 1.8) + P(legSeg(146, 160, 2.6, 2, 0), cuff, dk(cuff, .35), 1.6) });
  const t2 = (s, x, y, z, c) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" fill="${c}" text-anchor="middle" font-family="Nunito,sans-serif">${s}</text>`;
  const SOCKS = [
    ["pi", "π partout", pat("gsPi", 20, 20, "#2f4a86", t2("π", 6, 9, 9, "#ffe08a") + t2("π", 16, 19, 9, "#cfe0ff")), "#ffe08a"],
    ["nabla", "Delta et nabla", pat("gsSig", 20, 20, "#f2f2f2", t2("Δ", 6, 9, 9, "#d63c4f") + t2("∇", 16, 19, 9, "#2f4a86")), "#d63c4f"],
    ["benzene", "Benzène", pat("gsBenz", 20, 22, "#e8f7f3", `<path d="M10,3 L17,7 L17,15 L10,19 L3,15 L3,7Z" fill="none" stroke="#1f6f5f" stroke-width="1.4"/><circle cx="10" cy="11" r="4" fill="none" stroke="#1f6f5f" stroke-width="1.1"/>`), "#1f6f5f"],
    ["sinus", "Sinusoïde", pat("gsSin", 24, 12, "#111827", `<path d="M0,6 Q6,-2 12,6 T24,6" fill="none" stroke="#39e08a" stroke-width="1.8"/>`), "#39e08a"],
    ["atome", "Atome", pat("gsAt", 22, 22, "#5b3aa8", `<g transform="translate(11 11)" fill="none" stroke="#ffd34d" stroke-width="1"><ellipse rx="8" ry="3"/><ellipse rx="8" ry="3" transform="rotate(60)"/><ellipse rx="8" ry="3" transform="rotate(-60)"/></g><circle cx="11" cy="11" r="1.8" fill="#ff8a3c"/>`), "#ffd34d"],
    ["infini", "Infini ∞", pat("gsInf", 18, 14, "#ffffff", t2("∞", 9, 11, 12, "#2f6fd6")), "#2f6fd6"],
    ["erlen", "Erlenmeyer", pat("gsErl", 18, 22, "#fff4e0", `<path d="M7,3 H11 V8 L15,18 H3 L7,8Z" fill="#9ef0ff" stroke="#3b3f4c" stroke-width="1"/><path d="M4.5,15 H13.5 L15,18 H3Z" fill="#ff6fa5"/>`), "#ff8a3c"],
    ["ohm", "Ohm Ω", pat("gsEmc", 18, 18, "#d63c4f", t2("Ω", 9, 13, 11, "#fff")), "#ffffff"],
    ["operations", "Plus, moins, fois", pat("gsDer", 22, 22, "#f2b84b", t2("±", 6, 10, 10, "#3b2a1a") + t2("×", 16, 20, 10, "#3b2a1a")), "#3b2a1a"],
    ["graphe", "Repère et courbe", pat("gsGr", 20, 20, "#ffffff", `<path d="M2,18 H18 M2,18 V2" stroke="#7a8599" stroke-width=".8"/><path d="M2,16 Q8,16 11,9 T18,3" fill="none" stroke="#d63c4f" stroke-width="1.4"/>`), "#7a8599"],
    ["adn", "Double hélice", pat("gsAdn", 16, 24, "#0f6e8c", `<path d="M3,0 Q13,6 3,12 T3,24 M13,0 Q3,6 13,12 T13,24" fill="none" stroke="#9ef0ff" stroke-width="1.3"/><path d="M5,3 H11 M5,9 H11 M5,15 H11 M5,21 H11" stroke="#fff" stroke-width=".8"/>`), "#9ef0ff"],
    ["tableau", "Tableau périodique", pat("gsTab", 20, 20, "#f2f2f2", `<rect x="1" y="1" width="8" height="8" fill="#ffd34d" stroke="#3b3f4c" stroke-width=".6"/><rect x="11" y="11" width="8" height="8" fill="#7fd3ff" stroke="#3b3f4c" stroke-width=".6"/>` + t2("H", 5, 7.5, 6, "#3b3f4c") + t2("O", 15, 17.5, 6, "#3b3f4c")), "#3b3f4c"],
    ["sigma", "Sommes Σ", pat("gsSum", 20, 20, "#1d3557", t2("Σ", 6, 9, 9, "#ffd34d") + t2("Σ", 16, 19, 9, "#7fd3ff")), "#ffd34d"],
    ["racine", "Racines carrées", pat("gsRac", 22, 20, "#ffe1e5", t2("√", 6, 10, 10, "#d63c4f") + t2("√", 17, 19, 10, "#2f4a86")), "#d63c4f"],
    ["onde", "Ondes", pat("gsOnd", 20, 10, "#5b3aa8", `<path d="M0,5 Q5,0 10,5 T20,5" fill="none" stroke="#ff8ad8" stroke-width="1.6"/>`), "#ff8ad8"],
    ["pizzapi", "Pi-zza", pat("gsPiz", 22, 22, "#fff4e0", `<path d="M11,3 L19,18 Q11,21 3,18Z" fill="#f2b84b" stroke="#b5651d" stroke-width="1"/><circle cx="11" cy="13" r="1.8" fill="#d63c4f"/>` + t2("π", 11, 9.5, 5, "#3b2a1a")), "#b5651d"],
    ["fleches", "Vecteurs", pat("gsVec", 20, 20, "#e8f7f3", `<path d="M4,16 L15,5 M10,5 H15 V10" fill="none" stroke="#1f6f5f" stroke-width="1.6"/>`), "#1f6f5f"],
    ["zero", "Zéros et uns", pat("gsBin", 20, 20, "#111827", t2("0", 6, 9, 8, "#39e08a") + t2("1", 16, 19, 8, "#39e08a")), "#39e08a"]
  ];
  SOCKS.forEach(([id, nom, fill, cuff], k) => A("chaussettes", "g-sock-" + id, "Chaussettes « " + nom + " »", 90 + k * 8, 1 + Math.floor(k / 4), sockOf(fill, cuff)));

  // ---------- 5 bis. pantalons de garçon : chaque modèle existe en plusieurs couleurs, regroupées dans la boutique ----------
  const JSH = {
    large: "M-32,4 C-32,60 -31,130 -35,252 Q0,262 31,252 C29,130 30,60 31,4 Q0,10 -32,4Z",
    baggy: "M-34,4 C-40,60 -40,140 -36,222 C-34,240 -30,246 -26,248 Q0,256 24,248 C28,246 32,240 33,222 C35,140 34,60 31,4 Q0,10 -34,4Z",
    droit: "M-31,4 C-31,60 -29,130 -29,252 Q0,258 27,252 C27,130 29,60 30,4 Q0,10 -31,4Z"
  };
  const HIPLB = "M146,336 Q200,348 254,336 C258,346 262,354 261,368 C240,386 214,388 200,396 C186,388 160,386 139,368 C138,354 142,346 146,336Z";
  let PCN = 0;
  const pantG = (g, k, o = {}) => {
    const d = JSH[k], low = o.low !== false, hip = low ? HIPLB : "M149,318 Q200,331 251,318 C257,338 262,352 261,368 C240,386 214,388 200,396 C186,388 160,386 139,368 C138,352 143,338 149,318Z", y0 = low ? 340 : 322;
    const stitch = o.jog ? "" : N(`M152,${y0 + 4} Q200,${y0 + 16} 248,${y0 + 4}`, o.th || "#f3b04a", 1, 'stroke-dasharray="3 3" opacity=".8"');
    const pock = o.jog ? N(`M160,${y0 + 10} Q166,${y0 + 26} 152,${y0 + 32} M240,${y0 + 10} Q234,${y0 + 26} 248,${y0 + 32}`, g.st, 1.6) : N(`M158,${y0 + 6} Q166,${y0 + 22} 151,${y0 + 28} M242,${y0 + 6} Q234,${y0 + 22} 249,${y0 + 28}`, o.th || "#f3b04a", 1.6, 'opacity=".9"') + `<circle cx="200" cy="${y0 + 7}" r="3" fill="#d9b25a" stroke="#8a5a10" stroke-width="1"/>`;
    const belt = o.belt ? `<path d="M${low ? 146 : 149},${y0 - 3} Q200,${y0 + 9} ${low ? 254 : 251},${y0 - 3} L${low ? 255 : 252},${y0 + 4} Q200,${y0 + 16} ${low ? 145 : 148},${y0 + 4}Z" fill="${o.belt}" stroke="${dk(o.belt, .4)}" stroke-width="1.2"/><rect x="193" y="${y0 + 3}" width="14" height="10" rx="2" fill="none" stroke="#e3c46a" stroke-width="2.2"/>` : "";
    const cord = o.jog ? `<path d="M${low ? 146 : 149},${y0 - 3} Q200,${y0 + 9} ${low ? 254 : 251},${y0 - 3} L${low ? 255 : 252},${y0 + 6} Q200,${y0 + 18} ${low ? 145 : 148},${y0 + 6}Z" fill="${dk(g.fill, .12)}" stroke="${g.st}" stroke-width="1.2"/>` + N(`M196,${y0 + 10} l-4,16 M204,${y0 + 10} l4,16`, "#fff", 1.6) : "";
    const yt = low ? 336 : 318, xt = low ? 146 : 149, cid = "gpc" + (++PCN), sh2 = `<path d="${d}" fill="url(#gLimb)"/>`, hp = `<clipPath id="${cid}"><path d="${hip}"/></clipPath><path d="${hip}" fill="${g.fill}"/><g clip-path="url(#${cid})"><g transform="translate(171 300) rotate(2.5) scale(1 1.3)">${sh2}</g><g transform="matrix(-1 0 0 1 400 0)"><g transform="translate(171 300) rotate(2.5) scale(1 1.3)">${sh2}</g></g></g>` + N(`M${xt},${yt} Q200,${yt + 12} ${400 - xt},${yt} M${xt},${yt} C${xt - 4},${yt + 10} 139,${yt + 14} 139,358 M${400 - xt},${yt} C${404 - xt},${yt + 10} 261,${yt + 14} 261,358`, g.st, 2) + N(`M200,${y0 + 8} V392`, g.st, 1.4, 'opacity=".6"');
    const side = o.stripe ? N(o.stripeD || "M-30,8 C-31,80 -32,160 -34,246", o.stripe, 3.4) : "";
    const hem = k === "baggy" ? `<path d="M-27,240 Q0,250 25,240 V250 Q0,259 -27,250Z" fill="${o.jog ? dk(g.fill, .12) : lt(g.st, .25)}" stroke="${g.st}" stroke-width="1.5"/>` : N(k === "large" ? "M-33,244 Q0,253 30,244" : "M-28,245 Q0,251 26,245", o.th || "#f3b04a", 1, 'stroke-dasharray="3 3" opacity=".7"');
    const pli = `<path d="${d}" fill="url(#gLimb)"/>` + N("M-8,16 Q-12,130 -10,244", g.st, 1.4, 'opacity=".35"');
    return { s: "bas", l: 4, f: hp + pock + stitch + belt + cord, b: hp + stitch + belt + cord + P(`M160,${y0 + 12} h26 v22 q-13,7 -26,0Z M214,${y0 + 12} h26 v22 q-13,7 -26,0Z`, g.fill, g.st, 1.5), leg: P(d, g.fill, g.st, 2) + pli + side + hem + (o.deco || "") };
  };
  const DEN = { brut: ["brut", "#2c4170", "#18233f"], bleu: ["bleu", "#4a6fa5", "#2a4a7a"], delave: ["délavé", "#9fbde2", "#5f86bd"], noir: ["noir", "#3a3744", "#1d1b24"], gris: ["gris", "#8a8f99", "#4f535c"], ecru: ["écru", "#efe6d2", "#a89470"] };
  const grp = (id, uni, col) => { const i = X.items.find(x => x.id === "w-bas-" + id); if (i) { i.uni = uni; i.col = col; } };
  const model = (pre, nom, prix, lvl, k, cols, o = {}) => cols.forEach(c => { const [cn, fill, st] = DEN[c] || c; A("bas", `${pre}-${c[0] === "#" ? cn : c}`.replace(/[^\w-]/g, ""), `${nom} ${cn}`, prix, lvl, pantG({ fill, st }, k, o)); grp(`${pre}-${c[0] === "#" ? cn : c}`.replace(/[^\w-]/g, ""), nom, fill); });
  model("g-jlb", "Jean large taille basse", 260, 2, "large", ["brut", "bleu", "delave", "noir", "gris", "ecru"], { belt: "#3b2a1a" });
  model("g-jbg", "Jean baggy taille basse", 280, 2, "baggy", ["brut", "bleu", "delave", "noir", "gris"]);
  model("g-jdr", "Jean droit", 220, 1, "droit", ["brut", "bleu", "delave", "noir", "gris"], { low: false, belt: "#5a3a22" });
  // trous du jean déchiré
  const trous = `<ellipse cx="-4" cy="112" rx="15" ry="7" fill="#f6dcc8" stroke="#e9eef7" stroke-width="2"/><path d="M-17,110 H9 M-16,115 H8" stroke="#fff" stroke-width="1.4"/><ellipse cx="2" cy="172" rx="11" ry="5" fill="#f6dcc8" stroke="#e9eef7" stroke-width="2"/>`;
  model("g-jdc", "Jean déchiré taille basse", 300, 3, "large", ["bleu", "delave", "noir"], { deco: trous });
  // motifs brodés (au point de couture, symétriques pour la jambe droite)
  const bro = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="2 2" opacity=".6"/>`;
  const etoile = (x, y, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + "," + (y + rr * Math.sin(a)).toFixed(1) + " "; } return d + "Z"; };
  const MOT = {
    etoiles: ["étoiles", bro(etoile(-12, 70, 9) + etoile(8, 130, 11) + etoile(-8, 196, 8), "#ffd34d")],
    flammes: ["flammes", bro("M-14,236 C-24,212 -10,200 -12,180 C-2,192 0,206 -4,214 C2,206 6,196 4,184 C16,200 18,222 8,236Z M-6,236 C-10,224 -4,218 -2,210 C4,220 4,230 0,236Z", "#ff6a3c") + bro("M-10,236 C-12,230 -8,226 -6,222", "#ffd34d")],
    eclairs: ["éclairs", bro("M4,60 L-10,92 L0,92 L-8,122 L12,84 L2,84 L10,60Z M6,160 L-6,186 L2,186 L-4,210 L12,180 L4,180 L10,160Z", "#ffd34d")],
    pi: ["π", bro("M-14,90 H14 M-8,90 C-8,104 -10,114 -14,120 M6,90 C6,104 7,114 12,120 M-12,176 H12 M-7,176 C-7,188 -9,196 -12,200 M5,176 C5,188 6,196 10,200", "#ffffff")],
    atomes: ["atomes", `<g transform="translate(-2 110)">${bro("M-14,0 A14,5 0 1 0 14,0 A14,5 0 1 0 -14,0", "#7fd3ff")}<g transform="rotate(60)">${bro("M-14,0 A14,5 0 1 0 14,0 A14,5 0 1 0 -14,0", "#7fd3ff")}</g><g transform="rotate(-60)">${bro("M-14,0 A14,5 0 1 0 14,0 A14,5 0 1 0 -14,0", "#7fd3ff")}</g><circle r="3" fill="#ff6fa5"/></g>`],
    ondes: ["ondes", bro("M-22,80 Q-14,70 -6,80 T10,80 T26,80 M-22,100 Q-14,90 -6,100 T10,100 T26,100 M-22,190 Q-14,180 -6,190 T10,190 T26,190", "#39e08a")],
    croix: ["croix", bro("M-6,60 V84 M-14,68 H2 M4,150 V178 M-5,160 H13 M-10,212 V228 M-16,218 H-4", "#ffffff")]
  };
  for (const [k, [nm, deco]] of Object.entries(MOT)) model("g-jbr" + k, "Jean brodé " + nm, 320, 3, "large", ["brut", "delave", "noir"], { deco, belt: "#2a2230" });
  model("g-cargo", "Cargo taille basse", 280, 2, "baggy", [["kaki", "#7d8455", "#454a2c"], ["noir", "#3a3744", "#1d1b24"], ["beige", "#cdb48a", "#8a7350"], ["gris", "#8a8f99", "#4f535c"]], { th: "#e9e0c8", deco: `<rect x="-34" y="92" width="24" height="34" rx="4" fill="rgba(0,0,0,.08)" stroke="rgba(0,0,0,.35)" stroke-width="1.6"/><path d="M-34,102 H-10" stroke="rgba(0,0,0,.35)" stroke-width="1.6"/>` });
  model("g-jog", "Jogging large", 240, 1, "baggy", [["gris", "#a7abb3", "#5f636b"], ["noir", "#2f2d36", "#141318"], ["marine", "#243a66", "#121f3c"], ["bordeaux", "#7a2234", "#45121d"], ["vert", "#2f5d46", "#173226"]], { jog: true, stripe: "#ffffff" });
  model("g-chino", "Chino", 220, 1, "droit", [["beige", "#d9c39a", "#9a8560"], ["marine", "#2a3f68", "#16233f"], ["olive", "#6f7445", "#3d4025"], ["noir", "#34323c", "#18171c"]], { low: false, th: "rgba(0,0,0,.25)", belt: "#3b2a1a" });
  [["ylarge", "#4a6fa5"], ["ylargeb", "#37507f"], ["ylarged", "#a5c4e8"], ["ylargen", "#3f3b4a"], ["ylargee", "#f3e9d5"]].forEach(([k, c]) => grp(k, "Jean large", c));
  // tous les autres bas : même ombrage que les jambes sur le bassin, pour qu'on ne voie plus la démarcation en V
  { const PEL = X.kit.PEL, sh2 = `<path d="${JSH.large}" fill="url(#gLimb)"/>`, ov = `<clipPath id="gpcK"><path d="${PEL}"/></clipPath><g clip-path="url(#gpcK)"><g transform="translate(171 300) rotate(2.5) scale(1 1.3)">${sh2}</g><g transform="matrix(-1 0 0 1 400 0)"><g transform="translate(171 300) rotate(2.5) scale(1 1.3)">${sh2}</g></g></g>`, head = `<path d="${PEL}" fill="`;
    X.items.forEach(i => { if (i.cat === "bas" && typeof i.f === "string" && i.f.startsWith(head)) { const e = i.f.indexOf("/>") + 2; i.f = i.f.slice(0, e) + ov + i.f.slice(e).replace("M194,393 L200,396 L206,393", ""); } }); }
  // ---------- t-shirts et débardeurs : longueur garçon (jusqu'à la ceinture du boxer) ----------
  const LONG = str => typeof str === "string" ? str.replace(/C(\d+),(\d+) (\d+),(\d+) 24[67],(28\d) Q200,(\d+) 15[34],\5/g, (m, a, b, c, d, y) => `C${a},${b} 249,${+y + 8} 249,${+y + 30} Q200,${+y + 42} 151,${+y + 30}`) : str;
  X.items.forEach(i => { if (i.cat === "haut" && /^(T-shirt|Débardeur|Maillot)/.test(i.name)) { i.f = LONG(i.f); i.b = LONG(i.b); } });
  // ---------- 6. index, vignettes, motifs ----------
  for (const k in X.byId) delete X.byId[k]; X.items.forEach(i => X.byId[i.id] = i);
  X.CATS.short = ["Boxers", "bassin"]; X.CATS.dshort = ["Dessins boxer", "bassin"]; X.CATS.haut = ["T-shirts et maillots", "thorax"];
  const vb0 = X.vb; X.vb = i => i && i.cat === "chaussettes" ? "112 470 176 160" : vb0(i);
  X.DEFS += EX.join("");
  X.total = X.items.reduce((s, i) => s + i.price, 0);

  // ---------- 7. coiffures de garçon (cadeaux) ----------
  const HAIR_NEW = CORPS.BOY_HAIRS.filter(k => !["rideau", "afro", "spiky", "mohawk"].includes(k)).map((k, j) => [k === "milong" ? "hair-surfeur" : k === "champi" ? "hair-bol" : "hair-" + k, CORPS.HAIR_NAMES[k], k, 60 + (j % 6) * 10]);
  G.REWARDS.forEach(r => { if (r.cat === "coiffure" && CORPS.HAIR_NAMES[r.v]) r.name = CORPS.HAIR_NAMES[r.v]; });
  const keep = new Set(["hair-afro", "hair-spiky", "hair-mohawk"]);
  const oldHair = G.REWARDS.filter(r => r.cat === "coiffure" && !keep.has(r.id)).map(r => r.id);
  for (let i = G.REWARDS.length - 1; i >= 0; i--) if (G.REWARDS[i].cat === "coiffure" && !keep.has(G.REWARDS[i].id)) G.REWARDS.splice(i, 1);
  G.REWARDS.unshift(...HAIR_NEW.map(([id, name, v, price]) => ({ id, cat: "coiffure", name, v, price })));
  for (const k in G.byId) delete G.byId[k]; G.REWARDS.forEach(r => G.byId[r.id] = r);

  // ---------- le tableau spécial : la photo des 19 ans ----------
  G.TAB["art-19-ans"] = { id: "art-19-ans", name: "Les 19 ans", by: "Photo de famille", y: 2026, pack: null, ratio: 600 / 1329, file: "", lic: "", credit: "", img: "tableau-19-ans.jpg" };
  window.GARCON = {
    // vêtements retirés que l'on possédait : on rend l'XP dépensé
    refund: got => removed.filter(i => got.includes(i.id)).reduce((s, i) => s + (i.price || 0), 0),
    // anciennes coiffures gagnées : échangées une pour une contre des coiffures de garçon
    migrHair: got => { const L = got.filter(id => !oldHair.includes(id)), n = got.length - L.length; HAIR_NEW.map(h => h[0]).filter(id => !L.includes(id)).slice(0, n).forEach(id => L.push(id)); return L; }
  };
})();
