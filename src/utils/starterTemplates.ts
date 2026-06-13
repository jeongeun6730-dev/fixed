import { PosterCategory } from '../types';

export interface PosterTemplate {
  title: string;
  category: PosterCategory;
  description: string;
  imageUrl: string;
}

// Generative clean SVG posters encoded as super-crisp, high-fidelity SVG Data URLs
export const starterTemplates: PosterTemplate[] = [
  {
    title: "NEUE SYSTEMIK",
    category: "Typography",
    description: "An homage to the Swiss Style and Josef Müller-Brockmann. It features a strict mathematical grid, asymmetric composition, and unjustified text set in Space Grotesk. Designed for the 2026 Zurich Typography Symposium.",
    imageUrl: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200">
        <rect width="800" height="1200" fill="#EAEAEA"/>
        <!-- Grid Lines -->
        <line x1="100" y1="0" x2="100" y2="1200" stroke="#CCCCCC" stroke-width="1" stroke-dasharray="4,4"/>
        <line x1="300" y1="0" x2="300" y2="1200" stroke="#CCCCCC" stroke-width="1" stroke-dasharray="4,4"/>
        <line x1="500" y1="0" x2="500" y2="1200" stroke="#CCCCCC" stroke-width="1" stroke-dasharray="4,4"/>
        <line x1="700" y1="0" x2="700" y2="1200" stroke="#CCCCCC" stroke-width="1" stroke-dasharray="4,4"/>
        <line x1="0" y1="150" x2="800" y2="150" stroke="#CCCCCC" stroke-width="1" />
        <line x1="0" y1="950" x2="800" y2="950" stroke="#CCCCCC" stroke-width="1" />
        
        <!-- Large Typo -->
        <text x="100" y="380" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="210" fill="#000000" letter-spacing="-5">NEUE</text>
        <text x="100" y="560" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="160" fill="#000000" letter-spacing="-5">SYST-</text>
        <text x="100" y="745" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="210" fill="#000000" letter-spacing="-5">EMIK</text>
        
        <!-- Accents -->
        <rect x="500" y="800" width="200" height="15" fill="#000000"/>
        
        <!-- Small Swiss Text blocks -->
        <text x="100" y="100" font-family="'JetBrains Mono', monospace" font-size="12" fill="#555555" font-weight="500">POSTER ARCHIVE // NO.01</text>
        <text x="700" y="100" font-family="'JetBrains Mono', monospace" font-size="12" fill="#555555" font-weight="500" text-anchor="end">ZURICH (CH) 2026</text>
        
        <text x="100" y="1010" font-family="'Space Grotesk', sans-serif" font-weight="600" font-size="20" fill="#000000">INTERACTION ET CONCEPTION</text>
        <text x="100" y="1040" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" fill="#666666" width="300">
          La grille modulaire comme outil d'expression absolue. 
          Un alignement asymétrique sur l'axe de 100mm.
        </text>

        <text x="500" y="1010" font-family="'Space Grotesk', sans-serif" font-weight="600" font-size="20" fill="#000000">TYPOGRAPHY SEMINAR</text>
        <text x="500" y="1040" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" fill="#666666">
          June 12-15, 2026. Salle d'Exposition.
          Gratis Admission / Open to Academics.
        </text>
      </svg>
    `)}`
  },
  {
    title: "STRUCTURES DE L'ESPACE",
    category: "Form",
    description: "An exploration of tension, weight, and visual balance. Features nested circles and high-contrast lines that draw the eye toward the center of gravity, illustrating the formal theory of visual weight.",
    imageUrl: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200">
        <rect width="800" height="1200" fill="#FFFFFF"/>
        <!-- Fine horizontal lines representing space coordinate limits -->
        <line x1="50" y1="50" x2="750" y2="50" stroke="#111111" stroke-width="2"/>
        <line x1="50" y1="1150" x2="750" y2="1150" stroke="#111111" stroke-width="2"/>
        
        <!-- Geometric Form Composition -->
        <circle cx="400" cy="550" r="280" fill="none" stroke="#222222" stroke-width="40" />
        <circle cx="400" cy="550" r="180" fill="#111111" />
        <circle cx="400" cy="550" r="90" fill="#FFFFFF" />
        <circle cx="400" cy="550" r="40" fill="#000000" />
        
        <!-- Slicing Line -->
        <line x1="120" y1="270" x2="680" y2="830" stroke="#FFFFFF" stroke-width="12" />
        <line x1="120" y1="270" x2="680" y2="830" stroke="#000000" stroke-width="4" />
        
        <!-- Floating Numbers -->
        <text x="100" y="200" font-family="'Space Grotesk', sans-serif" font-weight="300" font-size="100" fill="#111111">02</text>
        <text x="630" y="990" font-family="'Space Grotesk', sans-serif" font-weight="300" font-size="100" fill="#111111" text-anchor="end">45°</text>
        
        <!-- Metadata -->
        <text x="50" y="1100" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="28" fill="#000000">STRUCTURES DE L'ESPACE / GEOMETRIE</text>
        <text x="50" y="1125" font-family="'JetBrains Mono', monospace" font-size="12" fill="#666666">SWISS GRAPHICS TRILOGY PART II. INSPIRED BY MAX BILL.</text>
      </svg>
    `)}`
  },
  {
    title: "CONTRAST & DENSITY",
    category: "Image",
    description: "A digital halftone rendering and architectural lighting study. This work observes how fine vertical lines produce the illusion of shadow and depth when juxtaposed with solid grid blocks.",
    imageUrl: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200">
        <rect width="800" height="1200" fill="#111111"/>
        
        <!-- Swiss Grid Marks -->
        <circle cx="50" cy="50" r="3" fill="#FFFFFF"/>
        <circle cx="750" cy="50" r="3" fill="#FFFFFF"/>
        <circle cx="50" cy="1150" r="3" fill="#FFFFFF"/>
        <circle cx="750" cy="1150" r="3" fill="#FFFFFF"/>
        
        <!-- Vertical Slats & Contrast Gradients -->
        <g opacity="0.95">
          <rect x="150" y="150" width="40" height="800" fill="#FFFFFF" />
          <rect x="210" y="150" width="30" height="800" fill="#E0E0E0" />
          <rect x="260" y="150" width="20" height="800" fill="#CCCCCC" />
          <rect x="300" y="150" width="15" height="800" fill="#999999" />
          <rect x="335" y="150" width="12" height="800" fill="#777777" />
          <rect x="367" y="150" width="10" height="800" fill="#555555" />
          <rect x="397" y="150" width="8" height="800" fill="#444444" />
          
          <!-- Symmetrical Block on right -->
          <rect x="610" y="150" width="40" height="800" fill="#FFFFFF" />
          <rect x="560" y="150" width="30" height="800" fill="#E0E0E0" />
          <rect x="520" y="150" width="20" height="800" fill="#CCCCCC" />
          <rect x="485" y="150" width="15" height="800" fill="#999999" />
          <rect x="453" y="150" width="12" height="800" fill="#777777" />
          <rect x="423" y="150" width="10" height="800" fill="#555555" />
        </g>
        
        <!-- Absolute technical text -->
        <text x="150" y="1000" font-family="'Space Grotesk', sans-serif" font-weight="600" font-size="36" fill="#FFFFFF" letter-spacing="-1">LIGHT &amp; SHADOW // CONTRAST ARCHIVE</text>
        <text x="150" y="1035" font-family="'JetBrains Mono', monospace" font-size="14" fill="#999999">> EMISSION INDEX: 98.42% // DENSITY COEFFICIENT: ALPHA_0.8</text>
        <text x="150" y="1065" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" fill="#666666">Exploring vertical division and frequency modulation. Grayscale only compilation.</text>
      </svg>
    `)}`
  }
];
