import React, { useMemo, useId } from 'react';
import { DEFAULT_CERTIFICATE_CONFIG } from '../../data/platformSeedData';

/**
 * Color helpers so Admin can pick ANY hex color and gradients adapt seamlessly.
 */
const hexToRgb = (hex, fallback = [6, 95, 70]) => {
  if (typeof hex !== 'string') return fallback;
  const cleaned = hex.trim().replace('#', '');
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? fallback : [r, g, b];
  }
  if (cleaned.length !== 6) return fallback;
  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);
  return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? fallback : [r, g, b];
};

const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');

const shadeHex = (hex, percent) => {
  const [r, g, b] = hexToRgb(hex);
  const factor = percent / 100;
  if (factor >= 0) {
    return `#${toHex(r + (255 - r) * factor)}${toHex(g + (255 - g) * factor)}${toHex(
      b + (255 - b) * factor
    )}`;
  }
  return `#${toHex(r * (1 + factor))}${toHex(g * (1 + factor))}${toHex(b * (1 + factor))}`;
};

const isColorLight = (hex) => {
  const [r, g, b] = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.65;
};

/**
 * Generates a deterministic 13x13 QR-like verification matrix from the certificate serial
 * so each certificate carries a unique visual verification code.
 */
const buildVerificationMatrix = (serial = 'CERT-UMPTKIN27') => {
  const size = 13;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (ox, oy) => {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const border = x === 0 || x === 3 || y === 0 || y === 3;
        const center = x >= 1 && x <= 2 && y >= 1 && y <= 2;
        grid[oy + y][ox + x] = border || center;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(size - 4, 0);
  drawFinder(0, size - 4);

  let seed = 2166136261;
  for (let i = 0; i < serial.length; i++) {
    seed ^= serial.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder =
        (x < 5 && y < 5) || (x >= size - 5 && y < 5) || (x < 5 && y >= size - 5);
      if (inFinder) continue;
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      grid[y][x] = (seed & 3) !== 0;
    }
  }
  return grid;
};

const normalizeScore1000 = (val) => {
  const n = Number(val) || 0;
  return n <= 100 && n > 0 ? Math.round(n * 10) : Math.round(n);
};

const getPredicateLabel = (score1000, isPassed) => {
  if (score1000 >= 850) return 'PREDIKAT: SANGAT MEMUASKAN (UNGGUL)';
  if (score1000 >= 750) return 'PREDIKAT: MEMUASKAN (LULUS)';
  if (isPassed) return 'PREDIKAT: BAIK (LULUS)';
  return 'PREDIKAT: PESERTA TERVERIFIKASI';
};

/**
 * Masterpiece A4-Landscape SVG Certificate (1600 x 1131).
 * Fully customizable by Admin (text, colors, background image, logo, stamp, watermark, signature).
 * Used BOTH for the live interactive preview AND direct 2400x1697 Ultra-HD PNG export.
 */
