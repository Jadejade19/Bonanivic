"use strict";
// ============================================================================
//  ACCESSOIRES DE GARÇON : les accessoires trop « fille » (vernis, barrettes,
//  jupes, dentelle, perles…) sont remplacés À LA MÊME PLACE (même identifiant,
//  même zone, même palier de 5 %) par des accessoires de garçon, souvent sur le
//  thème maths / physique / chimie / sport. Ce que tu avais gagné est gardé :
//  tu as simplement la nouvelle version. Chargé juste après accessoires-art.js.
// ============================================================================
(function () {
  const B = CORPS.ACC_BY; if (!B) return;
  const { mix, armSeg, legSeg } = CORPS, { P, N, C, E, R, star, bolt, spark } = CORPS.brush;
  const KEEP = ["z", "name", "ico", "id", "vb", "back"];
  // ---------- outils ----------
  const lum = h => { h = h.replace("#", ""); if (h.length === 3) h = [...h].map(c => c + c).join(""); const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255); return .3 * r + .59 * g + .11 * b; };
  const rc = (s, t) => String(s).replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, h => { const L = lum(h); return L > .55 ? mix(t, "#ffffff", Math.min(.92, (L - .55) * 2)) : mix(t, "#15131d", Math.min(.8, (.55 - L) * 1.3)); });
  const parts = id => Object.fromEntries(Object.entries(B[id]).filter(([k]) => !KEEP.includes(k)));
  const clone = (id, col) => { const o = parts(id); for (const k in o) if (typeof o[k] === "string" && k !== "s") o[k] = col ? rc(o[k], col) : o[k]; return o; };
  const T = (x, y, s, z, c, w = 900) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="middle" font-family="Nunito,sans-serif">${s}</text>`;
  const band = (y0, y1, c, st, deco = "", leg = 0) => P(leg ? legSeg(y0, y1, 2.4, 2, 2) : armSeg(y0, y1, 2.2, 2, 2), c, st, 1.7) + deco;
  const ink = "#2b3a55";
  const tatA = (y, g, z = 16) => T(-2, y, g, z, ink);           // tatouage sur le bras (dessiné sur un seul bras)
  const tatL = (y, g, z = 20) => T(0, y, g, z, ink);
  const flask = (x, y, k, liq) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5,-22 H5 V-8 L16,14 Q18,20 12,20 H-12 Q-18,20 -16,14 L-5,-8Z" fill="#e8fbff" stroke="#3b5a6a" stroke-width="2"/><path d="M-12,8 H12 L16,14 Q18,20 12,20 H-12 Q-18,20 -16,14Z" fill="${liq}"/><rect x="-7" y="-26" width="14" height="5" rx="2" fill="#8a5a30"/><circle cx="-3" cy="12" r="2" fill="#fff" opacity=".7"/><circle cx="5" cy="5" r="1.4" fill="#fff" opacity=".7"/></g>`;
  const held = (s, rot = -14) => `<g transform="rotate(${rot} 0 205)">${s}</g>`;
  // ---------- les remplacements ----------
  const NEW = {
    // tête
    "tete-3": ["Lunettes de labo", "🥽", "yeux", 5, () => ({ head: P("M146,94 Q146,86 156,86 H244 Q254,86 254,94 V110 Q254,118 244,118 H214 Q206,118 204,110 Q200,104 196,110 Q194,118 186,118 H156 Q146,118 146,110Z", "#d9f6ff", "#3b6a8a", 2.2, 'fill-opacity=".55"') + N("M146,100 H138 M254,100 H262", "#2f3a4a", 4) + N("M156,92 L170,92", "#fff", 2.4) })],
    "tete-4": ["Bandeau de sport", "🎽", "chapeau", 6, () => ({ head: P("M143,66 Q200,40 257,66 L256,80 Q200,56 144,80Z", "#e5484d", "#9a2a34", 1.8) + N("M146,72 Q200,48 254,72", "#fff", 2.2), headB: P("M143,70 Q200,84 257,70 L256,84 Q200,98 144,84Z", "#e5484d", "#9a2a34", 1.8) })],
    "tete-8": ["Bandana", "🏴‍☠️", "chapeau", 6, () => ({ head: P("M144,64 C144,20 172,4 200,4 C228,4 256,20 256,64 Q200,44 144,64Z", "#2f4a86", "#1d2f5a", 1.8) + [[170, 24], [200, 16], [230, 24], [184, 44], [216, 44]].map(([x, y]) => C(x, y, 2.6, "#fff")).join(""), headB: P("M144,66 C144,20 172,4 200,4 C228,4 256,20 256,66 Q200,82 144,66Z", "#2f4a86", "#1d2f5a", 1.8) + P("M196,80 L184,110 L198,104 L204,112 L210,80Z", "#2f4a86", "#1d2f5a", 1.6) })],
    "tete-9": ["Lampe frontale", "🔦", "chapeau", 6, () => ({ head: P("M143,64 Q200,42 257,64 L256,74 Q200,52 144,74Z", "#2f2b3a", "#15131d", 1.6) + R(186, 44, 28, 18, 5, "#ffd34d", "#8a6a1a") + C(200, 53, 6, "#fffbe0", "#c9a01c") + `<path d="M200,40 L186,6 L214,6Z" fill="#fff7b0" opacity=".45"/>`, headB: P("M143,68 Q200,82 257,68 L256,78 Q200,92 144,78Z", "#2f2b3a", "#15131d", 1.6) })],
    "tete-10": ["Casque de chantier", "⛑️", "chapeau", 7, () => ({ head: P("M140,62 C138,14 170,-6 200,-6 C230,-6 262,14 260,62Z", "#ffc61a", "#a87a00", 2) + P("M130,62 H270 Q272,72 262,72 H138 Q128,72 130,62Z", "#ffd84d", "#a87a00", 1.8) + N("M200,-4 V56 M178,0 V54 M222,0 V54", "#e0a800", 2.4), headB: P("M140,64 C138,14 170,-6 200,-6 C230,-6 262,14 260,64Z", "#ffc61a", "#a87a00", 2) + P("M130,64 H270 Q272,74 262,74 H138 Q128,74 130,64Z", "#ffd84d", "#a87a00", 1.8) })],
    "tete-11": ["Clou d'oreille", "💎", "oreilles", 5, () => ({ head: C(141, 108, 3.4, "#2f2b3a", "#000", 1) + C(259, 108, 3.4, "#2f2b3a", "#000", 1) + C(140, 107, 1, "#fff") + C(258, 107, 1, "#fff") })],
    "tete-14": ["Casque de vélo", "🚴", "chapeau", 7, () => ({ head: P("M138,66 C134,12 170,-10 200,-10 C230,-10 266,12 262,66 Q200,48 138,66Z", "#2f9a6f", "#1a5a40", 2) + N("M160,8 L170,52 M184,-4 L188,50 M216,-4 L212,50 M240,8 L230,52", "#bff5dc", 4) + N("M146,68 L150,110 M254,68 L250,110", "#2f2b3a", 2.4), headB: P("M138,68 C134,12 170,-10 200,-10 C230,-10 266,12 262,68 Q200,84 138,68Z", "#2f9a6f", "#1a5a40", 2) + N("M170,0 L172,70 M200,-8 V76 M230,0 L228,70", "#bff5dc", 4) })],
    "tete-17": ["Chapeau de magicien", "🎩", null, null, () => clone("tete-17", "#3b3f8a")],
    "tete-18": ["Taches de rousseur", "🟠", null, null, () => ({ head: [[164, 118], [170, 124], [158, 124], [176, 116], [236, 118], [230, 124], [242, 124], [224, 116]].map(([x, y]) => C(x, y, 1.8, "#c9814f")).join("") })],
    "tete-19": ["Casque de réalité virtuelle", "🥽", "yeux", 8, () => ({ head: R(142, 84, 116, 36, 12, "#2f2b3a", "#15131d") + R(150, 90, 100, 24, 8, "#5b6ee1", "#2f3a8a") + N("M158,96 L176,96", "#b9c4ff", 3) + N("M142,98 H134 M258,98 H266", "#2f2b3a", 6) })],
    // cou
    "cou-1": ["Sifflet d'arbitre", "📣", "collier", 4, () => ({ f: N("M182,166 Q200,226 218,166", "#2f2b3a", 2.4) + R(192, 218, 20, 10, 4, "#c9d3e2", "#5a6b7f") + C(196, 223, 2, "#5a6b7f"), b: N("M184,166 Q200,172 216,166", "#2f2b3a", 2.4) })],
    "cou-3": ["Collier de chien de garde", "🔩", null, null, () => clone("cou-3", "#2f2b3a")],
    "cou-4": ["Plaque militaire", "🏷️", "collier", 5, () => ({ f: N("M182,166 Q200,214 218,166", "#9aa4b5", 1.6, 'stroke-dasharray="1.5 1.5"') + R(193, 206, 14, 20, 4, "#d6dde8", "#6b7690") + N("M196,212 H204 M196,216 H204 M196,220 H202", "#6b7690", 1.2), b: N("M184,166 Q200,172 216,166", "#9aa4b5", 1.6) })],
    "cou-13": ["Pendentif atome", "⚛️", "collier", 6, () => ({ f: N("M182,166 Q200,210 218,166", "#2f2b3a", 1.8) + `<g transform="translate(200 214)" fill="none" stroke="#5b6ee1" stroke-width="1.6"><ellipse rx="10" ry="4"/><ellipse rx="10" ry="4" transform="rotate(60)"/><ellipse rx="10" ry="4" transform="rotate(-60)"/></g>` + C(200, 214, 2.4, "#e0703a"), b: N("M184,166 Q200,172 216,166", "#2f2b3a", 1.8) })],
    "cou-14": ["Col de chemise", "👔", "echarpe", 6, () => ({ f: P("M180,150 L200,176 L188,186 L176,168Z", "#ffffff", "#9aa4b5", 1.6) + P("M220,150 L200,176 L212,186 L224,168Z", "#ffffff", "#9aa4b5", 1.6), b: P("M180,150 Q200,160 220,150 L222,168 Q200,176 178,168Z", "#ffffff", "#9aa4b5", 1.6) })],
    "cou-16": ["Casque audio autour du cou", "🎧", "collier", 6, () => ({ f: N("M176,170 Q200,196 224,170", "#2f2b3a", 5) + E(174, 172, 9, 12, "#e5484d", "#7a1f2a") + E(226, 172, 9, 12, "#e5484d", "#7a1f2a"), b: N("M176,166 Q200,176 224,166", "#2f2b3a", 5) })],
    "cou-20": ["Chaîne en argent", "⛓️", "collier", 9, () => clone("cou-19", "#9aa4b5")],
    // épaule
    "epaule-5": ["Tatouage ancre", "⚓", "epaule-peau", 3, () => ({ single: true, arm: T(-2, 18, "⚓", 18, ink) })],
    "epaule-6": ["Tatouage π", "π", "epaule-peau", 3, () => ({ single: true, arm: tatA(18, "π", 22) })],
    "epaule-7": ["Épaulière de rugby", "🏉", "manche", 5, () => ({ arm: band(-6, 26, "#2f4a86", "#1d2f5a", N("M-18,6 Q0,12 16,6", "#ffd34d", 3)) })],
    "epaule-8": ["Épaulière de hockey", "🏒", "manche", 5, () => ({ arm: band(-6, 26, "#e5484d", "#7a1f2a", N("M-18,6 Q0,12 16,6 M-18,14 Q0,20 16,14", "#fff", 2.6)) })],
    "epaule-9": ["Épaulière de chevalier", "🛡️", null, null, () => clone("epaule-9")],
    "epaule-10": ["Galons de capitaine", "🎖️", "epaule", 6, () => ({ arm: band(-4, 10, "#1d2f5a", "#0f1a3a", N("M-16,0 Q0,5 14,0 M-16,5 Q0,10 14,5", "#ffd34d", 2)) })],
    "epaule-14": ["Manches de tee-shirt de sport", "👕", "manche", 6, () => ({ arm: band(-4, 40, "#2f9a6f", "#1a5a40", N("M-21,34 Q0,42 18,34", "#fff", 3)) })],
    "epaule-15": ["Épaulières de football américain", "🏈", "epaule", 8, () => ({ arm: P("M-26,-8 Q-2,-30 24,-6 Q26,14 20,22 Q-2,12 -24,22 Q-30,8 -26,-8Z", "#ffffff", "#5a6b7f", 2) + N("M-22,4 Q0,-6 20,4", "#e5484d", 4) })],
    "epaule-16": ["Tatouage éclair", "⚡", "epaule-peau", 4, () => ({ single: true, arm: P("M2,4 L-8,20 L0,20 L-4,34 L10,14 L2,14 L6,4Z", "none", ink, 1.8) })],
    "epaule-20": ["Épaulettes de pilote", "✈️", "epaule", 9, () => ({ arm: band(-4, 12, "#1d2f5a", "#0f1a3a", N("M-14,2 Q0,6 12,2", "url(#gGold)", 2.4) + star(0, 4, 3.2, "#ffd34d")) })],
    // thorax
    "thorax-9": ["Sweat gris chiné", "👕", null, null, () => clone("thorax-9", "#8a93a3")],
    "thorax-10": ["Badge atome", "⚛️", "broche", 6, () => ({ f: C(226, 214, 11, "#ffffff", "#5b6ee1", 1.6) + `<g transform="translate(226 214)" fill="none" stroke="#5b6ee1" stroke-width="1.2"><ellipse rx="8" ry="3"/><ellipse rx="8" ry="3" transform="rotate(60)"/><ellipse rx="8" ry="3" transform="rotate(-60)"/></g>` + C(226, 214, 1.8, "#e0703a") })],
    "thorax-11": ["Badge « Futur ingénieur »", "🎓", "broche", 8, () => ({ f: R(208, 204, 40, 22, 5, "#fff", "#2f4a86", 1.5) + R(208, 204, 40, 8, 4, "#2f4a86", "#2f4a86", 1) + T(228, 218.5, "FUTUR", 5.5, "#2f4a86") + T(228, 224, "INGÉNIEUR", 4.4, "#2f4a86") })],
    "thorax-12": ["Emblème de super-héros", "🦸", null, null, () => clone("thorax-12")],
    "thorax-13": ["Badge E = mc²", "💡", "broche", 7, () => ({ f: C(226, 214, 12, "#ffd34d", "#a87a00", 1.6) + T(226, 217.5, "E=mc²", 6.5, "#3b2a1a") })],
    "thorax-14": ["Maillot de cycliste", "🚴", null, null, () => clone("thorax-1", "#ffcc00")],
    "thorax-17": ["Chemise de bûcheron", "🪓", null, null, () => clone("thorax-4", "#2f9a6f")],
    "thorax-20": ["Gilet de sauvetage", "🦺", null, null, () => clone("thorax-1", "#ff7a1a")],
    // bras
    "bras-2": ["Tatouage ∑", "Σ", "bras-peau", 3, () => ({ single: true, arm: tatA(60, "Σ", 20) })],
    "bras-3": ["Tatouage tribal", "〰️", "bras-peau", 3, () => ({ arm: N("M-18,40 Q-8,48 0,42 Q8,36 16,44 M-17,52 Q-8,60 0,54 Q8,48 16,56", ink, 2.6) })],
    "bras-7": ["Manchon de compression", "🏀", "bras", 6, () => ({ arm: band(30, 170, "#2f2b3a", "#15131d", N("M-19,36 Q0,42 17,36", "#e5484d", 2.4)) })],
    "bras-8": ["Brassard de sport", "🏃", "bras", 5, () => ({ arm: band(40, 60, "#2f4a86", "#1d2f5a", R(-10, 44, 18, 12, 2, "#c9e4ff", "#2f4a86", 1)) })],
    "bras-11": ["Brassard d'arbitre", "🟨", "bras", 5, () => ({ arm: band(38, 56, "#ffd34d", "#a87a00", T(-2, 51, "ARBITRE", 5, "#3b2a1a")) })],
    "bras-15": ["Bracelets éponge", "🎾", "bras", 5, () => ({ arm: band(56, 70, "#ffffff", "#9aa4b5", N("M-19,63 Q0,69 17,63", "#2f9a6f", 2.2)) })],
    "bras-18": ["Brassard d'acier", "🛡️", null, null, () => clone("bras-18", "#9aa4b5")],
    "bras-20": ["Bras de champion", "💪", null, null, () => clone("bras-20")],
    // coude
    "coude-8": ["Pansement bleu étoilé", "🩹", null, null, () => clone("coude-8", "#5f9df0")],
    "coude-9": ["Coudière de BMX", "🚲", null, null, () => clone("coude-2", "#e5484d")],
    "coude-11": ["Coudière de roller", "🛼", null, null, () => clone("coude-6", "#2f4a86")],
    "coude-12": ["Coudière en néoprène", "🖤", null, null, () => clone("coude-3", "#2f2b3a")],
    "coude-13": ["Coudière de chevalier", "🛡️", null, null, () => clone("coude-13")],
    // abdomen
    "abdomen-2": ["Tatouage ∫ sur le ventre", "∫", "nombril", 4, () => ({ f: T(214, 300, "∫", 22, ink, 700) })],
    "abdomen-4": ["Ceinture de karaté marron", "🥋", "taille", 6, () => ({ f: P("M150,300 Q200,312 250,300 L250,312 Q200,324 150,312Z", "#7a4a2a", "#4a2a14", 1.6) + P("M196,306 L186,336 L194,336 L200,314 L206,336 L214,336 L204,306Z", "#7a4a2a", "#4a2a14", 1.4), b: P("M150,300 Q200,312 250,300 L250,312 Q200,324 150,312Z", "#7a4a2a", "#4a2a14", 1.6) })],
    "abdomen-5": ["Ceinture militaire", "🎖️", "ceinture", 6, () => ({ f: P("M150.5,310 Q200,320 249.5,310 L250.5,322 Q200,332 149.5,322Z", "#5f6b3a", "#3a4422", 1.8) + R(191, 313, 18, 14, 2, "#c9d3e2", "#5a6b7f"), b: P("M150.5,310 Q200,320 249.5,310 L250.5,322 Q200,332 149.5,322Z", "#5f6b3a", "#3a4422", 1.8) })],
    "abdomen-7": ["Ceinture de soutien lombaire", "🏋️", null, null, () => clone("abdomen-8", "#2f2b3a")],
    "abdomen-10": ["Ceinture de cow-boy", "🤠", null, null, () => clone("abdomen-10")],
    "abdomen-11": ["Ceinture d'haltérophile", "🏋️", "taille", 7, () => ({ f: P("M150,290 Q200,302 250,290 L250,318 Q200,330 150,318Z", "#2f2b3a", "#15131d", 1.8) + R(186, 300, 28, 18, 3, "#e5484d", "#7a1f2a") + T(200, 313, "MAX", 8, "#fff"), b: P("M150,290 Q200,302 250,290 L250,318 Q200,330 150,318Z", "#2f2b3a", "#15131d", 1.8) })],
    "abdomen-12": ["Tatouage soleil", "☀️", null, null, () => clone("abdomen-12", "#2b3a55")],
    "abdomen-14": ["Ceinture de judo noire", "🥋", null, null, () => clone("abdomen-6")],
    "abdomen-15": ["Ceinture porte-outils", "🔧", null, null, () => clone("abdomen-13", "#5f6b3a")],
    "abdomen-17": ["Tatouage atome", "⚛️", "nombril", 5, () => ({ f: `<g transform="translate(200 280)" fill="none" stroke="${ink}" stroke-width="1.6"><ellipse rx="16" ry="6"/><ellipse rx="16" ry="6" transform="rotate(60)"/><ellipse rx="16" ry="6" transform="rotate(-60)"/></g>` + C(200, 280, 3, ink) })],
    // avant-bras
    "avantbras-5": ["Bracelet en cuir tressé", "🟤", null, null, () => clone("avantbras-7", "#7a4a2a")],
    "avantbras-6": ["Bracelets en corde", "🪢", null, null, () => clone("avantbras-1", "#8a5a30")],
    "avantbras-13": ["Tatouage formule", "✍️", "avbras-peau", 4, () => ({ single: true, arm: T(-2, 138, "∇·B=0", 8, ink) })],
    "avantbras-15": ["Élastique noir", "⚫", "poignet", 3, () => ({ arm: band(150, 157, "#2f2b3a", "#15131d") })],
    "avantbras-17": ["Protège-poignets de gardien", "🧤", null, null, () => clone("avantbras-10", "#2f9a6f")],
    "avantbras-19": ["Bracelet en acier", "⌚", null, null, () => clone("avantbras-4", "#9aa4b5")],
    "avantbras-20": ["Gantelets de chevalier", "🛡️", null, null, () => clone("avantbras-20")],
    // dos
    "dos-4": ["Planche de skate", "🛹", "dos", 7, () => ({ f: "", overB: `<g transform="rotate(-12 200 260)"><rect x="176" y="186" width="48" height="150" rx="24" fill="#2f4a86" stroke="#15131d" stroke-width="2"/>${T(200, 266, "π", 30, "#ffd34d")}</g>` })],
    "dos-5": ["Ailes de dragon bleu", "🐉", null, null, () => clone("dos-15", "#2f6fd6")],
    "dos-7": ["Tatouage ∫ dans le dos", "∫", "dos-peau", 3, () => ({ b: T(200, 290, "∫", 90, ink, 400) })],
    "dos-20": ["Jetpack doré", "🚀", null, null, () => clone("dos-13", "#e0a800")],
    // main
    "main-1": ["Fiole de chimie", "🧪", "tenu", 6, () => ({ single: true, held: held(flask(0, 222, 1.1, "#5fd38a"), -10) })],
    "main-2": ["Calculatrice", "🧮", "tenu", 6, () => ({ single: true, held: held(R(-16, 196, 32, 48, 5, "#2f2b3a", "#15131d") + R(-11, 201, 22, 10, 2, "#bfe0b0", "#5a6b4a", 1) + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => R(-11 + c * 8, 216 + r * 6.5, 6, 4.5, 1, r === 3 && c === 2 ? "#e5484d" : "#8a93a3", "#2f2b3a", .6)).join("")).join("")) })],
    "main-3": ["Ballon de basket", "🏀", "tenu", 7, () => ({ single: true, held: held(C(0, 236, 22, "#e8833a", "#8a3f10", 2) + N("M-22,236 H22 M0,214 V258 M-15,220 Q0,236 -15,252 M15,220 Q0,236 15,252", "#5a2a0a", 1.6), -6) })],
    "main-4": ["Ballon de foot", "⚽", "tenu", 7, () => ({ single: true, held: held(C(0, 236, 21, "#ffffff", "#2f2b3a", 2) + P("M0,228 L7,233 L4,241 L-4,241 L-7,233Z", "#2f2b3a", "#2f2b3a", 1) + N("M0,228 V216 M7,233 L19,229 M4,241 L11,252 M-4,241 L-11,252 M-7,233 L-19,229", "#2f2b3a", 1.4), -6) })],
    "main-6": ["Chevalière noire", "💍", null, null, () => clone("main-14", "#2f2b3a")],
    "main-7": ["Tatouage équerre", "📐", "main-peau", 3, () => ({ single: true, arm: P("M-6,186 L-6,206 L10,206Z", "none", ink, 1.6) })],
    "main-13": ["Gants de gardien de but", "🧤", null, null, () => clone("main-10", "#2f9a6f")],
    "main-16": ["Manette de jeu", "🎮", "tenu", 7, () => ({ single: true, held: held(P("M-26,214 Q-26,202 -14,202 H14 Q26,202 26,214 L30,238 Q32,248 22,246 L12,232 H-12 L-22,246 Q-32,248 -30,238Z", "#2f2b3a", "#15131d", 2) + N("M-16,216 H-8 M-12,212 V220", "#fff", 2.2) + C(12, 214, 2.6, "#e5484d") + C(18, 220, 2.6, "#5fd38a")) })],
    "main-18": ["Raquette de tennis", "🎾", "tenu", 7, () => ({ single: true, held: held(N("M0,240 V196", "#2f2b3a", 5) + E(0, 168, 20, 28, "none", "#e5484d") + E(0, 168, 18, 26, "url(#pStripeV)", "#e5484d", 'fill-opacity=".25"') + C(14, 200, 6, "#d8f25a", "#8aa01c"), -20) })],
    "main-19": ["Drapeau à damier", "🏁", "tenu", 7, () => ({ single: true, held: held(N("M0,240 V140", "#5a6b7f", 4) + `<rect x="2" y="140" width="40" height="28" fill="url(#gsDam)" stroke="#2f2b3a" stroke-width="1.6"/>`, -24) })],
    // bassin
    "bassin-2": ["Short de bain requins", "🦈", null, null, () => clone("bassin-1", "#2f9adf")],
    "bassin-3": ["Short de boxe doré", "🥊", null, null, () => clone("bassin-1", "#e0a800")],
    "bassin-7": ["Short cargo kaki", "🪖", null, null, () => clone("bassin-6", "#6b7a3a")],
    "bassin-8": ["Short de surf", "🏄", null, null, () => clone("bassin-11", "#1fb5a8")],
    "bassin-9": ["Kilt écossais", "🏴", null, null, () => clone("bassin-9")],
    "bassin-12": ["Short de judo", "🥋", null, null, () => clone("bassin-13", "#e8e8f0")],
    "bassin-14": ["Short galaxie", "🌌", null, null, () => clone("bassin-1", "#3b2a78")],
    "bassin-17": ["Queue de dragon", "🐉", null, null, () => clone("bassin-15", "#2f9a6f")],
    "bassin-18": ["Bermuda hawaïen", "🌺", null, null, () => clone("bassin-18", "#2f6fd6")],
    "bassin-19": ["Short royal", "👑", null, null, () => clone("bassin-1", "#6b2d8f")],
    "bassin-20": ["Jogging gris", "👖", null, null, () => clone("bassin-13", "#8a93a3")],
    // cuisse
    "cuisse-2": ["Bande de strapping", "🩹", null, null, () => clone("cuisse-9", "#e8e8f0")],
    "cuisse-3": ["Éclairs de sprinteur", "⚡", null, null, () => clone("cuisse-3")],
    "cuisse-6": ["Tatouage boussole", "🧭", "cuisse-peau", 4, () => ({ single: true, leg: C(0, 40, 12, "none", ink, 1.6) + P("M0,28 L4,40 L0,52 L-4,40Z", "none", ink, 1.4) + T(0, 26, "N", 6, ink) })],
    "cuisse-7": ["Tatouage onde", "〰️", "cuisse-peau", 4, () => ({ leg: N("M-22,40 Q-14,28 -6,40 T10,40 T26,40", ink, 2.2) })],
    "cuisse-10": ["Cuissard de rugby", "🏉", null, null, () => clone("cuisse-8", "#2f4a86")],
    "cuisse-11": ["Cuissière de chevalier", "🛡️", null, null, () => clone("cuisse-11")],
    "cuisse-12": ["Bande de contention", "🦵", null, null, () => clone("cuisse-9", "#2f6fd6")],
    "cuisse-17": ["Porte-outils de cuisse", "🔧", null, null, () => clone("cuisse-16", "#5f6b3a")],
    // genou
    "genou-8": ["Patch éclair", "⚡", "genou", 4, () => ({ leg: P("M2,98 L-8,112 L0,112 L-4,124 L10,106 L2,106 L6,98Z", "#ffd34d", "#a87a00", 1.4) })],
    "genou-9": ["Patch atome", "⚛️", "genou", 4, () => ({ leg: C(0, 110, 11, "#ffffff", "#5b6ee1", 1.6) + `<g transform="translate(0 110)" fill="none" stroke="#5b6ee1" stroke-width="1.1"><ellipse rx="8" ry="3"/><ellipse rx="8" ry="3" transform="rotate(60)"/><ellipse rx="8" ry="3" transform="rotate(-60)"/></g>` })],
    "genou-15": ["Genouillère de basket", "🏀", null, null, () => clone("genou-2", "#2f2b3a")],
    // jambe
    "jambe-7": ["Chaussettes de foot", "⚽", null, null, () => clone("jambe-4", "#2f4a86")],
    "jambe-10": ["Bandes de boxe aux chevilles", "🥊", null, null, () => clone("jambe-9", "#e5484d")],
    "jambe-11": ["Tatouage vague", "🌊", "jambe-peau", 3, () => ({ leg: N("M-14,160 Q-7,150 0,160 T14,160 M-13,172 Q-6,162 1,172 T14,172", ink, 2) })],
    "jambe-16": ["Chevillères de sport", "🏃", "jambe-peau", 4, () => ({ leg: band(196, 214, "#2f4a86", "#1d2f5a", "", 1) })],
    // pied
    "pied-1": ["Baskets rouges", "👟", null, null, () => clone("pied-5", "#e5484d")],
    "pied-2": ["Baskets noires", "👟", null, null, () => clone("pied-5", "#2f2b3a")],
    "pied-3": ["Chaussures de randonnée", "🥾", null, null, () => clone("pied-11", "#7a4a2a")],
    "pied-4": ["Baskets montantes bleues", "👟", null, null, () => clone("pied-12", "#2f6fd6")],
    "pied-6": ["Claquettes de piscine", "🩴", null, null, () => clone("pied-7", "#2f4a86")],
    "pied-13": ["Chaussures de basket", "🏀", null, null, () => clone("pied-12", "#e8833a")],
    "pied-14": ["Chevillère de sport", "🦶", "cheville", 4, () => ({ leg: band(206, 222, "#2f2b3a", "#15131d", "", 1) })],
    "pied-20": ["Crampons dorés", "🏆", null, null, () => clone("pied-18", "#e0a800")]
  };
  CORPS.DEFS += `<pattern id="gsDam" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><rect width="5" height="5" fill="#2f2b3a"/><rect x="5" y="5" width="5" height="5" fill="#2f2b3a"/></pattern>`;
  // ---------- on remplace à la même place ----------
  const made = Object.fromEntries(Object.entries(NEW).map(([id, [name, ico, s, l, make]]) => [id, { name, ico, s, l, parts: make() }]));
  for (const [id, n] of Object.entries(made)) {
    const a = B[id]; if (!a) continue; const old = { s: a.s, l: a.l };
    for (const k of Object.keys(a)) if (!KEEP.includes(k)) delete a[k];
    Object.assign(a, n.parts, { name: n.name, ico: n.ico });
    a.s = n.s || n.parts.s || old.s; a.l = n.l || n.parts.l || old.l;
  }
})();
