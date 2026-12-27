import React from 'react';

/**
 * High-detail editorial vector illustration of an Indonesian Islamic University Grand Mosque
 * featuring 3D-shaded ribbed ogee domes, golden crescent finials, twin tiered minarets,
 * pointed Islamic arcades, sunlit clouds, and layered campus trees.
 */
export const GrandMosqueIllustration = ({ className = '' }) => {
  const renderMinaret = (cx, scale = 1, idPrefix = 'min') => {
    const baseY = 260;
    return (
      <g transform={`translate(${cx}, ${baseY}) scale(${scale}) translate(${-cx}, ${-baseY})`}>
        {/* Plinth base */}
        <rect
          x={cx - 14}
          y={214}
          width={28}
          height={46}
          rx={2}
          fill={`url(#${idPrefix}-marble)`}
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <rect x={cx - 16} y={211} width={32} height={4} rx={1.5} fill="#059669" />

        {/* Main tower shaft */}
        <rect
          x={cx - 10.5}
          y={114}
          width={21}
          height={98}
          fill={`url(#${idPrefix}-marble)`}
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        {/* Right-side 3D shadow on shaft */}
        <rect x={cx + 3} y={114} width={7.5} height={98} fill="#CBD5E1" opacity="0.38" />

        {/* Decorative emerald bands */}
        <rect x={cx - 10.5} y={132} width={21} height={3} fill="#10B981" />
        <rect x={cx - 10.5} y={182} width={21} height={3} fill="#10B981" />

        {/* Vertical arched slit windows */}
        <path
          d={`M${cx - 3},168 L${cx - 3},148 C${cx - 3},143 ${cx + 3},143 ${cx + 3},148 L${cx + 3},168 Z`}
          fill="#064E3B"
        />
        <path
          d={`M${cx - 3},205 L${cx - 3},192 C${cx - 3},188 ${cx + 3},188 ${cx + 3},192 L${cx + 3},205 Z`}
          fill="#064E3B"
        />
        <path
          d={`M${cx - 4},252 L${cx - 4},228 C${cx - 4},222 ${cx + 4},222 ${cx + 4},228 L${cx + 4},252 Z`}
          fill="#065F46"
        />

        {/* Corbelled Balcony (Sherefe) */}
        <polygon
          points={`${cx - 11},114 ${cx + 11},114 ${cx + 16},107 ${cx - 16},107`}
          fill="#047857"
        />
        <rect
          x={cx - 17}
          y={102}
          width={34}
          height={5.5}
          rx={1.5}
          fill="#F8FAFC"
          stroke="#059669"
          strokeWidth="1"
        />
        <rect x={cx - 15} y={103.5} width={30} height={2} fill="#F59E0B" opacity="0.85" />

        {/* Upper lantern */}
        <rect
          x={cx - 7.5}
          y={74}
          width={15}
          height={28}
          fill={`url(#${idPrefix}-marble)`}
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        <path
          d={`M${cx - 3.5},98 L${cx - 3.5},83 C${cx - 3.5},78 ${cx + 3.5},78 ${cx + 3.5},83 L${cx + 3.5},98 Z`}
          fill="#064E3B"
        />

        {/* Pointed Islamic Onion Dome Cap */}
        <path
          d={`M${cx - 9.5},74 C${cx - 12},62 ${cx - 4},53 ${cx},42 C${cx + 4},53 ${cx + 12},62 ${cx + 9.5},74 Z`}
          fill={`url(#${idPrefix}-dome)`}
          stroke="#047857"
          strokeWidth="0.9"
        />

        {/* Golden Spire & Crescent Finial */}
        <line x1={cx} y1={28} x2={cx} y2={43} stroke="#D97706" strokeWidth="1.6" />
        <circle cx={cx} cy={38} r={2} fill="#FBBF24" />
        <circle cx={cx} cy={33.5} r={1.4} fill="#FBBF24" />
        <path
          d={`M${cx - 3},26 A3.4,3.4 0 1,0 ${cx + 3},26 A2.6,2.6 0 1,1 ${cx - 3},26 Z`}
          fill="#F59E0B"
        />
      </g>
    );
  };

  const renderSideDome = (cx) => (
    <g>
      {/* Drum sitting cleanly atop roof parapet (y=162) */}
      <rect
        x={cx - 26}
        y={148}
        width={52}
        height={14}
        rx={2}
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="1"
      />
      {[-16, -8, 0, 8, 16].map((dx, i) => (
        <rect
          key={i}
          x={cx + dx - 2}
          y={152}
          width={4}
          height={7}
          rx={2}
          fill="#065F46"
        />
      ))}
      {/* Ogee Onion Dome */}
      <path
        d={`M${cx - 30},149 C${cx - 34},127 ${cx - 12},114 ${cx},101 C${cx + 12},114 ${cx + 34},127 ${cx + 30},149 Z`}
        fill="url(#min-dome)"
        stroke="#047857"
        strokeWidth="1"
      />
      {/* Dome Ribs */}
      <path
        d={`M${cx - 15},149 C${cx - 16},130 ${cx - 6},116 ${cx},102`}
        fill="none"
        stroke="#A7F3D0"
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d={`M${cx + 15},149 C${cx + 16},130 ${cx + 6},116 ${cx},102`}
        fill="none"
        stroke="#064E3B"
        strokeWidth="1"
        opacity="0.3"
      />
      {/* Finial */}
      <line x1={cx} y1={89} x2={cx} y2={102} stroke="#D97706" strokeWidth="1.6" />
      <circle cx={cx} cy={97} r={2.2} fill="#FBBF24" />
    </g>
  );

  const renderPointedArch = (cx, topY, bottomY, halfW) => (
    <g key={cx}>
      {/* Outer decorative arch trim */}
      <path
        d={`M${cx - halfW - 2.5},${bottomY} L${cx - halfW - 2.5},${topY + 14} C${cx - halfW - 2.5},${topY + 4} ${cx - 4},${topY - 2} ${cx},${topY - 5} C${cx + 4},${topY - 2} ${cx + halfW + 2.5},${topY + 4} ${cx + halfW + 2.5},${topY + 14} L${cx + halfW + 2.5},${bottomY} Z`}
        fill="#D1FAE5"
      />
      {/* Deep emerald recessed arch */}
      <path
        d={`M${cx - halfW},${bottomY} L${cx - halfW},${topY + 15} C${cx - halfW},${topY + 6} ${cx - 3},${topY + 1} ${cx},${topY - 2} C${cx + 3},${topY + 1} ${cx + halfW},${topY + 6} ${cx + halfW},${topY + 15} L${cx + halfW},${bottomY} Z`}
        fill="url(#arch-depth)"
      />
      {/* Warm inner sanctuary glow */}
      <path
        d={`M${cx - halfW + 4},${bottomY} L${cx - halfW + 4},${topY + 20} C${cx - halfW + 4},${topY + 13} ${cx},${topY + 8} ${cx},${topY + 8} C${cx},${topY + 8} ${cx + halfW - 4},${topY + 13} ${cx + halfW - 4},${topY + 20} L${cx + halfW - 4},${bottomY} Z`}
        fill="#FDE68A"
        opacity="0.22"
      />
    </g>
  );

  return (
    <svg
      viewBox="85 6 530 280"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Sunlit Halo */}
        <radialGradient id="sun-halo" cx="58%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ECFDF5" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0" />
        </radialGradient>

        {/* 3D Emerald Grand Dome Gradient */}
        <linearGradient id="grand-dome" x1="18%" y1="12%" x2="85%" y2="92%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="38%" stopColor="#10B981" />
          <stop offset="78%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>

        <linearGradient id="min-dome" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>

        {/* Cream-White Marble Gradient */}
        <linearGradient id="min-marble" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>

        {/* Deep Recessed Arch */}
        <linearGradient id="arch-depth" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#022C22" />
          <stop offset="55%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>

        {/* Tree Foliage Gradient */}
        <linearGradient id="tree-bright" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
        <linearGradient id="tree-deep" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>

      {/* 1. Sunlit Atmosphere & Soft Clouds */}
      <circle cx="360" cy="118" r="145" fill="url(#sun-halo)" />

      {/* Drifting Clouds */}
      <g fill="#FFFFFF" opacity="0.72">
        <path d="M105,76 C105,66 118,62 126,66 C132,56 150,56 156,66 C166,65 174,72 172,79 L105,79 Z" />
        <path d="M475,58 C475,49 487,45 495,49 C502,38 522,39 528,49 C538,49 545,55 543,62 L475,62 Z" />
      </g>

      {/* Distant Rolling Mint Hills */}
      <path
        d="M55,262 C130,218 230,224 315,244 C410,218 515,212 605,262 Z"
        fill="#10B981"
        opacity="0.2"
      />

      {/* Subtle Birds in Sky */}
      <g fill="none" stroke="#047857" strokeWidth="1.3" strokeLinecap="round" opacity="0.45">
        <path d="M225,56 Q229,51 233,56 Q237,51 241,56" />
        <path d="M248,47 Q251,43 254,47 Q257,43 260,47" />
      </g>

      {/* 2. Rear Slender Minarets (Perspective Depth) */}
      {renderMinaret(232, 0.76, 'min')}
      {renderMinaret(488, 0.76, 'min')}

      {/* 4. Central Grand Dome & Drum (cx = 360) */}
      <g>
        {/* Octagonal Clerestory Drum */}
        <rect
          x="306"
          y="124"
          width="108"
          height="24"
          rx="2"
          fill="url(#min-marble)"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <rect x="304" y="122" width="112" height="4" rx="1.5" fill="#10B981" />
        {[-40, -27, -14, 0, 14, 27, 40].map((dx, idx) => (
          <path
            key={idx}
            d={`M${360 + dx - 3},142 L${360 + dx - 3},133 C${360 + dx - 3},129 ${360 + dx + 3},129 ${360 + dx + 3},133 L${360 + dx + 3},142 Z`}
            fill="#065F46"
          />
        ))}

        {/* Majestic Grand Ribbed Onion/Ogee Dome */}
        <path
          d="M300,124 C292,84 326,56 360,36 C394,56 428,84 420,124 Z"
          fill="url(#grand-dome)"
          stroke="#047857"
          strokeWidth="1.3"
        />

        {/* 3D Curved Meridian Ribs */}
        <path
          d="M320,124 C316,90 338,62 360,38"
          fill="none"
          stroke="#A7F3D0"
          strokeWidth="1.4"
          opacity="0.65"
        />
        <path
          d="M340,124 C338,90 349,60 360,38"
          fill="none"
          stroke="#D1FAE5"
          strokeWidth="1.2"
          opacity="0.55"
        />
        <line
          x1="360"
          y1="38"
          x2="360"
          y2="124"
          stroke="#ECFDF5"
          strokeWidth="1.1"
          opacity="0.35"
        />
        <path
          d="M380,124 C382,90 371,60 360,38"
          fill="none"
          stroke="#064E3B"
          strokeWidth="1.2"
          opacity="0.3"
        />
        <path
          d="M400,124 C404,90 382,62 360,38"
          fill="none"
          stroke="#022C22"
          strokeWidth="1.3"
          opacity="0.28"
        />

        {/* Golden Spire & Crescent Moon (Alam) */}
        <line x1="360" y1="16" x2="360" y2="37" stroke="#D97706" strokeWidth="2.2" />
        <circle cx="360" cy="31" r="3.4" fill="#FBBF24" stroke="#B45309" strokeWidth="0.7" />
        <circle cx="360" cy="24.5" r="2.2" fill="#FBBF24" />
        <path
          d="M355.5,14 A4.8,4.8 0 1,0 364.5,14 A3.7,3.7 0 1,1 355.5,14 Z"
          fill="#F59E0B"
        />
      </g>

      {/* 5. Main Marble Sanctuary Wings (Left & Right Colonnades) */}
      <g>
        {/* Left & Right Wing Walls */}
        <rect
          x="208"
          y="166"
          width="304"
          height="94"
          rx="3"
          fill="url(#min-marble)"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />

        {/* Roof Parapet & Islamic Geometric Frieze Band */}
        <rect x="204" y="162" width="312" height="6" rx="2" fill="#059669" />
        <rect x="208" y="170" width="304" height="4" fill="#D1FAE5" />

        {/* Crenellations (Merlons) along roof */}
        {Array.from({ length: 22 }).map((_, i) => (
          <rect
            key={i}
            x={210 + i * 14}
            y={157}
            width={7}
            height={5}
            rx={1.5}
            fill="#F8FAFC"
            stroke="#059669"
            strokeWidth="0.8"
          />
        ))}

        {/* Left Wing 3 Pointed Arches */}
        {renderPointedArch(230, 194, 256, 11)}
        {renderPointedArch(260, 194, 256, 11)}
        {renderPointedArch(290, 194, 256, 11)}

        {/* Right Wing 3 Pointed Arches */}
        {renderPointedArch(430, 194, 256, 11)}
        {renderPointedArch(460, 194, 256, 11)}
        {renderPointedArch(490, 194, 256, 11)}

        {/* Slender Marble Columns between arches */}
        {[245, 275, 445, 475].map((colX) => (
          <g key={colX}>
            <rect x={colX - 2} y={206} width={4} height={50} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.7" />
            <rect x={colX - 3.5} y={204} width={7} height={3} rx={1} fill="#10B981" />
          </g>
        ))}
      </g>

      {/* Side Domes sitting cleanly atop the wings */}
      {renderSideDome(260)}
      {renderSideDome(460)}

      {/* 6. Central Grand Pishtaq (Elevated Entrance Portal, cx = 360) */}
      <g>
        {/* Drop shadow behind central portal */}
        <rect x="310" y="144" width="104" height="116" fill="#064E3B" opacity="0.12" />

        {/* Main Portal Tower */}
        <rect
          x="312"
          y="142"
          width="96"
          height="118"
          rx="2"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        {/* Decorative Emerald & Gold Portal Frame */}
        <rect
          x="318"
          y="149"
          width="84"
          height="111"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
        />
        <rect x="310" y="138" width="100" height="6" rx="2" fill="#047857" />
        <rect x="322" y="153" width="76" height="4" fill="#F59E0B" opacity="0.85" />

        {/* Grand Pointed Iwan Archway */}
        <path
          d="M327,260 L327,194 C327,174 347,164 360,158 C373,164 393,174 393,194 L393,260 Z"
          fill="#D1FAE5"
        />
        <path
          d="M332,260 L332,197 C332,179 349,170 360,164 C371,170 388,179 388,197 L388,260 Z"
          fill="url(#arch-depth)"
        />
        {/* Inner Sanctum Golden Doorway & Hanging Lantern */}
        <path
          d="M344,260 L344,214 C344,203 353,197 360,194 C367,197 376,203 376,214 L376,260 Z"
          fill="#FDE68A"
          opacity="0.28"
        />
        <line x1="360" y1="165" x2="360" y2="184" stroke="#FBBF24" strokeWidth="1.2" />
        <polygon points="360,182 355,190 360,196 365,190" fill="#FBBF24" />
      </g>

      {/* 7. Outer Grand Twin Minarets (Foreground Framing) */}
      {renderMinaret(188, 1.02, 'min')}
      {renderMinaret(532, 1.02, 'min')}

      {/* 8. Grand Marble Steps & Forecourt Plaza */}
      <rect x="165" y="258" width="390" height="5" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
      <rect x="150" y="263" width="420" height="5" rx="2" fill="#E2E8F0" />

      {/* Lush Campus Landscaping: Layered Botanical Trees & Manicured Hedges */}
      <g>
        {/* Tree Trunks behind canopy */}
        <rect x="119" y="242" width="3.5" height="21" rx="1.5" fill="#064E3B" />
        <rect x="148" y="238" width="4" height="25" rx="1.5" fill="#064E3B" />
        <rect x="556" y="238" width="4" height="25" rx="1.5" fill="#064E3B" />
        <rect x="582" y="242" width="3.5" height="21" rx="1.5" fill="#064E3B" />

        {/* Left Multi-Layered Canopy & Cypress */}
        <circle cx="120" cy="234" r="22" fill="url(#tree-deep)" />
        <circle cx="150" cy="226" r="26" fill="url(#tree-bright)" />
        <circle cx="138" cy="216" r="16" fill="#6EE7B7" opacity="0.45" />
        <circle cx="170" cy="244" r="18" fill="url(#tree-deep)" />
        <path d="M188,263 C188,248 220,248 220,263 Z" fill="url(#tree-bright)" />

        {/* Right Multi-Layered Canopy & Hedges */}
        <circle cx="584" cy="234" r="23" fill="url(#tree-deep)" />
        <circle cx="556" cy="225" r="27" fill="url(#tree-bright)" />
        <circle cx="546" cy="215" r="16" fill="#6EE7B7" opacity="0.45" />
        <circle cx="534" cy="244" r="18" fill="url(#tree-deep)" />
        <path d="M498,263 C498,248 530,248 530,263 Z" fill="url(#tree-bright)" />

        {/* Foreground Soft Lawn & Reflecting Shimmer */}
        <ellipse cx="360" cy="272" rx="255" ry="11" fill="#059669" opacity="0.24" />
        <ellipse cx="360" cy="272" rx="140" ry="5.5" fill="#FFFFFF" opacity="0.38" />
      </g>
    </svg>
  );
};

