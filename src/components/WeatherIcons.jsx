import React from 'react';

// Common icon styles and paths matching Apple's SF Symbols style
export const WeatherIcon = ({ name, className = '', size = 32 }) => {
  const styles = {
    display: 'inline-block',
    verticalAlign: 'middle',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'clear': // Sunny
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-sunny ${className}`}>
          <circle cx="12" cy="12" r="5" fill="rgba(255, 204, 0, 0.2)" stroke="#FFCC00" strokeWidth="2" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="#FFCC00" strokeWidth="2.5" />
        </svg>
      );

    case 'partly-cloudy':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-cloudy ${className}`}>
          <path d="M12 10a4 4 0 1 1-4-4 4 4 0 0 1 4 4Z" fill="rgba(255, 204, 0, 0.2)" stroke="#FFCC00" strokeWidth="2" />
          <path d="M12 2v2M4.93 4.93l1.41 1.41M2 12h2M17.66 6.34l1.41-1.41" stroke="#FFCC00" strokeWidth="2" />
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" stroke="#FFFFFF" fill="rgba(255, 255, 255, 0.2)" strokeWidth="2" />
        </svg>
      );

    case 'cloudy':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-cloud ${className}`}>
          <path d="M18 10h-1.26A8 8 0 1 0 4 16.25a5 5 0 0 0 14 1.33c2.76 0 5-2.24 5-5s-2.24-5-5-5z" stroke="#E2E8F0" fill="rgba(255, 255, 255, 0.25)" strokeWidth="2" />
        </svg>
      );

    case 'drizzle':
    case 'showers':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-rain ${className}`}>
          <path d="M18 10h-1.26A8 8 0 1 0 4 16.25a5 5 0 0 0 14 1.33c2.76 0 5-2.24 5-5s-2.24-5-5-5z" stroke="#90CDF4" fill="rgba(255, 255, 255, 0.2)" strokeWidth="2" />
          <path d="M8 20v2M12 18v3M16 20v2" stroke="#90CDF4" strokeWidth="2.5" />
        </svg>
      );

    case 'rain':
    case 'rain-heavy':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-rain-heavy ${className}`}>
          <path d="M18 10h-1.26A8 8 0 1 0 4 16.25a5 5 0 0 0 14 1.33c2.76 0 5-2.24 5-5s-2.24-5-5-5z" stroke="#4299E1" fill="rgba(144, 205, 244, 0.3)" strokeWidth="2" />
          <path d="M8 19l-1 3M12 18l-1 4M16 19l-1 3" stroke="#4299E1" strokeWidth="2.5" />
        </svg>
      );

    case 'snow':
    case 'snow-heavy':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-snow ${className}`}>
          <path d="M18 10h-1.26A8 8 0 1 0 4 16.25a5 5 0 0 0 14 1.33c2.76 0 5-2.24 5-5s-2.24-5-5-5z" stroke="#E2E8F0" fill="rgba(255, 255, 255, 0.2)" strokeWidth="2" />
          <path d="M8 19h.01M12 19h.01M16 19h.01M10 21h.01M14 21h.01" stroke="#E2E8F0" strokeWidth="3" />
        </svg>
      );

    case 'thunderstorm':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-thunder ${className}`}>
          <path d="M18 10h-1.26A8 8 0 1 0 4 16.25a5 5 0 0 0 14 1.33c2.76 0 5-2.24 5-5s-2.24-5-5-5z" stroke="#718096" fill="rgba(113, 128, 150, 0.2)" strokeWidth="2" />
          <path d="M13 18l-3 3h3l-1 3 4-4h-3l2-2" stroke="#ECC94B" fill="#ECC94B" strokeWidth="1.5" />
        </svg>
      );

    case 'fog':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={`icon-fog ${className}`}>
          <path d="M18 10h-1.26A8 8 0 1 0 4 16.25a5 5 0 0 0 14 1.33c2.76 0 5-2.24 5-5s-2.24-5-5-5z" stroke="#CBD5E0" fill="rgba(203, 213, 224, 0.2)" strokeWidth="2" />
          <path d="M5 20h14M8 22h8" stroke="#CBD5E0" strokeWidth="2" />
        </svg>
      );

    case 'wind':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" stroke="#CBD5E0" strokeWidth="2" />
        </svg>
      );

    case 'humidity':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" stroke="#3182CE" fill="rgba(49, 130, 206, 0.2)" strokeWidth="2" />
        </svg>
      );

    case 'uv':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <circle cx="12" cy="12" r="4" stroke="#DD6B20" fill="rgba(221, 107, 32, 0.2)" strokeWidth="2" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="#DD6B20" strokeWidth="2" />
        </svg>
      );

    case 'visibility':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#319795" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" stroke="#319795" fill="rgba(49, 151, 149, 0.2)" strokeWidth="2" />
        </svg>
      );

    case 'pressure':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <circle cx="12" cy="12" r="10" stroke="#805AD5" strokeWidth="2" />
          <path d="M12 6v6l4 2" stroke="#805AD5" strokeWidth="2.5" />
        </svg>
      );

    case 'sunrise':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <path d="M18 22H6M12 18V2m0 0l-3 3m3-3l3 3" stroke="#D69E2E" strokeWidth="2" />
          <path d="M22 22a10 10 0 0 0-20 0" stroke="#CBD5E0" strokeWidth="2" />
        </svg>
      );

    case 'sunset':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <path d="M18 22H6M12 2v16m0 0l-3-3m3 3l3-3" stroke="#DD6B20" strokeWidth="2" />
          <path d="M22 22a10 10 0 0 0-20 0" stroke="#CBD5E0" strokeWidth="2" />
        </svg>
      );

    case 'search':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );

    case 'list':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <line x1="3" y1="6" x2="3.01" y2="6" strokeWidth="3" />
          <line x1="3" y1="12" x2="3.01" y2="12" strokeWidth="3" />
          <line x1="3" y1="18" x2="3.01" y2="18" strokeWidth="3" />
        </svg>
      );

    case 'location':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <polygon points="3 11 22 2 13 21 11 13 3 11" fill="rgba(255, 255, 255, 0.2)" />
        </svg>
      );

    case 'plus':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );

    case 'trash':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <line x1="10" y1="11" x2="10" y2="17" />
          <line x1="14" y1="11" x2="14" y2="17" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} style={styles} className={className}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
};
