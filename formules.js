"use strict";
// ============================================================================
//  LA FORMULE DU JOUR : une formule à connaître (maths, physique, chimie),
//  rangée avec le chapitre de ton cours d'où elle vient. Chaque jour :
//   1) la formule du jour, en entier, avec ses hypothèses ;
//   2) un « rappel éclair » : une formule déjà vue, dont un morceau est caché.
//  Tu dis si tu la savais : bien sue, elle revient de plus en plus tard
//  (1, 3, 7, 14, 30 jours) ; ratée, elle revient dès le lendemain.
// ============================================================================
(function () {
  // ---------- petits outils d'écriture ----------
  const fr = (a, b) => `<span class="fx-fr"><span>${a}</span><span>${b}</span></span>`;      // fraction
  const v = x => `<span class="fx-v">${x}</span>`;                                              // vecteur (flèche au-dessus)
  const big = (s, lo, hi) => `<span class="fx-op"><small>${hi || "&nbsp;"}</small><span>${s}</span><small>${lo || "&nbsp;"}</small></span>`; // ∑ ∫ ∏ avec bornes
  const S = (lo, hi) => big("∑", lo, hi), I = (lo, hi) => big("∫", lo, hi), Pr = (lo, hi) => big("∏", lo, hi);
  const rt = x => `√<span class="fx-rt">${x}</span>`;
  const bin = (n, k) => `<span class="fx-bin">(<span class="fx-fr fx-nb"><span>${n}</span><span>${k}</span></span>)</span>`;
  const op = n => `<span class="fx-o">${n}</span>`;                                             // div, rot, grad…
  const d = (a, b) => fr("d" + a, "d" + b), pd = (a, b) => fr("∂" + a, "∂" + b);
  const M = "Maths", PH = "Physique", CH = "Chimie";
  // [id, domaine, nom, partie gauche, signe, partie droite, hypothèses, [libellé du cours, lien]]
  const L = [
    ["grassmann", M, "Formule de Grassmann", "dim(F + G)", "=", "dim F + dim G − dim(F ∩ G)", "F et G sous-espaces vectoriels de dimension finie.", ["Ch. 1 · Espaces vectoriels", "#/mi/m1-098"]],
    ["rang", M, "Théorème du rang", "dim E", "=", "rg f + dim Ker f", "E de dimension finie, f ∈ ℒ(E, F).", ["Ch. 3 · Applications linéaires", "#/mi/m3-103"]],
    ["binome", M, "Binôme de Newton", "(a + b)<sup>n</sup>", "=", `${S("k=0", "n")} ${bin("n", "k")} a<sup>k</sup> b<sup>n−k</sup>`, "a et b commutent (ab = ba), n ∈ ℕ.", ["Ch. 3 · Applications linéaires", "#/mi/m3-015"]],
    ["geofinie", M, "Somme géométrique", `${S("k=0", "n")} q<sup>k</sup>`, "=", fr("1 − q<sup>n+1</sup>", "1 − q"), "q ≠ 1.", ["Ch. 4 · Séries numériques", "#/ch/4"]],
    ["geoserie", M, "Série géométrique", `${S("n=0", "+∞")} q<sup>n</sup>`, "=", fr("1", "1 − q"), "|q| < 1 (sinon la série diverge grossièrement).", ["Ch. 4 · Séries numériques", "#/mi/m4-007"]],
    ["riemann", M, "Séries de Riemann", `${S("n≥1", "")} ${fr("1", "n<sup>α</sup>")} converge`, "⟺", "α > 1", "α ∈ ℝ. La série harmonique (α = 1) diverge.", ["Ch. 4 · Séries numériques", "#/mi/m4-018"]],
    ["exp", M, "Série exponentielle", `${S("n=0", "+∞")} ${fr("z<sup>n</sup>", "n!")}`, "=", "e<sup>z</sup>", "Pour tout z ∈ ℂ.", ["Ch. 4 · Séries numériques", "#/mi/m4-062"]],
    ["stirling", M, "Formule de Stirling", "n!", "∼", `${rt("2πn")} (${fr("n", "e")})<sup>n</sup>`, "Équivalent quand n → +∞.", ["Ch. 4 · Séries numériques", "#/mi/m4-067"]],
    ["alternee", M, "Critère spécial des séries alternées", `|R<sub>n</sub>| = |${S("k=n+1", "+∞")} (−1)<sup>k</sup> a<sub>k</sub>|`, "≤", "a<sub>n+1</sub>", "(a<sub>n</sub>) positive, décroissante, de limite nulle : ∑ (−1)<sup>n</sup> a<sub>n</sub> converge.", ["Ch. 4 · Séries numériques", "#/mi/m4-070"]],
    ["detprod", M, "Déterminant d'un produit", "det(AB)", "=", "det(A) × det(B)", "A, B ∈ M<sub>n</sub>(𝕂).", ["Ch. 5 · Matrices et déterminants", "#/ch/5"]],
    ["detlambda", M, "Déterminant et scalaire", "det(λA)", "=", "λ<sup>n</sup> det(A)", "A ∈ M<sub>n</sub>(𝕂), λ ∈ 𝕂 : attention au n !", ["Ch. 5 · Matrices et déterminants", "#/ch/5"]],
    ["inv2", M, "Inverse d'une matrice 2 × 2", `<span class="fx-mat"><span>a</span><span>b</span><span>c</span><span>d</span></span><sup>−1</sup>`, "=", `${fr("1", "ad − bc")} <span class="fx-mat"><span>d</span><span>−b</span><span>−c</span><span>a</span></span>`, "ad − bc ≠ 0.", ["Ch. 5 · Matrices et déterminants", "#/ch/5"]],
    ["passage", M, "Changement de base", "A′", "=", "P<sup>−1</sup> A P", "A et A′ : matrices d'un même endomorphisme dans les bases ℬ et ℬ′, P : matrice de passage de ℬ à ℬ′.", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-061"]],
    ["lagrange", M, "Polynômes de Lagrange", "L<sub>i</sub>(X)", "=", `${Pr("j≠i", "")} ${fr("X − a<sub>j</sub>", "a<sub>i</sub> − a<sub>j</sub>")}`, "a<sub>0</sub>, …, a<sub>n</sub> deux à deux distincts ; L<sub>i</sub>(a<sub>j</sub>) = δ<sub>ij</sub>.", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-106"]],
    ["triang", M, "Inégalité triangulaire (bis)", "| ‖x‖ − ‖y‖ |", "≤", "‖x − y‖", "Pour toute norme, tous x, y.", ["Ch. 6 · Espaces vectoriels normés", "#/mi/m6-007"]],
    ["rolle", M, "Théorème de Rolle", "f(a) = f(b)", "⟹", "∃ c ∈ ]a, b[, f′(c) = 0", "f continue sur [a, b], dérivable sur ]a, b[, à valeurs réelles.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-001"]],
    ["taf", M, "Égalité des accroissements finis", "f(b) − f(a)", "=", "f′(c) (b − a)", "f réelle, continue sur [a, b], dérivable sur ]a, b[ : il existe c ∈ ]a, b[.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-003"]],
    ["taylorint", M, "Taylor avec reste intégral", "f(b)", "=", `${S("k=0", "n")} ${fr("f<sup>(k)</sup>(a)", "k!")} (b − a)<sup>k</sup> + ${I("a", "b")} ${fr("(b − t)<sup>n</sup>", "n!")} f<sup>(n+1)</sup>(t) dt`, "f de classe C<sup>n+1</sup> sur [a, b].", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-020"]],
    ["taylory", M, "Taylor-Young", "f(x)", "=", `${S("k=0", "n")} ${fr("f<sup>(k)</sup>(a)", "k!")} (x − a)<sup>k</sup> + o((x − a)<sup>n</sup>)`, "f de classe C<sup>n</sup> au voisinage de a, quand x → a.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-025"]],
    ["leibniz", M, "Formule de Leibniz", "(fg)<sup>(n)</sup>", "=", `${S("k=0", "n")} ${bin("n", "k")} f<sup>(k)</sup> g<sup>(n−k)</sup>`, "f et g n fois dérivables.", ["Ch. 7 · Dérivation et intégration", "#/ch/7"]],
    ["ipp", M, "Intégration par parties", `${I("a", "b")} u′v`, "=", `[uv]<sub>a</sub><sup>b</sup> − ${I("a", "b")} uv′`, "u et v de classe C<sup>1</sup> sur [a, b].", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-059"]],
    ["cdv", M, "Changement de variable", `${I("φ(a)", "φ(b)")} f(t) dt`, "=", `${I("a", "b")} f(φ(u)) φ′(u) du`, "φ de classe C<sup>1</sup> sur [a, b], f continue sur φ([a, b]).", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-061"]],
    ["valabs", M, "Intégrale et valeur absolue", `| ${I("a", "b")} f |`, "≤", `${I("a", "b")} |f|`, "f continue par morceaux, a ≤ b.", ["Ch. 7 · Dérivation et intégration", "#/ch/7"]],
    ["cvn", M, "Convergence normale", "∑ f<sub>n</sub> CV normalement", "⟹", "CV uniformément ⟹ CV simplement", "Convergence normale : la série ∑ ‖f<sub>n</sub>‖<sub>∞</sub> converge.", ["Ch. 8 · Suites et séries de fonctions", "#/mi/m8-019"]],
    // ---------- physique ----------
    ["mg", PH, "Maxwell-Gauss", `${op("div")} ${v("E")}`, "=", fr("ρ", "ε<sub>0</sub>"), "ρ : densité volumique de charge.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["mt", PH, "Maxwell-Thomson (flux)", `${op("div")} ${v("B")}`, "=", "0", "Le champ magnétique est à flux conservatif.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["mf", PH, "Maxwell-Faraday", `${op("rot")} ${v("E")}`, "=", `− ${pd(v("B"), "t")}`, "Base de l'induction.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["ma", PH, "Maxwell-Ampère", `${op("rot")} ${v("B")}`, "=", `μ<sub>0</sub> ${v("j")} + μ<sub>0</sub>ε<sub>0</sub> ${pd(v("E"), "t")}`, "j : densité volumique de courant.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["c2", PH, "Vitesse de la lumière", "μ<sub>0</sub> ε<sub>0</sub> c<sup>2</sup>", "=", "1", "c ≈ 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>.", ["Fiche 7 · Ondes électromagnétiques I", "#/fiche/7"]],
    ["gauss", PH, "Théorème de Gauss", `∯<sub>S</sub> ${v("E")} · d${v("S")}`, "=", fr("Q<sub>int</sub>", "ε<sub>0</sub>"), "S surface fermée, orientée vers l'extérieur.", ["Fiche 2 · Électrostatique", "#/fiche/2"]],
    ["ampere", PH, "Théorème d'Ampère", `∮<sub>𝒞</sub> ${v("B")} · d${v("ℓ")}`, "=", "μ<sub>0</sub> I<sub>enlacé</sub>", "En régime permanent, 𝒞 contour fermé orienté.", ["Fiche 3 · Magnétostatique", "#/fiche/3"]],
    ["faraday", PH, "Loi de Faraday", "e", "=", `− ${d("Φ", "t")}`, "e : force électromotrice induite, Φ : flux magnétique à travers le circuit (même orientation).", ["Fiche 5 · Induction", "#/fiche/5"]],
    ["poynting", PH, "Vecteur de Poynting", v("Π"), "=", fr(`${v("E")} ∧ ${v("B")}`, "μ<sub>0</sub>"), "Puissance surfacique transportée par l'onde (W·m<sup>−2</sup>).", ["Fiche 7 · Ondes électromagnétiques I", "#/fiche/7"]],
    ["fick", PH, "Loi de Fick", v("j<sub>N</sub>"), "=", `− D ${op("grad")} n`, "D > 0 : coefficient de diffusion (m<sup>2</sup>·s<sup>−1</sup>).", ["Fiche 10 · Diffusion particulaire", "#/fiche/10"]],
    ["fourier", PH, "Loi de Fourier", v("j<sub>Q</sub>"), "=", `− λ ${op("grad")} T`, "λ > 0 : conductivité thermique (W·m<sup>−1</sup>·K<sup>−1</sup>).", ["Fiche 11 · Diffusion thermique", "#/fiche/11"]],
    ["chaleur", PH, "Équation de la chaleur", pd("T", "t"), "=", `${fr("λ", "ρ c")} ΔT`, "Milieu homogène, sans source ; ρ masse volumique, c capacité thermique massique.", ["Fiche 11 · Diffusion thermique", "#/fiche/11"]],
    ["ali", PH, "ALI idéal en régime linéaire", "V<sub>+</sub> = V<sub>−</sub>", "et", "i<sub>+</sub> = i<sub>−</sub> = 0", "Idéal (gain infini, courants d'entrée nuls), en régime linéaire (rétroaction sur l'entrée −).", ["Fiche 16 · ALI", "#/fiche/16"]],
    ["pmoy", PH, "Puissance moyenne en sinusoïdal", "P", "=", "U<sub>eff</sub> I<sub>eff</sub> cos φ", "φ : déphasage entre u et i ; cos φ : facteur de puissance.", ["Fiche 19 · Puissance en régime sinusoïdal", "#/fiche/19"]],
    ["transfo", PH, "Transformateur idéal", fr("u<sub>2</sub>", "u<sub>1</sub>"), "=", fr("N<sub>2</sub>", "N<sub>1</sub>"), "N<sub>1</sub>, N<sub>2</sub> : nombres de spires du primaire et du secondaire.", ["Fiche 20 · Transformateurs", "#/fiche/20"]],
    ["reynolds", PH, "Nombre de Reynolds", "Re", "=", fr("ρ v L", "η"), "η : viscosité dynamique. Re ≫ 1 : convection dominante ; Re ≪ 1 : écoulement visqueux.", ["Fiche 26 · Dynamique des fluides", "#/fiche/26"]],
    ["bernoulli", PH, "Relation de Bernoulli", `${fr("P", "ρ")} + ${fr("v<sup>2</sup>", "2")} + g z`, "=", "constante", "Le long d'une ligne de courant : écoulement parfait, stationnaire, incompressible et homogène.", ["Fiche 27 · Bilans en mécanique des fluides", "#/fiche/27"]],
    ["incomp", PH, "Écoulement incompressible", `${op("div")} ${v("v")}`, "=", "0", "Conservation de la masse pour un écoulement incompressible.", ["Fiche 25 · Cinématique des fluides", "#/fiche/25"]],
    ["ppi", PH, "1er principe industriel", "Δh + Δe<sub>c</sub> + Δe<sub>p</sub>", "=", "w<sub>u</sub> + q", "Grandeurs massiques, écoulement stationnaire ; w<sub>u</sub> : travail utile (indiqué), q : transfert thermique.", ["Fiche 14 · Thermodynamique industrielle", "#/fiche/14"]],
    // ---------- chimie ----------
    ["grt", CH, "Enthalpie libre standard de réaction", "Δ<sub>r</sub>G°", "=", "Δ<sub>r</sub>H° − T Δ<sub>r</sub>S°", "Dans l'approximation d'Ellingham, Δ<sub>r</sub>H° et Δ<sub>r</sub>S° ne dépendent pas de T.", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["kgrt", CH, "Constante d'équilibre", "Δ<sub>r</sub>G°", "=", "− R T ln K°", "R = 8,314 J·K<sup>−1</sup>·mol<sup>−1</sup>.", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["vanthoff", CH, "Relation de Van 't Hoff", d("(ln K°)", "T"), "=", fr("Δ<sub>r</sub>H°", "R T<sup>2</sup>"), "Réaction endothermique (Δ<sub>r</sub>H° > 0) : K° augmente avec T.", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["hess", CH, "Loi de Hess", "Δ<sub>r</sub>H°", "=", `${S("i", "")} ν<sub>i</sub> Δ<sub>f</sub>H°<sub>i</sub>`, "ν<sub>i</sub> : nombres stœchiométriques algébriques (> 0 pour les produits).", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["nernst", CH, "Formule de Nernst", "E", "=", `E° + ${fr("R T", "n F")} ln ${fr("a(Ox)<sup>α</sup>", "a(Red)<sup>β</sup>")}`, "Pour α Ox + n e<sup>−</sup> = β Red. À 298 K : RT ln(10) / F ≈ 0,059 V.", ["Fiche 29 · Courbes intensité-potentiel", "#/fiche/29"]],
    ["pile", CH, "Pile : enthalpie libre et f.é.m.", "Δ<sub>r</sub>G", "=", "− n F e", "e : force électromotrice de la pile, n : nombre d'électrons échangés.", ["Fiche 31 · Piles et accumulateurs", "#/fiche/31"]],
    ["charge", CH, "Charge et quantité d'électrons", "Q", "=", "n(e<sup>−</sup>) F", "F = N<sub>A</sub> e ≈ 96 500 C·mol<sup>−1</sup> (constante de Faraday).", ["Fiche 31 · Piles et accumulateurs", "#/fiche/31"]]
  ].map(([id, dom, nom, a, s, b, h, src]) => ({ id, dom, nom, a, s, b, h, src }));

  window.FORMULES = { list: L, byId: Object.fromEntries(L.map(f => [f.id, f])), fr, v };
})();
