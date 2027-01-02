import React from 'react';
import nationalCampusImg from '../../assets/national-campus-banner.jpg';
import graduationImg from '../../assets/graduation-banner.jpg';

const HERO_MASK_STYLE = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 14%, black 30%, black 100%)',
  maskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 14%, black 30%, black 100%)'
};

/**
 * Ilustrasi Kampus Nasional Modern & Prestasi Akademik (Netral/Umum — cocok untuk seluruh jalur PTN SNBP/SNBT/Mandiri maupun PTKIN).
 * Jika Admin mengunggah gambar banner sendiri (customImageUrl), gambar dari Admin otomatis ditampilkan!
 */
export const NationalCampusIllustration = ({
  customImageUrl = '',
  theme = 'campus',
  variant = 'hero',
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

  const isGraduation = theme === 'graduation';
  const src = isGraduation ? graduationImg : nationalCampusImg;
  const alt = isGraduation
    ? 'Ilustrasi Wisuda dan Prestasi Akademik'
    : 'Ilustrasi Kampus Universitas Nasional';

  if (variant === 'card') {
    return (
      <img
        src={src}
        alt={alt}
        className={`object-cover object-center ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`object-cover object-center ${className}`}
      style={HERO_MASK_STYLE}
    />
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
