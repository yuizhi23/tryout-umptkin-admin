import React from 'react';

/**
 * Ilustrasi Kampus Nasional Modern & Prestasi Akademik (Netral/Umum — cocok untuk seluruh jalur PTN SNBP/SNBT/Mandiri maupun PTKIN).
 * Jika Admin mengunggah gambar banner sendiri (customImageUrl), gambar dari Admin otomatis ditampilkan!
 */
export const NationalCampusIllustration = ({
  customImageUrl = '',
  theme = 'campus',
  className = ''
}) => {
  if (theme === 'none') return null;

  if (customImageUrl) {
    return (
      <img
        src={customImageUrl}
        alt="Banner Kampus Impian"
        className={`object-contain ${className}`}
      />
    );
  }

  if (theme === 'graduation') {
    return (
      <svg
        viewBox="0 0 520 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="grad-cap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#065F46" />
            <stop offset="100%" stopColor="#022C22" />
          </linearGradient>
          <linearGradient id="grad-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <circle cx="290" cy="165" r="125" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="290" cy="165" r="96" fill="#A7F3D0" fillOpacity="0.45" />
        {/* Stack of Academic Books */}
        <rect x="165" y="226" width="245" height="28" rx="8" fill="#047857" />
        <rect x="175" y="232" width="225" height="16" rx="4" fill="#FEFCE8" />
        <rect x="185" y="196" width="215" height="30" rx="8" fill="#0F766E" />
        <rect x="195" y="202" width="195" height="18" rx="4" fill="#FFFFFF" />
        {/* Rolled Diploma Scroll */}
        <rect x="220" y="170" width="150" height="24" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
        <rect x="286" y="168" width="18" height="28" rx="3" fill="#DC2626" />
        {/* Academic Graduation Mortarboard Cap */}
        <polygon points="290,62 415,112 290,162 165,112" fill="url(#grad-cap)" stroke="#047857" strokeWidth="3" />
        <path d="M225,134 L225,172 C250,188 330,188 355,172 L355,134" fill="#064E3B" />
        {/* Gold Tassel */}
        <path d="M290,112 L382,135 L382,186" stroke="url(#grad-gold)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="290" cy="112" r="7" fill="url(#grad-gold)" />
        <circle cx="382" cy="188" r="9" fill="url(#grad-gold)" />
        {/* Floating Stars */}
        <circle cx="155" cy="95" r="6" fill="#F59E0B" />
        <circle cx="430" cy="82" r="8" fill="#10B981" />
        <circle cx="445" cy="195" r="5" fill="#F59E0B" />
      </svg>
    );
  }

  // Default: Modern National University Rectorate & Academic Campus Building (General PTN & PTKIN)
  return (
    <svg
      viewBox="0 0 640 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="campus-sky-halo" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="campus-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="campus-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="campus-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Soft Sunlight Halo */}
      <circle cx="340" cy="185" r="155" fill="url(#campus-sky-halo)" />

      {/* Background Modern Library & Science Wings */}
      <rect x="92" y="176" width="128" height="132" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <rect x="84" y="166" width="144" height="14" rx="5" fill="url(#campus-roof)" />
      {[110, 142, 174].map((wx) =>
        [196, 230, 264].map((wy) => (
          <rect key={`lw-${wx}-${wy}`} x={wx} y={wy} width="20" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
        ))
      )}

      <rect x="460" y="176" width="128" height="132" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <rect x="452" y="166" width="144" height="14" rx="5" fill="url(#campus-roof)" />
      {[478, 510, 542].map((wx) =>
        [196, 230, 264].map((wy) => (
          <rect key={`rw-${wx}-${wy}`} x={wx} y={wy} width="20" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
        ))
      )}

      {/* Central University Rectorate Hall */}
      <rect x="204" y="132" width="272" height="176" rx="8" fill="url(#campus-wall)" stroke="#64748B" strokeWidth="2" />

      {/* Modern Academic Clock / Crest Pediment */}
      <polygon points="340,66 492,134 188,134" fill="url(#campus-roof)" stroke="#064E3B" strokeWidth="2.5" />
      <polygon points="340,80 460,128 220,128" fill="#065F46" />

      {/* Flagpole on Rectorate Peak */}
      <line x1="340" y1="24" x2="340" y2="68" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <rect x="342" y="26" width="32" height="10" rx="1" fill="#EF4444" />
      <rect x="342" y="36" width="32" height="10" rx="1" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />

      {/* Academic Crest / Clock Emblem */}
      <circle cx="340" cy="108" r="16" fill="#FFFBEB" stroke="url(#campus-gold)" strokeWidth="3.5" />
      <path d="M340,99 L340,108 L347,112" stroke="#064E3B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Classical University Pillars & Glass Facade */}
      {[226, 266, 306, 360, 400, 440].map((px) => (
        <g key={`pil-${px}`}>
          <rect x={px} y="146" width="14" height="142" rx="3" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x={px - 3} y="142" width="20" height="6" rx="2" fill="#CBD5E1" />
          <rect x={px - 3} y="286" width="20" height="6" rx="2" fill="#CBD5E1" />
        </g>
      ))}

      {/* Center Grand Entrance Glass Doors */}
      <rect x="314" y="220" width="52" height="72" rx="8" fill="#0F766E" stroke="#064E3B" strokeWidth="2" />
      <line x1="340" y1="220" x2="340" y2="292" stroke="#A7F3D0" strokeWidth="2" />

      {/* Rectorate Steps */}
      <rect x="190" y="292" width="300" height="10" rx="4" fill="#CBD5E1" />
      <rect x="172" y="302" width="336" height="10" rx="4" fill="#94A3B8" />

      {/* Campus Trees & Greenery */}
      {[
        { cx: 78, cy: 274, r: 26 },
        { cx: 196, cy: 278, r: 22 },
        { cx: 484, cy: 278, r: 22 },
        { cx: 596, cy: 274, r: 26 }
      ].map((t, i) => (
        <g key={`tree-${i}`}>
          <rect x={t.cx - 4} y={t.cy + 8} width="8" height="28" rx="2" fill="#78350F" />
          <circle cx={t.cx} cy={t.cy} r={t.r} fill="#10B981" />
          <circle cx={t.cx - 6} cy={t.cy - 5} r={t.r * 0.65} fill="#34D399" />
        </g>
      ))}

      {/* Ground Base Line */}
      <rect x="36" y="312" width="568" height="12" rx="6" fill="#059669" fillOpacity="0.35" />
    </svg>
  );
};

export const CampusSkylineOrnament = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 70"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M0,70 L0,46 L38,46 L38,30 L78,30 L78,46 L112,46 L112,24 L156,8 L200,24 L200,46 L236,46 L236,28 L286,28 L286,46 L324,46 L324,34 L368,34 L368,46 L400,46 L400,70 Z" />
  </svg>
);