/**
 * Refined multi-layered Islamic Mosque Skyline Ornament for the Sidebar & Login Card Footer
 */
export const MosqueSkylineOrnament = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 120"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Background soft silhouette layer */}
    <path
      opacity="0.38"
      d="M0,120 L0,86 C18,86 24,72 36,72 C48,72 54,86 70,86 L70,54 L75,40 L80,54 L80,86 L112,86 C116,58 138,44 156,36 C174,44 196,58 200,86 L236,86 C240,68 256,58 268,52 C280,58 296,68 300,86 L318,86 L318,48 L323,34 L328,48 L328,86 L360,86 L360,120 Z"
    />
    {/* Crisp Foreground Mosque Skyline with Ogee Onion Domes & Minarets */}
    <path d="M0,120 L0,96 L22,96 L22,54 L19,54 L19,50 L23,50 C23,43 26,38 28,31 C30,38 33,43 33,50 L37,50 L37,54 L34,54 L34,96 L56,96 C54,79 68,68 80,59 C92,68 106,79 104,96 L124,96 C120,66 150,47 180,28 C210,47 240,66 236,96 L256,96 C254,79 268,68 280,59 C292,68 306,79 304,96 L326,96 L326,54 L323,54 L323,50 L327,50 C327,43 330,38 332,31 C334,38 337,43 337,50 L341,50 L341,54 L338,54 L338,96 L360,96 L360,120 Z" />
    {/* Crescent spire on central dome */}
    <rect x="179" y="16" width="2" height="14" />
    <circle cx="180" cy="22" r="2.4" />
    <path d="M176.5,14 A3.8,3.8 0 1,0 183.5,14 A2.9,2.9 0 1,1 176.5,14 Z" />
  </svg>
);
