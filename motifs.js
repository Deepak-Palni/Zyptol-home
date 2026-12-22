/**
 * ============================================================================
 * ZYPTOL HOME — MODERN STUDIO ART, AIPAN MANDALA & MOLECULAR LAB RENDERER
 * ============================================================================
 * Provides:
 *   - getBrandMark()            -> Twin peak + sunrise + clean wave emblem
 *   - getMandanaPattern()       -> Authentic Uttarakhand Kumaoni Aipan chowki
 *                                  mandala (geru + chawal-peeth line art)
 *   - getProductIllustration()  -> Studio-lit matte D2C cleaning containers
 *   - getMoleculeSvg(formula)   -> Crisp skeletal/ball-and-stick SVG chemistry
 *                                  diagram for the split Quick-View Formula Lab
 *   - getFreeFromSymbol(label)  -> Chemical formula badge for "0% Free" pills
 * ============================================================================
 */

window.ZyptolArt = (function () {
  /**
   * Creative Twin Mountain Peaks + Sunrise Spark + Water-Wave Emblem
   */
  function getBrandMark(className = "") {
    return `
      <svg viewBox="0 0 48 48" class="${className}" aria-hidden="true">
        <defs>
          <linearGradient id="mtnBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0b1a15"/>
            <stop offset="100%" stop-color="#14362a"/>
          </linearGradient>
          <linearGradient id="mtnLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#d7f2e5"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#mtnBg)"/>
        <circle cx="31" cy="14" r="4.2" fill="#c8f169"/>
        <circle cx="31" cy="14" r="7.5" fill="#c8f169" opacity="0.18"/>
        <path d="M18 33 L29 18 L40 33 Z" fill="#1ea874"/>
        <path d="M29 18 L34.2 25 L31.2 24 L29 26.2 L26.5 24 L24.5 25 Z" fill="#c8f169" opacity="0.92"/>
        <path d="M7 33 L19.5 14 L31 33 Z" fill="url(#mtnLeft)"/>
        <path d="M19.5 14 L31 33 L20.5 33 L18.5 24 Z" fill="#a8d8c2" opacity="0.72"/>
        <path d="M6 34.5 Q15 30.5 24 34.5 T42 34.5" fill="none" stroke="#c8f169" stroke-width="2.1" stroke-linecap="round"/>
        <circle cx="12" cy="13" r="1.4" fill="#c8f169" opacity="0.85"/>
      </svg>
    `;
  }

  /**
   * Authentic Uttarakhand Kumaoni Aipan Art — Geru & Chawal-Peeth Mandala
   * Features concentric dotted borders, 16-petal lotus crown, scalloped toran
   * arches, double chowki square (Vasudhara / Lakshmi peeth geometry),
   * 8-point star, inner lotus, and sacred bindu dots.
   */
  function getMandanaPattern(className = "", variant = "geru") {
    const outerDots = Array.from({ length: 32 }, (_, i) => {
      const rad = (i * 360) / 32 * (Math.PI / 180);
      const x = 200 + Math.cos(rad) * 186;
      const y = 200 + Math.sin(rad) * 186;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 2 === 0 ? 2.6 : 1.5}" fill="currentColor" opacity="${i % 2 === 0 ? 0.95 : 0.7}"/>`;
    }).join("");

    const outerScallops = Array.from({ length: 16 }, (_, i) => {
      const a = i * 22.5;
      return `<g transform="rotate(${a} 200 200)">
        <path d="M200 18 Q216 32, 200 44 Q184 32, 200 18 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <path d="M200 24 Q209 32, 200 39 Q191 32, 200 24 Z" fill="currentColor" opacity="0.24"/>
        <path d="M200 44 C213 56, 212 72, 200 84 C188 72, 187 56, 200 44 Z" fill="none" stroke="currentColor" stroke-width="1.45"/>
        <circle cx="200" cy="64" r="2.8" fill="currentColor"/>
        <circle cx="200" cy="12" r="2.4" fill="currentColor"/>
        <line x1="200" y1="84" x2="200" y2="96" stroke="currentColor" stroke-width="1.2"/>
      </g>`;
    }).join("");

    const cornerMotifs = Array.from({ length: 8 }, (_, i) => {
      const a = i * 45 + 22.5;
      return `<g transform="rotate(${a} 200 200)">
        <polygon points="200,90 207,104 200,114 193,104" fill="none" stroke="currentColor" stroke-width="1.35"/>
        <circle cx="200" cy="103" r="1.9" fill="currentColor"/>
      </g>`;
    }).join("");

    const innerPetals = Array.from({ length: 8 }, (_, i) => {
      const a = i * 45;
      return `<g transform="rotate(${a} 200 200)">
        <path d="M200 116 C218 138, 218 156, 200 174 C182 156, 182 138, 200 116 Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.65"/>
        <path d="M200 128 C209 142, 209 152, 200 163 C191 152, 191 142, 200 128 Z" fill="none" stroke="currentColor" stroke-width="1"/>
        <circle cx="200" cy="147" r="3" fill="currentColor"/>
        <circle cx="200" cy="181" r="1.6" fill="currentColor"/>
      </g>`;
    }).join("");

    const geruBackdrop = variant === "geru"
      ? `<circle cx="200" cy="200" r="182" fill="url(#aipanGeru)" opacity="0.92"/>
         <circle cx="200" cy="200" r="126" fill="url(#aipanInner)" opacity="0.55"/>`
      : "";

    const uid = variant === "geru" ? "geru" : "line";

    return `
      <svg viewBox="0 0 400 400" class="${className}" aria-hidden="true">
        <defs>
          <radialGradient id="aipanGeru" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#8b2218" stop-opacity="0.95"/>
            <stop offset="68%" stop-color="#9e2a1e" stop-opacity="0.88"/>
            <stop offset="88%" stop-color="#7a1f16" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#7a1f16" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="aipanInner" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#c86b2a" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#8b2218" stop-opacity="0"/>
          </radialGradient>
        </defs>
        ${geruBackdrop}
        <!-- Concentric rice-paste Aipan rings -->
        <circle cx="200" cy="200" r="194" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 5"/>
        <circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="200" cy="200" r="170" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2 4"/>
        <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="200" cy="200" r="96" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
        ${outerDots}
        ${outerScallops}
        ${cornerMotifs}
        <!-- Traditional double chowki square (Shakti / Lakshmi Aipan base) -->
        <rect x="112" y="112" width="176" height="176" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <rect x="112" y="112" width="176" height="176" transform="rotate(45 200 200)" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <rect x="122" y="122" width="156" height="156" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 3"/>
        <rect x="122" y="122" width="156" height="156" transform="rotate(45 200 200)" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 3"/>
        ${innerPetals}
        <!-- Sacred Aipan core bindu & lotus ring -->
        <circle cx="200" cy="200" r="28" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="200" cy="200" r="20" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/>
        <circle cx="200" cy="200" r="9" fill="currentColor" data-aipan="${uid}"/>
      </svg>
    `;
  }

  /**
   * Studio Product SVG Renderer
   */
  function getProductIllustration(product) {
    const color = product.color || "#0f7a53";
    const cap = product.capColor || "#0b1a15";
    const bg = product.tintBg || "#eaf4ef";
    const uid = product.id;
    const shape = product.shape || "bottle";
    const catLabel = (product.category || "CARE").toUpperCase();
    const vol = product.volume || "";

    let capSvg = "";
    let bodySvg = "";

    if (shape === "spray") {
      capSvg = `
        <rect x="137" y="84" width="26" height="22" rx="3" fill="${cap}"/>
        <path d="M134 86 L134 69 C134 63, 140 58, 156 58 L178 58 L178 72 L156 75 L156 86 Z" fill="${cap}"/>
        <rect x="178" y="60" width="7" height="10" rx="2" fill="${color}"/>
        <path d="M136 74 L125 99 L131 101 L141 79 Z" fill="${cap}"/>
      `;
      bodySvg = `
        <path d="M104 146 C104 120, 124 108, 136 105 L164 105 C176 108, 196 120, 196 146 L196 266 C196 279, 187 286, 174 286 L126 286 C113 286, 104 279, 104 266 Z" fill="url(#body-${uid})"/>
        <path d="M104 146 C104 120, 124 108, 136 105 L164 105 C176 108, 196 120, 196 146 L196 154 L104 154 Z" fill="rgba(255,255,255,0.16)"/>
        <rect x="114" y="156" width="72" height="106" rx="10" fill="#ffffff"/>
        <rect x="122" y="166" width="26" height="7" rx="3.5" fill="${color}"/>
        <text x="122" y="191" font-family="Space Grotesk, system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="0.4" fill="#0b1a15">ZYPTOL</text>
        <text x="122" y="205" font-family="Inter, system-ui, sans-serif" font-size="7.2" font-weight="600" letter-spacing="1.2" fill="${color}">${catLabel}</text>
        <line x1="122" y1="216" x2="178" y2="216" stroke="#e3e8e5" stroke-width="1.2"/>
        <text x="122" y="232" font-family="Inter, system-ui, sans-serif" font-size="7" font-weight="500" fill="#52625b">${(product.scent || "FRESH").toUpperCase()}</text>
        <text x="122" y="247" font-family="Inter, system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0b1a15">${vol}</text>
        <rect x="111" y="128" width="9" height="140" rx="4.5" fill="rgba(255,255,255,0.22)"/>
      `;
    } else if (shape === "pump") {
      capSvg = `
        <rect x="135" y="84" width="30" height="22" rx="4" fill="${cap}"/>
        <g class="pump-head">
          <rect x="145" y="64" width="10" height="22" fill="${cap}"/>
          <path d="M138 64 L138 56 C138 53, 141 51, 144 51 L178 51 C182 51, 184 54, 184 57 L184 62 L152 62 L152 64 Z" fill="${cap}"/>
          <rect x="142" y="53" width="28" height="2.4" rx="1.2" fill="rgba(255,255,255,0.34)"/>
          <circle cx="182" cy="59" r="2.6" fill="#c8f169"/>
        </g>
      `;
      bodySvg = `
        <path d="M98 148 C98 118, 122 106, 134 104 L166 104 C178 106, 202 118, 202 148 L202 266 C202 279, 192 286, 180 286 L120 286 C108 286, 98 279, 98 266 Z" fill="url(#body-${uid})"/>
        <rect x="110" y="156" width="80" height="106" rx="12" fill="#ffffff"/>
        <circle cx="131" cy="175" r="7" fill="${color}"/>
        <circle cx="144" cy="175" r="4" fill="#c8f169"/>
        <text x="150" y="201" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-size="12.5" font-weight="700" letter-spacing="0.2" fill="#0b1a15">ZYPTOL</text>
        <text x="150" y="214" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="6.8" font-weight="700" letter-spacing="0.9" fill="${color}">${catLabel}</text>
        <line x1="122" y1="224" x2="178" y2="224" stroke="#e3e8e5" stroke-width="1.2"/>
        <text x="150" y="238" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="6.4" font-weight="500" fill="#52625b">${(product.scent || "FRESH").toUpperCase()}</text>
        <text x="150" y="252" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#0b1a15">${vol}</text>
        <rect x="106" y="132" width="10" height="134" rx="5" fill="rgba(255,255,255,0.24)"/>
      `;
    } else if (shape === "jug") {
      capSvg = `
        <rect x="108" y="64" width="38" height="28" rx="6" fill="${cap}"/>
        <rect x="114" y="69" width="26" height="5" rx="2.5" fill="rgba(255,255,255,0.22)"/>
      `;
      bodySvg = `
        <path d="M84 118 C84 98, 98 88, 114 88 L174 88 C202 88, 218 106, 218 134 L218 264 C218 279, 206 286, 192 286 L108 286 C94 286, 84 278, 84 264 Z" fill="url(#body-${uid})"/>
        <path d="M174 118 C191 118, 198 128, 198 148 L198 178 C198 190, 190 198, 178 198 L172 198 L172 118 Z" fill="${bg}"/>
        <rect x="95" y="142" width="72" height="122" rx="12" fill="#ffffff"/>
        <rect x="115" y="154" width="32" height="7" rx="3.5" fill="${color}"/>
        <text x="131" y="182" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#0b1a15">ZYPTOL</text>
        <text x="131" y="196" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="6.4" font-weight="700" letter-spacing="0.8" fill="${color}">${catLabel}</text>
        <line x1="106" y1="208" x2="156" y2="208" stroke="#e3e8e5" stroke-width="1.2"/>
        <text x="131" y="226" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="6.4" font-weight="600" fill="#52625b">45+ LOADS</text>
        <text x="131" y="246" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0b1a15">${vol}</text>
        <rect x="91" y="114" width="7" height="150" rx="3.5" fill="rgba(255,255,255,0.22)"/>
      `;
    } else {
      capSvg = `
        <rect x="131" y="64" width="38" height="30" rx="5" fill="${cap}"/>
        <line x1="136" y1="74" x2="164" y2="74" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <line x1="136" y1="82" x2="164" y2="82" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      `;
      bodySvg = `
        <path d="M102 132 C102 108, 122 94, 136 92 L164 92 C178 94, 198 108, 198 132 L198 266 C198 279, 189 286, 176 286 L124 286 C111 286, 102 279, 102 266 Z" fill="url(#body-${uid})"/>
        <rect x="112" y="148" width="76" height="114" rx="12" fill="#ffffff"/>
        <rect x="122" y="160" width="56" height="22" rx="6" fill="${bg}"/>
        <text x="150" y="175" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="7.5" font-weight="700" letter-spacing="1.2" fill="${color}">${catLabel}</text>
        <text x="150" y="205" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-size="14" font-weight="700" letter-spacing="0.4" fill="#0b1a15">ZYPTOL</text>
        <text x="150" y="220" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="7" font-weight="500" fill="#52625b">${(product.scent || "FRESH").toUpperCase()}</text>
        <line x1="126" y1="230" x2="174" y2="230" stroke="#e3e8e5" stroke-width="1.2"/>
        <text x="150" y="248" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="9" font-weight="700" fill="#0b1a15">${vol}</text>
        <rect x="110" y="122" width="10" height="146" rx="5" fill="rgba(255,255,255,0.22)"/>
      `;
    }

    return `
      <svg viewBox="0 0 300 320" class="product-svg" role="img" aria-label="${product.imageAlt || product.name}">
        <defs>
          <radialGradient id="stage-${uid}" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="${bg}"/>
          </radialGradient>
          <linearGradient id="body-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${cap}" stop-opacity="0.92"/>
            <stop offset="18%" stop-color="${color}"/>
            <stop offset="72%" stop-color="${color}"/>
            <stop offset="100%" stop-color="${cap}" stop-opacity="0.82"/>
          </linearGradient>
        </defs>
        <rect width="300" height="320" fill="url(#stage-${uid})"/>
        <circle cx="150" cy="176" r="92" fill="#ffffff" fill-opacity="0.55"/>
        <circle cx="232" cy="72" r="22" fill="${color}" fill-opacity="0.1"/>
        <circle cx="64" cy="242" r="14" fill="#c8f169" fill-opacity="0.32"/>
        <ellipse cx="150" cy="291" rx="68" ry="10" fill="rgba(11,26,21,0.14)"/>
        <ellipse cx="150" cy="288" rx="46" ry="5" fill="rgba(11,26,21,0.18)"/>
        ${capSvg}
        ${bodySvg}
      </svg>
    `;
  }

  /**
   * Creative Molecular Structure Diagrams (SVG) for Chemical Formula Lab
   * Matches real bonding silhouettes for each chemical formula in config.js
   */
  function getMoleculeSvg(formula, accent = "#c8f169") {
    const f = String(formula || "").replace(/[₀-₉]/g, (ch) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(ch)));
    const bond = `stroke="rgba(255,255,255,0.68)" stroke-width="2" stroke-linecap="round"`;
    const node = (cx, cy, r, fill, txt = "") => `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#0b1a15" stroke-width="1.4"/>
      ${txt ? `<text x="${cx}" y="${cy + 3.2}" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="8.5" font-weight="700" fill="#0b1a15">${txt}</text>` : ""}
    `;

    // H2O bent geometry
    if (f === "H2O") {
      return `<svg viewBox="0 0 110 72" class="mol-svg" aria-hidden="true">
        <line x1="55" y1="26" x2="28" y2="52" ${bond}/>
        <line x1="55" y1="26" x2="82" y2="52" ${bond}/>
        ${node(55, 26, 13, accent, "O")}
        ${node(28, 52, 9.5, "#ffffff", "H")}
        ${node(82, 52, 9.5, "#ffffff", "H")}
        <text x="55" y="67" text-anchor="middle" font-size="7" fill="rgba(255,255,255,0.55)" font-family="Inter,sans-serif">104.5°</text>
      </svg>`;
    }

    // Ionic crystal lattice (NaCl / NaHCO3 / Na3C6H5O7)
    if (f === "NaCl" || f === "NaHCO3") {
      return `<svg viewBox="0 0 110 72" class="mol-svg" aria-hidden="true">
        <line x1="28" y1="20" x2="82" y2="20" ${bond}/>
        <line x1="28" y1="52" x2="82" y2="52" ${bond}/>
        <line x1="28" y1="20" x2="28" y2="52" ${bond}/>
        <line x1="82" y1="20" x2="82" y2="52" ${bond}/>
        <line x1="28" y1="20" x2="82" y2="52" stroke="${accent}" stroke-width="1.2" stroke-dasharray="3 3"/>
        ${node(28, 20, 11, accent, "Na⁺")}
        ${node(82, 20, 11, "#7ce3d6", f === "NaCl" ? "Cl⁻" : "O⁻")}
        ${node(28, 52, 11, "#7ce3d6", f === "NaCl" ? "Cl⁻" : "C")}
        ${node(82, 52, 11, accent, f === "NaCl" ? "Na⁺" : "H")}
      </svg>`;
    }

    // Ring terpene / cyclic actives (Limonene, Menthol, Eucalyptol, Citral, Linalool, Sage)
    if (/C10H|C15H|ENZ/.test(f)) {
      return `<svg viewBox="0 0 110 72" class="mol-svg" aria-hidden="true">
        <polygon points="55,10 78,23 78,49 55,62 32,49 32,23" fill="none" stroke="${accent}" stroke-width="2.2"/>
        <line x1="55" y1="16" x2="72" y2="26" stroke="#ffffff" stroke-width="1.4" opacity="0.65"/>
        <line x1="78" y1="49" x2="96" y2="58" ${bond}/>
        <line x1="32" y1="23" x2="14" y2="14" ${bond}/>
        ${node(55, 10, 7.5, "#ffffff", "C")}
        ${node(78, 23, 7.5, "#ffffff", "C")}
        ${node(78, 49, 7.5, accent, "C")}
        ${node(55, 62, 7.5, "#ffffff", "C")}
        ${node(32, 49, 7.5, "#ffffff", "C")}
        ${node(32, 23, 7.5, accent, "C")}
        ${node(96, 58, 7, "#7ce3d6", "O")}
        ${node(14, 14, 6.5, "#d9f887", "R")}
      </svg>`;
    }

    // Glucoside / polysaccharide / surfactant chain + ring
    if (/C16H32|C14H28|C12H24|C8H16|C6H10|C19H38/.test(f)) {
      return `<svg viewBox="0 0 110 72" class="mol-svg" aria-hidden="true">
        <polygon points="28,22 44,16 54,30 46,48 26,48 18,34" fill="none" stroke="${accent}" stroke-width="2"/>
        <polyline points="54,30 68,24 80,38 94,28 102,42" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="2" stroke-linejoin="round"/>
        ${node(28, 22, 6.5, accent, "O")}
        ${node(54, 30, 6.5, "#ffffff", "C")}
        ${node(68, 24, 6.5, "#7ce3d6", "O")}
        ${node(80, 38, 6.5, "#ffffff", "C")}
        ${node(94, 28, 6.5, accent, f.includes("N") ? "N" : "C")}
        ${node(102, 42, 6, "#d9f887", "H")}
      </svg>`;
    }

    // Acids / Humectants / Alcohols (C6H8O7, C3H8O3, C3H6O3, C2H5OH, CH3COOH)
    if (/C6H8|C3H8|C3H6|C2H5|CH3|Na3C6/.test(f)) {
      return `<svg viewBox="0 0 110 72" class="mol-svg" aria-hidden="true">
        <line x1="22" y1="36" x2="46" y2="36" ${bond}/>
        <line x1="46" y1="36" x2="68" y2="20" ${bond}/>
        <line x1="46" y1="36" x2="68" y2="52" ${bond}/>
        <line x1="68" y1="20" x2="90" y2="32" ${bond}/>
        <line x1="68" y1="52" x2="90" y2="52" stroke="${accent}" stroke-width="1.8" stroke-dasharray="3 2"/>
        ${node(22, 36, 8.5, "#7ce3d6", "O")}
        ${node(46, 36, 9, "#ffffff", "C")}
        ${node(68, 20, 8.5, accent, "O")}
        ${node(68, 52, 8.5, "#ffffff", "C")}
        ${node(90, 32, 7.5, "#d9f887", "H")}
        ${node(90, 52, 7.5, "#f3c75c", "O")}
      </svg>`;
    }

    // Long lipid / sulfate / polymer chain (C12H25OSO3, C26H54O8, C19H36O2, C16H34, C30H60O2)
    return `<svg viewBox="0 0 110 72" class="mol-svg" aria-hidden="true">
      <polyline points="12,44 26,24 40,44 54,24 68,44 82,24 96,40" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="82" y1="24" x2="82" y2="10" stroke="${accent}" stroke-width="2"/>
      ${node(12, 44, 6.5, "#ffffff", "C")}
      ${node(26, 24, 6.5, "#ffffff", "C")}
      ${node(40, 44, 6.5, "#ffffff", "C")}
      ${node(54, 24, 6.5, accent, "C")}
      ${node(68, 44, 6.5, "#ffffff", "C")}
      ${node(82, 24, 8, f.includes("S") ? "#f3c75c" : "#7ce3d6", f.includes("S") ? "S" : "O")}
      ${node(96, 40, 7.5, accent, "O⁻")}
      ${node(82, 10, 5.5, "#ffffff", "O")}
    </svg>`;
  }

  function getFreeFromSymbol(label) {
    const k = String(label || "").toLowerCase();
    if (k.includes("chlorine")) return "Cl₂";
    if (k.includes("ammonia")) return "NH₃";
    if (k.includes("phosphate")) return "PO₄³⁻";
    if (k.includes("bleach")) return "NaClO";
    if (k.includes("paraben")) return "C₇H₆O₃";
    if (k.includes("sulfate") || k.includes("sls")) return "SO₄²⁻";
    if (k.includes("caustic")) return "NaOH";
    if (k.includes("hydrochloric")) return "HCl";
    if (k.includes("silicone")) return "SiO₂";
    if (k.includes("voc")) return "VOC";
    if (k.includes("triclosan")) return "C₁₂H₇Cl₃O₂";
    if (k.includes("petroleum")) return "CₙH₂ₙ₊₂";
    if (k.includes("dye")) return "AZO";
    if (k.includes("fume") || k.includes("odor")) return "NOₓ";
    if (k.includes("brightener")) return "OBAs";
    return "0%";
  }

  function getChemRoleCode(role) {
    const r = String(role || "").toLowerCase();
    if (r.includes("carrier") || r.includes("base") || r.includes("rinse")) return "SOLVENT";
    if (r.includes("foam") || r.includes("dirt") || r.includes("emulsif") || r.includes("stain") || r.includes("lift")) return "SURFACTANT";
    if (r.includes("oil") || r.includes("grease") || r.includes("gloss") || r.includes("coat") || r.includes("glow")) return "EMULSIFIER";
    if (r.includes("acid") || r.includes("ph") || r.includes("scale") || r.includes("scum") || r.includes("haze")) return "pH BUFFER";
    if (r.includes("skin") || r.includes("hydrat") || r.includes("moisture") || r.includes("calm")) return "HUMECTANT";
    if (r.includes("enzyme") || r.includes("protein")) return "ENZYME";
    if (r.includes("water") || r.includes("salt") || r.includes("viscosity")) return "CHELATOR";
    if (r.includes("vapor") || r.includes("breeze") || r.includes("fresh") || r.includes("finish")) return "ESSENCE";
    return "ACTIVE";
  }

  return {
    getBrandMark,
    getMandanaPattern,
    getProductIllustration,
    getMoleculeSvg,
    getFreeFromSymbol,
    getChemRoleCode
  };
})();
