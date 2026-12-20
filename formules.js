"use strict";
// ============================================================================
//  LA FORMULE DU JOUR : une formule à connaître (maths, physique, chimie, SI),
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
  const bin = (n, k) => `<span class="fx-bin"><span class="fx-par">(</span><span class="fx-fr fx-nb"><span>${n}</span><span>${k}</span></span><span class="fx-par">)</span></span>`;
  const op = n => `<span class="fx-o">${n}</span>`;                                             // div, rot, grad…
  const d = (a, b) => fr("d" + a, "d" + b), pd = (a, b) => fr("∂" + a, "∂" + b);
  const M = "Maths", PH = "Physique", CH = "Chimie", SI = "SI";
  // [id, domaine, nom, partie gauche, signe, partie droite, hypothèses, [libellé du cours, lien]]
  const L = [
    ["grassmann", M, "Formule de Grassmann", "dim(F + G)", "=", "dim F + dim G − dim(F ∩ G)", "F et G sous-espaces vectoriels de dimension finie.", ["Ch. 1 · Espaces vectoriels", "#/mi/m1-098"]],
    ["rang", M, "Théorème du rang", "dim E", "=", "rg f + dim Ker f", "E de dimension finie, f ∈ ℒ(E, F).", ["Ch. 3 · Applications linéaires", "#/mi/m3-103"]],
    ["binome", M, "Binôme de Newton", "(f + g)<sup>n</sup>", "=", `${S("k=0", "n")} ${bin("n", "k")} f<sup>n−k</sup> g<sup>k</sup>`, "f et g endomorphismes de E qui commutent (f ∘ g = g ∘ f), n ∈ ℕ.", ["Ch. 3 · Applications linéaires", "#/mi/m3-015"]],
    ["geofinie", M, "Somme géométrique", `${S("k=0", "n")} a<sup>k</sup>`, "=", fr("1 − a<sup>n+1</sup>", "1 − a"), "a ∈ ℂ, a ≠ 1.", ["Ch. 4 · Séries numériques", "#/mi/m4-007"]],
    ["geoserie", M, "Série géométrique", `${S("n=0", "+∞")} a<sup>n</sup>`, "=", fr("1", "1 − a"), "La série converge si et seulement si |a| < 1.", ["Ch. 4 · Séries numériques", "#/mi/m4-011"]],
    ["riemann", M, "Séries de Riemann", `${S("n≥1", "")} ${fr("1", "n<sup>α</sup>")} converge`, "⟺", "α > 1", "α ∈ ℝ. La série harmonique (α = 1) diverge.", ["Ch. 4 · Séries numériques", "#/mi/m4-042"]],
    ["exp", M, "Série exponentielle", `${S("n=0", "+∞")} ${fr("z<sup>n</sup>", "n!")}`, "=", "e<sup>z</sup>", "Pour tout z ∈ ℂ.", ["Ch. 4 · Séries numériques", "#/mi/m4-062"]],
    ["stirling", M, "Formule de Stirling", "n!", "∼", `${rt("2πn")} <span class="fx-par">(</span>${fr("n", "e")}<span class="fx-par">)</span><sup>n</sup>`, "Équivalent quand n → +∞.", ["Ch. 4 · Séries numériques", "#/mi/m4-067"]],
    ["alternee", M, "Critère spécial des séries alternées", `| ${S("n=m", "+∞")} u<sub>n</sub> |`, "≤", "|u<sub>m</sub>|", "∑ u<sub>n</sub> alternée, (|u<sub>n</sub>|) décroissante de limite nulle : la série converge et son reste est du signe de u<sub>m</sub>.", ["Ch. 4 · Séries numériques", "#/mi/m4-070"]],
    ["detprod", M, "Déterminant d'un produit", "det(AB)", "=", "det(A) det(B) = det(BA)", "A, B ∈ M<sub>n</sub>(𝕂).", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-097"]],
    ["detlambda", M, "Déterminant et scalaire", "det(λA)", "=", "λ<sup>n</sup> det(A)", "A ∈ M<sub>n</sub>(𝕂), λ ∈ 𝕂 : attention au n !", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-087"]],
    ["det2", M, "Déterminant d'une matrice 2 × 2", `<span class="fx-det"><span class="fx-mat"><span>a<sub>1,1</sub></span><span>a<sub>1,2</sub></span><span>a<sub>2,1</sub></span><span>a<sub>2,2</sub></span></span></span>`, "=", "a<sub>1,1</sub> a<sub>2,2</sub> − a<sub>2,1</sub> a<sub>1,2</sub>", "A = (a<sub>i,j</sub>) ∈ M<sub>2</sub>(𝕂).", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-096"]],
    ["passage", M, "Changement de base", "B", "=", "P<sup>−1</sup> A P", "u ∈ ℒ(E), A = Mat<sub>ℬ</sub>(u), B = Mat<sub>ℬ′</sub>(u), P : matrice de passage de ℬ à ℬ′.", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-064"]],
    ["lagrange", M, "Polynômes de Lagrange", "L<sub>i</sub>", "=", `${Pr("j∈⟦0,n⟧∖{i}", "")} ${fr("X − x<sub>j</sub>", "x<sub>i</sub> − x<sub>j</sub>")}`, "x<sub>0</sub>, …, x<sub>n</sub> deux à deux distincts ; L<sub>i</sub>(x<sub>j</sub>) = δ<sub>i,j</sub>.", ["Ch. 5 · Matrices et déterminants", "#/mi/m5-106"]],
    ["triang", M, "Inégalité triangulaire bis", "| ‖x‖ − ‖y‖ |", "≤", "‖x − y‖", "(E, ‖ ‖) espace vectoriel normé, (x, y) ∈ E<sup>2</sup>.", ["Ch. 6 · Espaces vectoriels normés", "#/mi/m6-007"]],
    ["rolle", M, "Théorème de Rolle", "f(a) = f(b)", "⟹", "∃ c ∈ ]a, b[, f′(c) = 0", "f continue sur [a, b], dérivable sur ]a, b[, à valeurs réelles.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-001"]],
    ["taf", M, "Égalité des accroissements finis", "f(b) − f(a)", "=", "(b − a) f′(c)", "f : [a, b] → ℝ continue sur [a, b], dérivable sur ]a, b[ : il existe c ∈ ]a, b[.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-003"]],
    ["taylorint", M, "Taylor avec reste intégral", "f(x)", "=", `${S("k=0", "n")} ${fr("f<sup>(k)</sup>(a)", "k!")} (x − a)<sup>k</sup> + ${I("a", "x")} ${fr("(x − t)<sup>n</sup>", "n!")} f<sup>(n+1)</sup>(t) dt`, "f : I → 𝕂 de classe C<sup>n+1</sup>, (a, x) ∈ I<sup>2</sup>.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-020"]],
    ["taylory", M, "Taylor-Young", "f(x)", "=", `${S("k=0", "n")} ${fr("f<sup>(k)</sup>(a)", "k!")} (x − a)<sup>k</sup> + o<sub>x→a</sub>((x − a)<sup>n</sup>)`, "f : I → 𝕂 de classe C<sup>n</sup>, a ∈ I.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-025"]],
    ["iaf", M, "Inégalité des accroissements finis", "|f(x) − f(y)|", "≤", "M |x − y|", "f : I → ℝ dérivable, |f′(t)| ≤ M pour tout t ∈ I : f est M-lipschitzienne.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-006"]],
    ["ipp", M, "Intégration par parties", `${I("a", "b")} f′(t) g(t) dt`, "=", `[f(t) g(t)]<sub>a</sub><sup>b</sup> − ${I("a", "b")} f(t) g′(t) dt`, "f et g continues, de classe C<sup>1</sup> par morceaux sur I, (a, b) ∈ I<sup>2</sup>.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-059"]],
    ["cdv", M, "Changement de variable", `${I("φ(c)", "φ(d)")} f(x) dx`, "=", `${I("c", "d")} f(φ(t)) φ′(t) dt`, "f : I → 𝕂 continue, φ de classe C<sup>1</sup> sur [c, d] à valeurs dans I.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-061"]],
    ["valabs", M, "Intégrale et valeur absolue", `| ${I("a", "b")} f |`, "≤", `${I("a", "b")} |f|`, "f : [a, b] → 𝕂 continue par morceaux.", ["Ch. 7 · Dérivation et intégration", "#/mi/m7-052"]],
    ["detvp", M, "Déterminant et trace avec les valeurs propres", "det(f) = λ<sub>1</sub> ⋯ λ<sub>n</sub>", "et", "tr(f) = λ<sub>1</sub> + ⋯ + λ<sub>n</sub>", "χ<sub>f</sub> scindé sur 𝕂, de racines λ<sub>1</sub>, …, λ<sub>n</sub> (comptées avec leur multiplicité).", ["Ch. 9 · Réductions des endomorphismes", "#/mi/m9-053"]],
    ["diagdim", M, "Diagonalisabilité et sous-espaces propres", "f diagonalisable", "⟺", `${S("λ∈Sp(f)", "")} dim E<sub>λ</sub>(f) = n`, "E de dimension finie n, f ∈ ℒ(E).", ["Ch. 9 · Réductions des endomorphismes", "#/mi/m9-068"]],
    ["diagchi", M, "Diagonalisabilité et polynôme caractéristique", "f diagonalisable", "⟺", "χ<sub>f</sub> scindé et dim E<sub>λ</sub>(f) = m(λ) pour tout λ ∈ Sp(f)", "E de dimension finie, f ∈ ℒ(E) ; m(λ) : multiplicité de λ comme racine de χ<sub>f</sub>.", ["Ch. 9 · Réductions des endomorphismes", "#/mi/m9-071"]],
    ["cayley", M, "Théorème de Cayley-Hamilton", "χ<sub>f</sub>(f)", "=", "0", "E de dimension finie, f ∈ ℒ(E) : le polynôme caractéristique annule f.", ["Ch. 9 · Réductions des endomorphismes", "#/mi/m9-093"]],
    ["trigo", M, "Trigonalisabilité", "f trigonalisable", "⟺", "χ<sub>f</sub> scindé sur 𝕂", "E de dimension finie, f ∈ ℒ(E).", ["Ch. 9 · Réductions des endomorphismes", "#/mi/m9-110"]],
    ["riemanninf", M, "Intégrales de Riemann en +∞", `${I("1", "+∞")} ${fr("dt", "t<sup>α</sup>")} converge`, "⟺", "α > 1", "α > 0.", ["Ch. 10 · Intégrales généralisées", "#/mi/m10-053"]],
    ["riemann0", M, "Intégrales de Riemann en 0", `${I("0", "1")} ${fr("dt", "t<sup>α</sup>")} converge`, "⟺", "α < 1", "α > 0.", ["Ch. 10 · Intégrales généralisées", "#/mi/m10-053"]],
    ["comparint", M, "Théorème de comparaison (intégrales)", `0 ≤ f ≤ g et ${I("a", "b")} g converge`, "⟹", `${I("a", "b")} f converge et ${I("a", "b")} f ≤ ${I("a", "b")} g`, "f et g continues par morceaux et positives sur I ; si ∫ f diverge, alors ∫ g diverge.", ["Ch. 10 · Intégrales généralisées", "#/mi/m10-051"]],
    ["serieint", M, "Comparaison série-intégrale", `${I("N", "+∞")} f(t) dt`, "et", `${S("n≥N", "")} f(n) sont de même nature`, "f : [N, +∞[ → ℝ continue par morceaux, positive et décroissante.", ["Ch. 10 · Intégrales généralisées", "#/mi/m10-073"]],
    ["cvn", M, "Convergence normale", "∑ f<sub>n</sub> CV normalement sur I", "⟹", "∑ f<sub>n</sub> CV uniformément sur I", "Convergence normale : chaque f<sub>n</sub> est bornée sur I et la série ∑ ‖f<sub>n</sub>‖<sub>∞</sub> converge.", ["Ch. 8 · Suites et séries de fonctions", "#/mi/m8-021"]],
    // ---------- physique ----------
    ["mg", PH, "Maxwell-Gauss", `${op("div")} ${v("E")}`, "=", fr("ρ", "ε<sub>0</sub>"), "ρ : densité volumique de charge.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["mt", PH, "Maxwell-Thomson (flux)", `${op("div")} ${v("B")}`, "=", "0", "Le champ magnétique est à flux conservatif.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["mf", PH, "Maxwell-Faraday", `${op("rot")} ${v("E")}`, "=", `− ${pd(v("B"), "t")}`, "Base de l'induction.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["ma", PH, "Maxwell-Ampère", `${op("rot")} ${v("B")}`, "=", `μ<sub>0</sub> ${v("j")} + μ<sub>0</sub>ε<sub>0</sub> ${pd(v("E"), "t")}`, "j : densité volumique de courant.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["c2", PH, "Vitesse de la lumière", "μ<sub>0</sub> ε<sub>0</sub> c<sup>2</sup>", "=", "1", "Dans le vide ; c ≈ 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>.", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["gauss", PH, "Théorème de Gauss", `∯<sub>S</sub> ${v("E")} · d${v("S")}`, "=", fr("Q<sub>int</sub>", "ε<sub>0</sub>"), "S surface fermée, orientée vers l'extérieur.", ["Fiche 2 · Électrostatique", "#/fiche/2"]],
    ["ampere", PH, "Théorème d'Ampère", `∮<sub>𝒞</sub> ${v("B")} · d${v("ℓ")}`, "=", "μ<sub>0</sub> I<sub>enlacé</sub>", "En régime permanent, 𝒞 contour fermé orienté.", ["Fiche 3 · Magnétostatique", "#/fiche/3"]],
    ["faraday", PH, "Loi de Faraday", "e", "=", `− ${d("Φ", "t")}`, "e : force électromotrice induite, Φ : flux du champ magnétique à travers le circuit (même orientation).", ["Fiche 20 · Transformateurs", "#/fiche/20"]],
    ["poynting", PH, "Vecteur de Poynting", v("Π"), "=", fr(`${v("E")} ∧ ${v("B")}`, "μ<sub>0</sub>"), "Puissance surfacique transportée par l'onde (W·m<sup>−2</sup>).", ["Fiche 4 · Équations de Maxwell", "#/fiche/4"]],
    ["fick", PH, "Loi de Fick", v("j<sub>N</sub>"), "=", `− D ${op("grad")} n`, "D > 0 : coefficient de diffusion (m<sup>2</sup>·s<sup>−1</sup>).", ["Fiche 10 · Diffusion particulaire", "#/fiche/10"]],
    ["fourier", PH, "Loi de Fourier", v("j<sub>Q</sub>"), "=", `− λ ${op("grad")} T`, "λ > 0 : conductivité thermique (W·m<sup>−1</sup>·K<sup>−1</sup>).", ["Fiche 11 · Diffusion thermique", "#/fiche/11"]],
    ["chaleur", PH, "Équation de la chaleur", pd("T", "t"), "=", "D ΔT", "D = λ / (ρ c) : diffusivité thermique (m<sup>2</sup>·s<sup>−1</sup>). Milieu homogène, sans source.", ["Fiche 11 · Diffusion thermique", "#/fiche/11"]],
    ["ali", PH, "ALI idéal en régime linéaire", "V<sub>+</sub> = V<sub>−</sub>", "et", "i<sub>+</sub> = i<sub>−</sub> = 0", "Idéal (gain infini, courants d'entrée nuls), en régime linéaire (rétroaction sur l'entrée −).", ["Fiche 16 · ALI", "#/fiche/16"]],
    ["pmoy", PH, "Puissance moyenne en sinusoïdal", "P", "=", "U<sub>eff</sub> I<sub>eff</sub> cos φ", "φ : déphasage entre u et i ; cos φ : facteur de puissance.", ["Fiche 19 · Puissance en régime sinusoïdal", "#/fiche/19"]],
    ["transfo", PH, "Transformateur idéal", fr("u<sub>2</sub>", "u<sub>1</sub>"), "=", fr("N<sub>2</sub>", "N<sub>1</sub>"), "m = N<sub>2</sub>/N<sub>1</sub> : rapport de transformation (N<sub>1</sub>, N<sub>2</sub> : spires du primaire et du secondaire).", ["Fiche 20 · Transformateurs", "#/fiche/20"]],
    ["reynolds", PH, "Nombre de Reynolds", "Re", "=", fr("ρ V D", "μ"), "D : diamètre de la conduite, μ : viscosité dynamique. Re ≫ 1 : convection dominante ; Re ≪ 1 : écoulement visqueux.", ["Fiche 27 · Bilans en mécanique des fluides", "#/fiche/27"]],
    ["bernoulli", PH, "Relation de Bernoulli", `${fr("P", "ρ")} + ${fr("v<sup>2</sup>", "2")} + g z`, "=", "constante", "Le long d'une ligne de courant : écoulement parfait, stationnaire, incompressible et homogène.", ["Fiche 27 · Bilans en mécanique des fluides", "#/fiche/27"]],
    ["incomp", PH, "Écoulement incompressible", `${op("div")} ${v("v")}`, "=", "0", "Conservation de la masse pour un écoulement incompressible.", ["Fiche 25 · Cinématique des fluides", "#/fiche/25"]],
    ["ppi", PH, "1er principe industriel", "Δh", "=", "q + w<sub>i</sub>", "Par unité de masse, en régime permanent, variations d'énergie mécanique négligées ; w<sub>i</sub> : travail indiqué, q : transfert thermique.", ["Fiche 14 · Thermodynamique industrielle", "#/fiche/14"]],
    // ---------- sciences de l'ingénieur ----------
    ["black", SI, "Formule de Black (FTBF)", "FTBF", "=", fr("CD", "1 + CD × CR"), "CD : chaîne directe, CR : chaîne de retour ; FTBO = CD × CR.", ["SI · Ch. 2 · Stabilité", "#/sn/s2-026"]],
    ["mphi", SI, "Marge de phase", "M<sub>φ</sub>", "=", "180° + arg FTBO(jω<sub>0 dB</sub>)", "ω<sub>0 dB</sub> : pulsation où le gain de la FTBO vaut 0 dB.", ["SI · Ch. 2 · Stabilité", "#/sn/s2-035"]],
    ["mgain", SI, "Marge de gain", "M<sub>G</sub>", "=", "− 20 log |FTBO(jω<sub>180</sub>)|", "ω<sub>180</sub> : pulsation où arg FTBO = −180°.", ["SI · Ch. 2 · Stabilité", "#/sn/s2-034"]],
    ["epsi", SI, "Erreur indicielle d'une FTBO de classe 0", "ε<sub>i</sub>", "=", fr("E<sub>0</sub>", "1 + K"), "Entrée échelon E<sub>0</sub>, retour unitaire, FTBO de gain K et de classe 0 (nulle dès la classe 1).", ["SI · Ch. 3 · Précision, rapidité", "#/sn/s3-004"]],
    ["t5", SI, "Temps de réponse d'un premier ordre", "t<sub>5 %</sub>", "=", "τ ln 20 ≈ 3τ", fr("K", "1 + τp") + " soumis à un échelon : pas de dépassement.", ["SI · Ch. 3 · Précision, rapidité", "#/sn/s3-027"]],
    ["bp1", SI, "Bande passante d'un premier ordre", "BP<sub>−3 dB</sub>", "=", `[0 ; ${fr("1", "τ")}]`, "Pour " + fr("K", "1 + τp") + ", en rad/s.", ["SI · Ch. 3 · Précision, rapidité", "#/sn/s3-011"]],
    ["avance", SI, "Correcteur à avance de phase", "a", "=", fr("1 + sin Δφ", "1 − sin Δφ"), `C(p) = K<sub>p</sub> ${fr("1 + aT<sub>a</sub>p", "1 + T<sub>a</sub>p")}, a > 1 ; la phase est maximale (Δφ) en ω<sub>max</sub> = ${fr("1", "T<sub>a</sub>√a")}.`, ["SI · Ch. 4 · Correction", "#/sn/s4-010"]],
    ["varignon", SI, "Relation de Varignon (changement de point)", v("V<sub>B∈1/0</sub>"), "=", `${v("V<sub>A∈1/0</sub>")} + ${v("Ω<sub>1/0</sub>")} ∧ ${v("AB")}`, "A et B deux points du même solide 1.", ["SI · Ch. 5 · Cinématique", "#/sn/s5-001"]],
    ["compov", SI, "Composition des vitesses", v("V<sub>P∈2/0</sub>"), "=", `${v("V<sub>P∈2/1</sub>")} + ${v("V<sub>P∈1/0</sub>")}`, "Vitesse absolue = vitesse relative + vitesse d'entraînement.", ["SI · Ch. 5 · Cinématique", "#/sn/s5-042"]],
    ["coulomb", SI, "Loi de Coulomb (glissement)", `|${fr("T", "N")}|`, "=", "f", "Glissement au contact ; en adhérence : |T/N| ≤ f.", ["SI · Ch. 6 · Statique", "#/sn/s6-009"]],
    ["huygens", SI, "Théorème de Huygens", "I<sub>(A, δ)</sub>", "=", "I<sub>(G, δ)</sub> + m d<sup>2</sup>", "d : distance entre les deux axes parallèles, G : centre d'inertie.", ["SI · Ch. 7 · Cinétique", "#/sn/s7-016"]],
    ["sigma", SI, "Moment cinétique d'un solide", v("σ<sub>A,S/R</sub>"), "=", `I<sub>A</sub>(S) ${v("Ω<sub>S/R</sub>")} + m ${v("AG")} ∧ ${v("V<sub>A∈S/R</sub>")}`, "Si A = G ou A fixe dans R : σ = I<sub>A</sub>(S) Ω.", ["SI · Ch. 7 · Cinétique", "#/sn/s7-031"]],
    // ---------- chimie ----------
    ["grt", CH, "Enthalpie libre standard de réaction", "Δ<sub>r</sub>G°", "=", "Δ<sub>r</sub>H° − T Δ<sub>r</sub>S°", "Dans l'approximation d'Ellingham, Δ<sub>r</sub>H° et Δ<sub>r</sub>S° ne dépendent pas de T.", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["kgrt", CH, "Constante d'équilibre", "Δ<sub>r</sub>G°", "=", "− R T ln K°", "R = 8,314 J·K<sup>−1</sup>·mol<sup>−1</sup>.", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["hessg", CH, "Loi de Hess (enthalpie libre)", "Δ<sub>r</sub>G°", "=", `${S("i", "")} ν<sub>i</sub> Δ<sub>f</sub>G°<sub>i</sub>`, "ν<sub>i</sub> : nombres stœchiométriques algébriques (> 0 pour les produits).", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["hess", CH, "Loi de Hess", "Δ<sub>r</sub>H°", "=", `${S("i", "")} ν<sub>i</sub> Δ<sub>f</sub>H°<sub>i</sub>`, "ν<sub>i</sub> : nombres stœchiométriques algébriques (> 0 pour les produits).", ["Fiche 28 · Transformations chimiques", "#/fiche/28"]],
    ["nernst", CH, "Formule de Nernst", "E", "=", `E° + ${fr("0,06", "n")} log ${fr("a<sub>ox</sub><sup>α</sup>", "a<sub>red</sub><sup>β</sup>")}`, "Pour α Ox + n e<sup>−</sup> = β Red, à 25 °C (en V).", ["Fiche 29 · Courbes intensité-potentiel", "#/fiche/29"]],
    ["pile", CH, "Pile : enthalpie libre et tension à vide", "Δ<sub>r</sub>G", "=", "− n F U<sub>co</sub>", "U<sub>co</sub> : tension à vide (circuit ouvert) de la pile, n : nombre d'électrons échangés.", ["Fiche 31 · Piles et accumulateurs", "#/fiche/31"]],
    ["charge", CH, "Charge et quantité d'électrons", "Q", "=", "n(e<sup>−</sup>) × F", "F = e × N<sub>A</sub> = 96 500 C·mol<sup>−1</sup> (constante de Faraday).", ["Fiche 31 · Piles et accumulateurs", "#/fiche/31"]]
  ].map(([id, dom, nom, a, s, b, h, src]) => ({ id, dom, nom, a, s, b, h, src }));

  window.FORMULES = { list: L, byId: Object.fromEntries(L.map(f => [f.id, f])), fr, v };
})();
