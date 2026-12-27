// Paket Avatar Vektor Muslimah Berhijab & Mahasiswa PTKIN (Data URI tajam, cepat, 100% berhijab/sopan)

const toSvgDataUri = (svg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;

// 1. Siti Aisyah Putri — Muslimah Berhijab Hijau Zamrud
export const AVATAR_HIJAB_EMERALD = toSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D1FAE5"/>
      <stop offset="100%" stop-color="#6EE7B7"/>
    </linearGradient>
    <linearGradient id="hijab" x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="55%" stop-color="#065F46"/>
      <stop offset="100%" stop-color="#022C22"/>
    </linearGradient>
    <linearGradient id="hijabFold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10B981"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="100" fill="url(#bg)"/>
  <circle cx="100" cy="96" r="76" fill="#ECFDF5" opacity="0.45"/>

  <!-- Bahu & Busana Muslimah -->
  <path d="M26,200 C30,154 60,142 100,142 C140,142 170,154 174,200 Z" fill="#F8FAFC"/>
  <!-- Kerudung / Khimar Menutup Dada -->
  <path d="M36,200 C40,146 54,116 54,88 C54,50 74,30 100,30 C126,30 146,50 146,88 C146,116 160,146 164,200 Z" fill="url(#hijab)"/>
  <!-- Lipatan Khimar Elegan di Dada -->
  <path d="M52,148 C68,176 132,176 148,148 C144,178 134,194 100,196 C66,194 56,178 52,148 Z" fill="url(#hijabFold)"/>
  <path d="M64,126 C78,154 122,154 136,126" fill="none" stroke="#10B981" stroke-width="2.2" opacity="0.55"/>

  <!-- Wajah Cerah & Ramah -->
  <path d="M69,83 C69,65 82,58 100,58 C118,58 131,65 131,83 C131,107 118,124 100,124 C82,124 69,107 69,83 Z" fill="#FDE4CE"/>
  <!-- Ciput / Inner Hijab Rapi di Dahi -->
  <path d="M70,74 C76,54 124,54 130,74 C118,65 82,65 70,74 Z" fill="#ECFDF5"/>
  <!-- Frame Pipi Hijab Rapi -->
  <path d="M66,74 C64,98 73,120 100,126 C127,120 136,98 134,74 C138,88 137,118 100,132 C63,118 62,88 66,74 Z" fill="#064E3B" opacity="0.32"/>

  <!-- Alis Lembut -->
  <path d="M78,80 Q86,76 92,79" fill="none" stroke="#451A03" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M108,79 Q114,76 122,80" fill="none" stroke="#451A03" stroke-width="2.2" stroke-linecap="round"/>

  <!-- Mata Ramah Bercahaya -->
  <circle cx="85" cy="89" r="3.8" fill="#291509"/>
  <circle cx="115" cy="89" r="3.8" fill="#291509"/>
  <circle cx="86.3" cy="87.7" r="1.2" fill="#FFFFFF"/>
  <circle cx="116.3" cy="87.7" r="1.2" fill="#FFFFFF"/>

  <!-- Rona Pipi Halus -->
  <ellipse cx="78" cy="99" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.45"/>
  <ellipse cx="122" cy="99" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.45"/>

  <!-- Hidung & Senyum Manis -->
  <path d="M99,93 Q101.5,98 99.5,101" fill="none" stroke="#D99B78" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M91,108 Q100,115 109,108" fill="none" stroke="#BE123C" stroke-width="2.4" stroke-linecap="round"/>

  <!-- Bros Kecil Emas di Khimar -->
  <circle cx="124" cy="146" r="3.2" fill="#FBBF24" stroke="#FEF3C7" stroke-width="1"/>
</svg>
`);

// 2. Muslimah Berhijab Berkacamata (Teal Sage)
export const AVATAR_HIJAB_GLASSES = toSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#A7F3D0"/>
    </linearGradient>
    <linearGradient id="hj2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F766E"/>
      <stop offset="100%" stop-color="#134E4A"/>
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="100" fill="url(#bg2)"/>
  <path d="M28,200 C34,152 62,142 100,142 C138,142 166,152 172,200 Z" fill="#ECFDF5"/>
  <path d="M36,200 C40,146 54,116 54,88 C54,50 74,30 100,30 C126,30 146,50 146,88 C146,116 160,146 164,200 Z" fill="url(#hj2)"/>
  <path d="M67,76 C73,54 127,54 133,76 C120,66 80,66 67,76 Z" fill="#FFFFFF"/>
  <path d="M68,82 C68,65 82,58 100,58 C118,58 132,65 132,82 C132,107 118,124 100,124 C82,124 68,107 68,82 Z" fill="#FDE4CE"/>
  <path d="M78,79 Q85,76 92,79" fill="none" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
  <path d="M108,79 Q115,76 122,79" fill="none" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
  <circle cx="85" cy="89" r="3.4" fill="#291509"/>
  <circle cx="115" cy="89" r="3.4" fill="#291509"/>
  <!-- Kacamata Bulat Estetik -->
  <circle cx="85" cy="89" r="9.5" fill="none" stroke="#D97706" stroke-width="2"/>
  <circle cx="115" cy="89" r="9.5" fill="none" stroke="#D97706" stroke-width="2"/>
  <line x1="94.5" y1="89" x2="105.5" y2="89" stroke="#D97706" stroke-width="2"/>
  <path d="M91,108 Q100,114 109,108" fill="none" stroke="#BE123C" stroke-width="2.3" stroke-linecap="round"/>
</svg>
`);

