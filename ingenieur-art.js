"use strict";
// ============================================================================
//  STYLE INGÉNIEUR : décors (atelier, labo, tableau noir, chantier, circuit, salle des machines)
//  et tenues (blouse de labo, gilet haute visibilité, pantalon de chantier, t-shirts de physique)
// ============================================================================
(function () {
  const G = window.CADEAUX, X = window.GARDEROBE; if (!G || !X) return;
  const P = (d, f, s, w = 2) => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}/>`;
  const N = (d, c, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
  const C = (x, y, r, f, x2 = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
  const Rc = (x, y, w, h, f, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const T = (x, y, s, t, c = "#fff", x2 = "") => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-family="Nunito,sans-serif" font-weight="800" text-anchor="middle" ${x2}>${t}</text>`;
  const BG = (a, b, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-300" y="-62" width="1000" height="716" fill="url(#${id})"/>`;
  const floor = (c, c2) => `<path d="M-300,590 Q200,556 700,590 V660 H-300Z" fill="${c}"/><path d="M-300,612 Q200,580 700,612 V660 H-300Z" fill="${c2}"/>`;
  const gear = (x, y, r, c, t = 10) => { let d = ""; for (let i = 0; i < t; i++) { const a = i / t * Math.PI * 2, b = a + Math.PI / t * .9; d += `${i ? "L" : "M"}${(x + Math.cos(a) * r * 1.18).toFixed(1)},${(y + Math.sin(a) * r * 1.18).toFixed(1)} L${(x + Math.cos(b) * r * 1.18).toFixed(1)},${(y + Math.sin(b) * r * 1.18).toFixed(1)} L${(x + Math.cos(b) * r * .92).toFixed(1)},${(y + Math.sin(b) * r * .92).toFixed(1)} L${(x + Math.cos(a + Math.PI * 2 / t) * r * .92).toFixed(1)},${(y + Math.sin(a + Math.PI * 2 / t) * r * .92).toFixed(1)} `; } return P(d + "Z", c, "#00000033", 2) + C(x, y, r * .35, "#00000022"); };
  const flask = (x, y, c) => P(`M${x - 6},${y - 40} h12 v16 l16,30 q4,10 -6,10 h-32 q-10,0 -6,-10 l16,-30Z`, "#e9f6ff", "#7b93a8", 2) + P(`M${x - 17},${y + 4} l7,-12 h20 l7,12 q3,8 -5,8 h-24 q-8,0 -5,-8Z`, c, null);
  const NEW = {
    atelier: () => BG("#ffe7c2", "#ffd2a0", "iAt") + gear(60, 60, 46, "#c98a3e") + gear(130, 120, 30, "#e0a24f", 8) + gear(360, 80, 56, "#b9783a", 12) +
      Rc(-60, 420, 520, 22, "#8a5a32") + Rc(-40, 442, 20, 150, "#6d4526") + Rc(420, 442, 20, 150, "#6d4526") +
      P("M40,420 l30,-60 h40 l10,60Z", "#6c7a89", "#3e4a56", 2) + Rc(300, 380, 80, 40, "#3a87c9", 'rx="6"') + C(320, 400, 8, "#ffd84d") + C(350, 400, 8, "#ff6b6b") +
      N("M200,330 l-20,90 M200,330 l20,90", "#555", 5) + C(200, 330, 8, "#888") + floor("#c79a6b", "#b58758"),
    labo: () => BG("#e8f6ff", "#cfe8f7", "iLab") + Rc(-300, 60, 1000, 8, "#b8d6ea") + Rc(-300, 200, 1000, 8, "#b8d6ea") +
      flask(40, 50, "#6fd3a5") + flask(110, 50, "#ff9fc8") + flask(300, 50, "#ffd166") + flask(370, 50, "#9fb8ff") + flask(200, 190, "#c7a3f5") + flask(60, 190, "#7fd0e8") +
      Rc(-60, 430, 520, 20, "#f3f6f8", 'stroke="#9aa9b6" stroke-width="2"') + Rc(-40, 450, 500, 140, "#dfe7ee") +
      P("M330,430 v-40 h30 v40Z", "#5e6d7b", null) + C(345, 382, 14, "#ffcf5c") + floor("#d4e2ec", "#c1d2de"),
    tableau: () => BG("#f5ead6", "#eadbc0", "iTab") + Rc(-30, 20, 460, 300, "#8a5a32", 'rx="10"') + Rc(-14, 34, 428, 272, "#24433a") +
      T(200, 90, 26, "∮ E·dℓ = 0", "#f3f1e8") + T(200, 140, 22, "div B = 0", "#f3f1e8") + T(200, 190, 22, "PV = nRT", "#ffe58a") + T(200, 245, 22, "e^{iπ} + 1 = 0", "#cdeaff") +
      N("M40,270 q20,-30 40,0 t40,0 t40,0", "#f3f1e8", 3, 'opacity=".8"') + Rc(-30, 320, 460, 12, "#6d4526") + Rc(60, 312, 30, 8, "#fff") + floor("#d9c3a0", "#c9b088"),
    chantier: () => BG("#9fd6ff", "#e6f5ff", "iCh") + Rc(40, -20, 14, 470, "#ffb020", 'stroke="#8a5a00" stroke-width="2"') + N("M47,-20 L380,-20", "#ffb020", 12) + N("M330,-20 v120", "#444", 2) + Rc(316, 100, 28, 22, "#666") +
      [0, 1, 2, 3, 4, 5, 6, 7].map(i => N(`M40,${i * 58 - 10} l14,58`, "#8a5a00", 2)).join("") + P("M150,450 h220 v-120 h-220Z", "#d9805a", "#8a3f22", 2) +
      [0, 1, 2, 3].map(i => N(`M150,${360 + i * 30} h220`, "#8a3f22", 2, 'opacity=".6"')).join("") + P("M-20,590 l30,-60 l30,60Z M380,590 l30,-60 l30,60Z", "#ff7a2f", "#b84a10", 2) + Rc(-6, 560, 32, 8, "#fff") + Rc(394, 560, 32, 8, "#fff") + floor("#c9b28a", "#b39a6e"),
    circuit: () => BG("#0f5e3a", "#0a4429", "iCi") + [[-20, 40, 180, 40, 180, 140], [60, 220, 300, 220, 300, 90, 420, 90], [-20, 360, 120, 360, 120, 300, 260, 300], [200, 460, 200, 380, 420, 380], [30, 520, 330, 520]].map(p => N("M" + p.reduce((s, v, i) => s + (i % 2 ? "," : " ") + v, "").trim(), "#e6c35a", 4)).join("") +
      [[180, 140], [420, 90], [260, 300], [420, 380], [330, 520], [60, 220]].map(([x, y]) => C(x, y, 9, "#e6c35a") + C(x, y, 4, "#0a4429")).join("") +
      Rc(230, 140, 110, 60, "#1d1d22", 'rx="4"') + T(285, 178, 16, "μC 32", "#ccc") + [0, 1, 2, 3, 4].map(i => Rc(240 + i * 20, 132, 6, 8, "#bbb") + Rc(240 + i * 20, 200, 6, 8, "#bbb")).join("") +
      Rc(60, 420, 50, 22, "#d9b38c", 'rx="10"') + Rc(72, 420, 6, 22, "#c0392b") + Rc(86, 420, 6, 22, "#222") + floor("#0a3a23", "#08301d"),
    turbine: () => BG("#33445c", "#1d2a3a", "iTu") + C(200, 200, 150, "#4d6580") + C(200, 200, 130, "#2b3a4d") +
      [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M200,200 L200,80 Q236,110 214,200Z" fill="#9fb8d6" transform="rotate(${i * 45} 200 200)"/>`).join("") + C(200, 200, 26, "#d7e3f2") +
      Rc(-60, 380, 520, 40, "#56708f") + [0, 1, 2, 3, 4, 5].map(i => C(-20 + i * 90, 400, 8, "#ffd84d")).join("") + T(200, 470, 22, "⚡ 1,21 GW", "#ffd84d") + floor("#2a3a4f", "#223144")
  };
  const sc = G.scene, th = G.sceneThumb;
  G.scene = k => NEW[k] ? NEW[k]() : sc(k);
  G.sceneThumb = k => NEW[k] ? `<svg class="toile" viewBox="-40 -62 480 716" style="width:64px;border-radius:10px">${NEW[k]()}</svg>` : th(k);
  [["scene-atelier", "Atelier d'ingénieur", "atelier", 80], ["scene-labo", "Laboratoire", "labo", 80], ["scene-tableau", "Tableau noir d'équations", "tableau", 80],
   ["scene-chantier", "Chantier et grue", "chantier", 90], ["scene-circuit", "Circuit imprimé", "circuit", 90], ["scene-turbine", "Salle des turbines", "turbine", 100]]
    .forEach(([id, name, v, price]) => { const r = { id, cat: "decor", name, v, price }; G.REWARDS.push(r); G.byId[id] = r; });

  // ---------- tenues ----------
  const { A, tee, jacket, pants, fx } = X.kit, n0 = X.items.length;
  const circ = N("M165,215 h25 v20 h20 M235,212 h-18 v30 h-25 v22 M170,262 h30 v-14 h30", "#7fe0a8", 2.4) + [[190, 235], [210, 235], [192, 264], [230, 248], [217, 212]].map(([x, y]) => C(x, y, 3.2, "#c8ffe0")).join("");
  const eq = t => `<text x="200" y="248" text-anchor="middle" font-size="15" font-weight="900" fill="#2b3a4d" font-family="Nunito,sans-serif">${t}</text>`;
  A("haut", "ing-circuit", "T-shirt circuit imprimé", 180, 1, tee(fx("#203047", "#0f1a29"), circ));
  A("haut", "ing-maxwell", "T-shirt « div E = ρ/ε₀ »", 180, 1, tee(fx("#f4f1ea", "#b9b2a2"), eq("div E = ρ/ε₀")));
  A("haut", "ing-gaz", "T-shirt « PV = nRT »", 170, 1, tee(fx("#ffd166", "#b48a1f"), eq("PV = nRT")));
  A("haut", "ing-euler", "T-shirt « e^{iπ} + 1 = 0 »", 170, 1, tee(fx("#cdeaff", "#6f9cc0"), eq("e^(iπ) + 1 = 0")));
  A("veste", "ing-blouse", "Blouse de labo", 260, 1, jacket(fx("#fbfbfb", "#9aa5b1"), { y: 330, cuff: "#e8eef3", deco: `<rect x="218" y="222" width="18" height="14" rx="3" fill="#dfe7ee" stroke="#9aa5b1"/>` + N("M222,220 v10 M228,218 v12", "#3a87c9", 2) }));
  A("veste", "ing-gilet", "Gilet haute visibilité", 220, 1, jacket(fx("#dcf227", "#7f9500"), { deco: N("M160,250 H190 M210,250 H242 M158,272 H190 M210,272 H244", "#e8ecef", 6) }));
  A("veste", "ing-bleu", "Veste de travail bleue", 220, 1, jacket(fx("#2f5d9c", "#173a68"), { cuff: "#ffb020", deco: N("M170,232 h18 M212,232 h18", "#ffb020", 3) }));
  A("bas", "ing-chantier", "Pantalon de chantier orange", 200, 1, pants(fx("#ef7d23", "#9c4b0c"), 212));
  A("bas", "ing-cargo", "Pantalon cargo d'atelier", 190, 1, pants(fx("#5d6b4f", "#353f2b"), 212));
  X.items.slice(n0).forEach(i => { X.byId[i.id] = i; }); X.total = X.items.reduce((s, i) => s + i.price, 0);
})();
