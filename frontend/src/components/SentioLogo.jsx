import React from 'react';

const TEAL_PATH =
  'M68 0 H392 V66 H174 A59 59 0 0 0 174 184 H286 A15 15 0 0 1 286 214 H0 V184 H68 Z';
const WHITE_PATH =
  'M392 324 H68 V258 H286 A59 59 0 0 0 286 140 H174 A15 15 0 0 1 174 110 H460 V140 H392 Z';

const SentioLogo = ({ size = 40, variant = 'badge', className = '', style }) => {
  if (variant === 'mark') {
    const height = Math.round(size * (324 / 460));
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 324"
        width={size}
        height={height}
        className={className}
        style={{ display: 'block', flexShrink: 0, ...style }}
        role="img"
        aria-label="SENTIO"
      >
        <path d={TEAL_PATH} fill="#5bc3c0" />
        <path d={WHITE_PATH} fill="#f4f7f8" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={className}
      style={{ display: 'block', flexShrink: 0, ...style }}
      role="img"
      aria-label="SENTIO"
    >
      <rect width="512" height="512" rx="112" fill="#080f12" />
      <g transform="translate(53.6, 113.44) scale(0.88)">
        <path d={TEAL_PATH} fill="#5bc3c0" />
        <path d={WHITE_PATH} fill="#f4f7f8" />
      </g>
    </svg>
  );
};

export default SentioLogo;