// 3. Muslimah Berhijab Cream Pastel (Elegan untuk Mentor / Siswi)
export const AVATAR_HIJAB_CREAM = toSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#065F46"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
    <linearGradient id="hj3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="100" fill="url(#bg3)"/>
  <path d="M36,200 C40,146 54,116 54,88 C54,50 74,30 100,30 C126,30 146,50 146,88 C146,116 160,146 164,200 Z" fill="url(#hj3)"/>
  <path d="M52,150 C70,176 130,176 148,150 C144,180 132,196 100,198 C68,196 56,180 52,150 Z" fill="#F59E0B" opacity="0.28"/>
  <path d="M67,76 C73,54 127,54 133,76 C120,66 80,66 67,76 Z" fill="#FFFFFF"/>
  <path d="M68,82 C68,65 82,58 100,58 C118,58 132,65 132,82 C132,107 118,124 100,124 C82,124 68,107 68,82 Z" fill="#FDE4CE"/>
  <path d="M78,80 Q85,76 92,79" fill="none" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
  <path d="M108,79 Q115,76 122,80" fill="none" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
  <circle cx="85" cy="89" r="3.6" fill="#291509"/>
  <circle cx="115" cy="89" r="3.6" fill="#291509"/>
  <circle cx="86.2" cy="87.8" r="1.1" fill="#FFFFFF"/>
  <circle cx="116.2" cy="87.8" r="1.1" fill="#FFFFFF"/>
  <ellipse cx="78" cy="99" rx="5" ry="3" fill="#FDA4AF" opacity="0.45"/>
  <ellipse cx="122" cy="99" rx="5" ry="3" fill="#FDA4AF" opacity="0.45"/>
  <path d="M91,108 Q100,115 109,108" fill="none" stroke="#BE123C" stroke-width="2.3" stroke-linecap="round"/>
</svg>
`);

// 4. Mahasiswa Putra Berpeci & Baju Koko Hijau
export const AVATAR_IKHWAN_PECI = toSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <rect width="200" height="200" rx="100" fill="#D1FAE5"/>
  <path d="M32,200 C36,150 64,138 100,138 C136,138 164,150 168,200 Z" fill="#065F46"/>
  <path d="M88,138 L100,158 L112,138 Z" fill="#FFFFFF"/>
  <rect x="88" y="118" width="24" height="24" rx="8" fill="#F8D8BE"/>
  <path d="M68,84 C68,64 82,54 100,54 C118,54 132,64 132,84 C132,110 118,126 100,126 C82,126 68,110 68,84 Z" fill="#FDE4CE"/>
  <!-- Rambut & Peci / Songkok Hitam Rapi -->
  <path d="M66,72 L134,72 L130,42 C128,36 72,36 70,42 Z" fill="#0F172A"/>
  <rect x="67" y="66" width="66" height="5" fill="#F59E0B" opacity="0.75"/>
  <path d="M78,82 Q85,79 92,81" fill="none" stroke="#291509" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M108,81 Q115,79 122,82" fill="none" stroke="#291509" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="85" cy="91" r="3.6" fill="#291509"/>
  <circle cx="115" cy="91" r="3.6" fill="#291509"/>
  <path d="M91,109 Q100,115 109,109" fill="none" stroke="#9A3412" stroke-width="2.3" stroke-linecap="round"/>
</svg>
`);

export const ISLAMIC_AVATAR_PRESETS = [
  AVATAR_HIJAB_EMERALD,
  AVATAR_HIJAB_GLASSES,
  AVATAR_HIJAB_CREAM,
  AVATAR_IKHWAN_PECI
];