export const OfficialCertificateArtwork = ({
  result,
  brandName = 'INFO UMPTKIN 2027',
  founderName = 'Lenny Agustin, S. Pd.',
  founderRole = 'Founder & Direktur Akademik INFO UMPTKIN',
  signatureDataUri = '',
  certConfig = {},
  rankInfo = { rank: 1, total: 10 },
  rankingPublished = true,
  logoDataUri = '',
  svgRef = null,
  className = 'w-full h-auto'
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const cfg = useMemo(
    () => ({ ...DEFAULT_CERTIFICATE_CONFIG, ...(certConfig || {}) }),
    [certConfig]
  );

  const primary = cfg.primaryColor || DEFAULT_CERTIFICATE_CONFIG.primaryColor;
  const primaryDark = shadeHex(primary, -38);
  const primaryDeep = shadeHex(primary, -55);
  const primaryLight = shadeHex(primary, 18);
  const primaryTint = shadeHex(primary, 92);
  const primaryBorderSoft = shadeHex(primary, 70);
  const primaryTextOnDark = isColorLight(primary) ? '#0F172A' : '#FFFFFF';
  const primarySubOnDark = isColorLight(primary) ? '#334155' : shadeHex(primary, 78);

  const accent = cfg.accentColor || DEFAULT_CERTIFICATE_CONFIG.accentColor;
  const accentDark = shadeHex(accent, -30);
  const accentDeep = shadeHex(accent, -45);
  const accentBright = shadeHex(accent, 22);
  const accentHighlight = shadeHex(accent, 68);
  const accentSoftBg = shadeHex(accent, 86);
  const accentSoftBg2 = shadeHex(accent, 74);

  const paper = cfg.paperColor || DEFAULT_CERTIFICATE_CONFIG.paperColor;
  const paperEdge = shadeHex(primary, 90);
  const nameColor = cfg.nameColor || primaryDark;

  const idPaper = `cert-paper-${uid}`;
  const idPrimary = `cert-primary-${uid}`;
  const idAccent = `cert-accent-${uid}`;
  const idAccentSoft = `cert-accent-soft-${uid}`;
  const idPattern = `cert-guilloche-${uid}`;
  const idBgClip = `cert-bg-clip-${uid}`;

  const serial = result?.certificateSerial || 'CERT-UMPTKIN27-TO1-8804';
  const qrMatrix = useMemo(() => buildVerificationMatrix(serial), [serial]);

  const subtests = useMemo(() => {
    const entries = Object.entries(result?.subtestScores || {});
    if (entries.length > 0) return entries.slice(0, 4);
    return [
      ['Penalaran Akademik', { correct: 9, total: 10, score: 900, percent: 90 }],
      ['Penalaran Matematika', { correct: 8, total: 10, score: 800, percent: 80 }],
      ['Literasi Membaca', { correct: 13, total: 15, score: 867, percent: 87 }],
      ['Literasi Ajaran Islam', { correct: 14, total: 15, score: 933, percent: 93 }]
    ];
  }, [result]);

  // 28-point serrated gold sunburst medal polygon around (800, 948)
  const goldSealPoints = useMemo(() => {
    const pts = [];
    const spikes = 28;
    const cx = 800;
    const cy = 948;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? 74 : 65;
      const angle = (i * Math.PI) / spikes;
      pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const renderCornerRosette = (cx, cy) => (
    <g key={`${cx}-${cy}`} transform={`translate(${cx}, ${cy})`}>
      <circle r="28" fill={primaryDark} stroke={`url(#${idAccent})`} strokeWidth="2.5" />
      <rect
        x="-14"
        y="-14"
        width="28"
        height="28"
        fill="none"
        stroke={`url(#${idAccent})`}
        strokeWidth="2"
      />
      <rect
        x="-14"
        y="-14"
        width="28"
        height="28"
        transform="rotate(45)"
        fill={primaryLight}
        fillOpacity="0.35"
        stroke={`url(#${idAccent})`}
        strokeWidth="2"
      />
      <circle r="6.5" fill={`url(#${idAccent})`} />
      <circle r="2.8" fill={primaryDark} />
    </g>
  );

  const studentName = result?.studentName || 'Peserta INFO UMPTKIN';
  const score1000 = normalizeScore1000(result?.score ?? 880);
  const scoreFormatted = score1000.toLocaleString('id-ID');
  const predicateText = getPredicateLabel(score1000, result?.isPassed);
  const upperExamName = (result?.packageName || 'TRYOUT 1 UMPTKIN 2027').toUpperCase();
  const effectiveLogo = cfg.customLogoUrl || logoDataUri;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1131"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={idPaper} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor={paper} />
          <stop offset="100%" stopColor={paperEdge} />
        </radialGradient>

        <linearGradient id={idPrimary} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primary} />
          <stop offset="50%" stopColor={primaryDark} />
          <stop offset="100%" stopColor={primaryDeep} />
        </linearGradient>

        <linearGradient id={idAccent} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentDark} />
          <stop offset="28%" stopColor={accentBright} />
          <stop offset="52%" stopColor={accentHighlight} />
          <stop offset="76%" stopColor={accent} />
          <stop offset="100%" stopColor={accentDeep} />
        </linearGradient>

        <linearGradient id={idAccentSoft} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={accentSoftBg} />
          <stop offset="50%" stopColor={accentSoftBg2} />
          <stop offset="100%" stopColor={accentSoftBg} />
        </linearGradient>

        <pattern id={idPattern} width="80" height="80" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={primary} strokeWidth="0.8" opacity="0.065">
            <rect x="16" y="16" width="48" height="48" />
            <rect x="16" y="16" width="48" height="48" transform="rotate(45 40 40)" />
            <circle cx="40" cy="40" r="10" />
          </g>
        </pattern>

        <clipPath id={idBgClip}>
          <rect x="34" y="34" width="1532" height="1063" rx="14" />
        </clipPath>
      </defs>

      {/* 1. OUTER MATTE & PAPER BASE (OR CUSTOM UPLOADED BACKGROUND TEMPLATE) */}
      <rect width="1600" height="1131" fill={`url(#${idPrimary})`} />
      <rect
        x="34"
        y="34"
        width="1532"
        height="1063"
        rx="14"
        fill={`url(#${idPaper})`}
        stroke={`url(#${idAccent})`}
        strokeWidth="4"
      />

      {cfg.customBackgroundUrl ? (
        <g clipPath={`url(#${idBgClip})`}>
          <image
            href={cfg.customBackgroundUrl}
            x="34"
            y="34"
            width="1532"
            height="1063"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="34" y="34" width="1532" height="1063" fill="#FFFFFF" fillOpacity="0.68" />
        </g>
      ) : (
        <rect x="38" y="38" width="1524" height="1055" rx="12" fill={`url(#${idPattern})`} />
      )}

      {/* Decorative Corner Triangles */}
      <polygon points="34,34 150,34 34,150" fill={`url(#${idPrimary})`} />
      <polygon points="1566,34 1450,34 1566,150" fill={`url(#${idPrimary})`} />
      <polygon points="34,1097 150,1097 34,981" fill={`url(#${idPrimary})`} />
      <polygon points="1566,1097 1450,1097 1566,981" fill={`url(#${idPrimary})`} />

      {/* Inner Double Filigree Borders */}
      <rect
        x="56"
        y="56"
        width="1488"
        height="1019"
        rx="8"
        fill="none"
        stroke={`url(#${idAccent})`}
        strokeWidth="2.5"
      />
      <rect
        x="68"
        y="68"
        width="1464"
        height="995"
        rx="4"
        fill="none"
        stroke={primary}
        strokeWidth="1.2"
        strokeDasharray="10 5"
        opacity="0.55"
      />
      <rect
        x="76"
        y="76"
        width="1448"
        height="979"
        rx="4"
        fill="none"
        stroke={`url(#${idAccent})`}
        strokeWidth="1.2"
      />

      {/* 4 Geometric Corner Medallions */}
      {renderCornerRosette(82, 82)}
      {renderCornerRosette(1518, 82)}
      {renderCornerRosette(82, 1049)}
      {renderCornerRosette(1518, 1049)}

      {/* 2. NEUTRAL ACADEMIC GEOMETRIC WATERMARK & ANTI-FORGERY MICROTEXT */}
      {cfg.showWatermark !== false && (
        <g transform="translate(800, 560)" opacity="0.045" fill={primaryDark}>
          <circle r="195" fill="none" stroke={primaryDark} strokeWidth="6" />
          <circle r="170" fill="none" stroke={primaryDark} strokeWidth="2.5" strokeDasharray="10 8" />
          <polygon points="0,-138 35,-42 135,-42 54,18 84,116 0,56 -84,116 -54,18 -135,-42 -35,-42" />
          <circle r="44" fill={paper} />
          <polygon points="0,-28 24,0 0,28 -24,0" fill={primaryDark} />
        </g>
      )}

      <g
        transform="translate(800, 565) rotate(-18)"
        fill={primaryDark}
        opacity="0.036"
        fontFamily="monospace"
        fontWeight="bold"
        fontSize="19"
        textAnchor="middle"
      >
        {[-360, -240, -120, 0, 120, 240, 360].map((dy) => (
          <text key={dy} x="0" y={dy}>
            {`${serial}  •  ${studentName.toUpperCase()}  •  SKOR ${scoreFormatted}/1.000  •  ${brandName}  •  ${serial}`}
          </text>
        ))}
      </g>

      {/* 3. TOP ROYAL HEADER CREST */}
      <path
        d="M440,56 L1160,56 L1128,106 C1122,115 1112,120 1100,120 L500,120 C488,120 478,115 472,106 Z"
        fill={`url(#${idPrimary})`}
        stroke={`url(#${idAccent})`}
        strokeWidth="2.5"
      />
      <text
        x="800"
        y="86"
        textAnchor="middle"
        fill={accentHighlight}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="15"
        letterSpacing="3.5"
      >
        {cfg.topHeader1}
      </text>
      <text
        x="800"
        y="108"
        textAnchor="middle"
        fill={primarySubOnDark}
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="12"
        letterSpacing="2.2"
      >
        {cfg.topHeader2}
      </text>

      {/* Logo Medallion Emblem */}
      <g transform="translate(800, 174)">
        <path
          d="M-155,0 L-58,0 M-130,-8 L-62,-8 M-110,8 L-62,8"
          stroke={`url(#${idAccent})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M58,0 L155,0 M62,-8 L130,-8 M62,8 L110,8"
          stroke={`url(#${idAccent})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle r="42" fill="#FFFFFF" stroke={`url(#${idAccent})`} strokeWidth="3.5" />
        <circle r="36" fill="none" stroke={primary} strokeWidth="1.2" />
        {effectiveLogo ? (
          <image
            href={effectiveLogo}
            x="-29"
            y="-29"
            width="58"
            height="58"
            preserveAspectRatio="xMidYMid contain"
          />
        ) : (
          <g fill={primaryDark}>
            <polygon points="0,-20 26,-9 0,2 -26,-9" fill={primary} />
            <path d="M-13,-3 L-13,8 C-6,13 6,13 13,8 L13,-3" fill={primaryDark} />
            <line x1="20" y1="-6" x2="20" y2="10" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="20" cy="11" r="2.8" fill={accent} />
          </g>
        )}
      </g>

      {/* Main Certificate Display Title */}
      <text
        x="800"
        y="272"
        textAnchor="middle"
        fill={primaryDeep}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="bold"
        fontSize="54"
        letterSpacing="3"
      >
        {cfg.mainTitle}
      </text>

      {/* Serial Number Accent Pill */}
      <rect
        x="555"
        y="290"
        width="490"
        height="34"
        rx="17"
        fill={`url(#${idAccentSoft})`}
        stroke={accent}
        strokeWidth="1.4"
      />
      <text
        x="800"
        y="312"
        textAnchor="middle"
        fill={accentDeep}
        fontFamily="monospace"
        fontWeight="bold"
        fontSize="15.5"
        letterSpacing="1.2"
      >
        {`NO. REGISTRASI RESMI: ${serial}`}
      </text>

      {/* 4. RECIPIENT NAME & TARGET CAMPUS / PRODI */}
      <text
        x="800"
        y="362"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="20"
      >
        {cfg.recipientIntro}
      </text>

      <text
        x="800"
        y="424"
        textAnchor="middle"
        fill={nameColor}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="bold"
        fontSize="50"
      >
        {studentName}
      </text>

      <line x1="360" y1="442" x2="774" y2="442" stroke={`url(#${idAccent})`} strokeWidth="2" />
      <polygon
        points="800,434 810,442 800,450 790,442"
        fill={primaryDark}
        stroke={`url(#${idAccent})`}
        strokeWidth="1.5"
      />
      <line x1="826" y1="442" x2="1240" y2="442" stroke={`url(#${idAccent})`} strokeWidth="2" />

      <text
        x="800"
        y="472"
        textAnchor="middle"
        fill="#475569"
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="16.5"
      >
        {`Asal Sekolah / Madrasah: ${result?.studentSchool || 'SMA / MAN'}`}
      </text>

      {/* Target Kampus & Target Program Studi Dual Badge Card */}
      <rect
        x="230"
        y="490"
        width="1140"
        height="72"
        rx="14"
        fill={primaryTint}
        stroke={primaryBorderSoft}
        strokeWidth="1.6"
      />
      <line x1="800" y1="502" x2="800" y2="550" stroke={primaryBorderSoft} strokeWidth="1.5" />

      <text
        x="515"
        y="516"
        textAnchor="middle"
        fill={primary}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="12"
        letterSpacing="1.5"
      >
        {cfg.campusLabel}
      </text>
      <text
        x="515"
        y="544"
        textAnchor="middle"
        fill="#0F172A"
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="18"
      >
        {result?.targetPTKIN || 'Universitas Indonesia'}
      </text>

      <text
        x="1085"
        y="516"
        textAnchor="middle"
        fill={primary}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="12"
        letterSpacing="1.5"
      >
        {cfg.majorLabel}
      </text>
      <text
        x="1085"
        y="544"
        textAnchor="middle"
        fill="#0F172A"
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="18"
      >
        {result?.targetMajor || 'Pendidikan Agama Islam'}
      </text>

      {/* 5. SCORE (0–1.000), NATIONAL RANKING & 4-SUBTEST BREAKDOWN PANEL */}
      <text
        x="800"
        y="594"
        textAnchor="middle"
        fill="#334155"
        fontFamily="sans-serif"
        fontSize="16.5"
      >
        {`${cfg.completionPrefix} `}
        <tspan fontWeight="800" fill={primaryDark}>
          {upperExamName}
        </tspan>{' '}
        pada{' '}
        <tspan fontWeight="700" fill="#0F172A">
          {result?.completedAt || '29/12/2026'}
        </tspan>{' '}
        dengan rincian capaian:
      </text>

      {/* Main Academic Evaluation Container */}
      <rect
        x="160"
        y="614"
        width="1280"
        height="218"
        rx="18"
        fill="#FFFFFF"
        fillOpacity="0.96"
        stroke={`url(#${idAccent})`}
        strokeWidth="2"
      />

      {/* Left Column: Final Score (0 - 1.000) */}
      <rect x="176" y="630" width="290" height="186" rx="14" fill={`url(#${idPrimary})`} />
      <text
        x="321"
        y="662"
        textAnchor="middle"
        fill={primarySubOnDark}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="12.5"
        letterSpacing="1.8"
      >
        NILAI AKHIR (0–1.000)
      </text>
      <text
        x="321"
        y="738"
        textAnchor="middle"
        fill={primaryTextOnDark}
        fontFamily="Georgia, serif"
        fontWeight="bold"
        fontSize="66"
      >
        {scoreFormatted}
      </text>
      <rect
        x="211"
        y="764"
        width="220"
        height="30"
        rx="15"
        fill={result?.isPassed !== false ? accentBright : '#FB7185'}
      />
      <text
        x="321"
        y="784"
        textAnchor="middle"
        fill="#0F172A"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="12.5"
        letterSpacing="1.2"
      >
        {result?.isPassed !== false ? 'LULUS' : 'BELUM LULUS'}
      </text>

      {/* Center Column: 4 Subtests Breakdown Bars */}
      <g transform="translate(492, 632)">
        <text
          x="0"
          y="16"
          fill={primaryDark}
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="13"
          letterSpacing="1.2"
        >
          {`RINCIAN CAPAIAN PER SUBTES (${predicateText})`}
        </text>

        {subtests.map(([subName, subData], idx) => {
          const rowY = 34 + idx * 38;
          const subScore1000 = normalizeScore1000(subData?.score);
          const pct =
            subData?.percent !== undefined
              ? subData.percent
              : subData?.total > 0
              ? Math.round((subData.correct / subData.total) * 100)
              : Math.min(100, Math.round(subScore1000 / 10));
          const barW = Math.round((Math.min(100, Math.max(0, pct)) / 100) * 245);
          return (
            <g key={subName} transform={`translate(0, ${rowY})`}>
              <text
                x="0"
                y="16"
                fill="#1E293B"
                fontFamily="sans-serif"
                fontWeight="700"
                fontSize="14.5"
              >
                {subName}
              </text>
              <rect
                x="265"
                y="4"
                width="245"
                height="14"
                rx="7"
                fill={primaryTint}
                stroke={primaryBorderSoft}
                strokeWidth="1"
              />
              <rect x="265" y="4" width={barW} height="14" rx="7" fill={primary} />
              <text
                x="615"
                y="16"
                textAnchor="end"
                fill={primaryDark}
                fontFamily="sans-serif"
                fontWeight="800"
                fontSize="14.5"
              >
                {`${subScore1000} (${subData?.correct ?? 0}/${subData?.total ?? 0})`}
              </text>
            </g>
          );
        })}
      </g>

      {/* Right Column: National Ranking */}
      <rect
        x="1134"
        y="630"
        width="290"
        height="186"
        rx="14"
        fill={accentSoftBg}
        stroke={accentBright}
        strokeWidth="1.6"
      />
      <text
        x="1279"
        y="664"
        textAnchor="middle"
        fill={accentDeep}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="13"
        letterSpacing="2"
      >
        RANKING NASIONAL
      </text>
      <text
        x="1279"
        y="740"
        textAnchor="middle"
        fill={accentDark}
        fontFamily="Georgia, serif"
        fontWeight="bold"
        fontSize={rankingPublished ? '64' : '32'}
      >
        {rankingPublished ? `#${rankInfo.rank}` : 'TERVERIFIKASI'}
      </text>
      <text
        x="1279"
        y="776"
        textAnchor="middle"
        fill={accentDeep}
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="14.5"
      >
        {rankingPublished
          ? `Dari ${rankInfo.total} Peserta Nasional`
          : `Benar ${result?.correctCount ?? 0} dari ${result?.totalQuestions ?? 50} Soal`}
      </text>
      <text
        x="1279"
        y="798"
        textAnchor="middle"
        fill={primary}
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="13"
      >
        {`Akurasi Menjawab: ${result?.accuracy ?? 88}%`}
      </text>

      {/* 6. FOOTER: QR VERIFICATION MATRIX + GOLD FOIL SEAL + SIGNATURE & STAMP */}
      <g transform="translate(160, 864)">
        <rect
          x="0"
          y="0"
          width="118"
          height="118"
          rx="12"
          fill="#FFFFFF"
          stroke={primary}
          strokeWidth="2"
        />
        <g transform="translate(12, 12)">
          {qrMatrix.map((row, rIdx) =>
            row.map((cell, cIdx) =>
              cell ? (
                <rect
                  key={`${rIdx}-${cIdx}`}
                  x={cIdx * 7.2}
                  y={rIdx * 7.2}
                  width="6.4"
                  height="6.4"
                  rx="1"
                  fill={primaryDark}
                />
              ) : null
            )
          )}
        </g>

        <text
          x="136"
          y="26"
          fill={primaryDark}
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="14.5"
        >
          {cfg.verificationTitle}
        </text>
        <text x="136" y="48" fill="#475569" fontFamily="monospace" fontWeight="700" fontSize="13.5">
          {`ID: ${serial}`}
        </text>
        <text x="136" y="72" fill="#64748B" fontFamily="sans-serif" fontSize="13">
          {cfg.verificationLine1}
        </text>
        <text x="136" y="92" fill="#64748B" fontFamily="sans-serif" fontSize="13">
          {cfg.verificationLine2}
        </text>
        <text x="136" y="112" fill={primary} fontFamily="sans-serif" fontWeight="700" fontSize="12.5">
          {`${brandName} • @info.umptkin`}
        </text>
      </g>

      {/* Center: Official Gold Foil Embossed Medal & Twin Satin Ribbons */}
      <g>
        <polygon points="772,996 746,1056 770,1046 786,1062 796,1002" fill={primary} />
        <polygon points="828,996 854,1056 830,1046 814,1062 804,1002" fill={primaryDark} />
        <polygon points="777,998 758,1048 770,1043 787,1000" fill={accentBright} opacity="0.6" />
        <polygon points="823,998 842,1048 830,1043 813,1000" fill={accentBright} opacity="0.6" />

        <polygon
          points={goldSealPoints}
          fill={`url(#${idAccent})`}
          stroke={accentDeep}
          strokeWidth="1.5"
        />
        <circle cx="800" cy="948" r="56" fill={primaryDark} stroke={accentHighlight} strokeWidth="2.5" />
        <circle
          cx="800"
          cy="948"
          r="49"
          fill="none"
          stroke={accentBright}
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x="800"
          y="932"
          textAnchor="middle"
          fill={accentHighlight}
          fontFamily="sans-serif"
          fontWeight="900"
          fontSize="10.5"
          letterSpacing="1.8"
        >
          {cfg.sealTopText}
        </text>
        <text
          x="800"
          y="952"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          fontSize="15"
        >
          {cfg.sealMainText}
        </text>
        <text
          x="800"
          y="970"
          textAnchor="middle"
          fill={primarySubOnDark}
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="10"
          letterSpacing="1.2"
        >
          {cfg.sealBottomText}
        </text>
      </g>

      {/* Right: Official Signature & Customizable Stamp */}
      <g transform="translate(1240, 865)">
        <text
          x="0"
          y="16"
          textAnchor="middle"
          fill="#475569"
          fontFamily="sans-serif"
          fontSize="14.5"
        >
          {cfg.signIntro}
        </text>

        {/* Customizable Stamp (uploaded PNG or default SVG circular stamp) */}
        {cfg.showStamp !== false &&
          (cfg.customStampUrl ? (
            <image
              href={cfg.customStampUrl}
              x="-145"
              y="14"
              width="98"
              height="98"
              opacity="0.72"
              preserveAspectRatio="xMidYMid contain"
            />
          ) : (
            <g transform="translate(-95, 58) rotate(-14)" opacity="0.32">
              <circle r="44" fill="none" stroke={primary} strokeWidth="3" />
              <circle r="37" fill="none" stroke={primary} strokeWidth="1.2" />
              <text
                x="0"
                y="-12"
                textAnchor="middle"
                fill={primary}
                fontFamily="sans-serif"
                fontWeight="900"
                fontSize="9.5"
                letterSpacing="1.2"
              >
                TERVERIFIKASI
              </text>
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fill={primaryDark}
                fontFamily="sans-serif"
                fontWeight="900"
                fontSize="11.5"
              >
                {(brandName || 'INFO UMPTKIN').slice(0, 14)}
              </text>
              <text
                x="0"
                y="20"
                textAnchor="middle"
                fill={primary}
                fontFamily="sans-serif"
                fontWeight="800"
                fontSize="10"
              >
                ★ 2027 ★
              </text>
            </g>
          ))}

        {/* Custom Admin Signature Image OR Default Vector Signature */}
        {signatureDataUri ? (
          <image
            href={signatureDataUri}
            x="-120"
            y="20"
            width="240"
            height="70"
            preserveAspectRatio="xMidYMid contain"
          />
        ) : (
          <path
            d="M-108,74 C-86,32 -56,34 -64,68 C-70,84 -32,42 -18,64 C-6,80 24,38 44,58 C60,72 86,52 112,48 M-76,80 C-20,74 48,70 105,68"
            fill="none"
            stroke={primaryDark}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}

        <line x1="-145" y1="92" x2="145" y2="92" stroke="#94A3B8" strokeWidth="1.6" />

        <text
          x="0"
          y="116"
          textAnchor="middle"
          fill="#0F172A"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          fontSize="20"
        >
          {founderName}
        </text>
        <text
          x="0"
          y="138"
          textAnchor="middle"
          fill={primary}
          fontFamily="sans-serif"
          fontWeight="700"
          fontSize="14"
        >
          {founderRole}
        </text>
      </g>
    </svg>
  );
};
