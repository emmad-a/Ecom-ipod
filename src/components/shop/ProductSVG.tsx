"use client";

interface ProductSVGProps {
  category: string;
  color: string;
  rotation?: number; // 0-3 for different angles
  size?: number;
  className?: string;
}

export default function ProductSVG({ category, color, rotation = 0, size = 200, className = "" }: ProductSVGProps) {
  const isLight = ["#f5f5f5", "#c0c0c0", "#d4d4d4", "#8e8e8e"].includes(color);
  const strokeColor = isLight ? "#999" : "rgba(255,255,255,0.15)";
  const labelColor = isLight ? "#333" : "#fff";
  const shadowColor = isLight ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.2)";

  const shapes: Record<string, React.ReactNode[]> = {
    HOODIE: [
      // Front
      <svg key="f" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <defs>
          <linearGradient id={`hg-${color}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={adjustBrightness(color, -20)} />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="230" rx="70" ry="6" fill={shadowColor} />
        {/* Body */}
        <path d="M45 85 L45 210 Q45 220 55 220 L145 220 Q155 220 155 210 L155 85" fill={`url(#hg-${color})`} stroke={strokeColor} strokeWidth="1" />
        {/* Shoulders & Hood */}
        <path d="M45 85 L20 105 L20 140 L45 130 L45 85 Z" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M155 85 L180 105 L180 140 L155 130 L155 85 Z" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        {/* Hood */}
        <path d="M60 85 Q60 30 100 25 Q140 30 140 85" fill={adjustBrightness(color, 5)} stroke={strokeColor} strokeWidth="1" />
        <path d="M72 80 Q72 42 100 38 Q128 42 128 80" fill="none" stroke={strokeColor} strokeWidth="0.5" />
        {/* Hood opening */}
        <ellipse cx="100" cy="85" rx="48" ry="8" fill={adjustBrightness(color, -15)} />
        {/* Pocket */}
        <path d="M65 155 L135 155 L135 190 Q135 195 130 195 L70 195 Q65 195 65 190 Z" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        {/* Strings */}
        <line x1="88" y1="85" x2="85" y2="120" stroke={strokeColor} strokeWidth="1" />
        <line x1="112" y1="85" x2="115" y2="120" stroke={strokeColor} strokeWidth="1" />
      </svg>,
      // Back
      <svg key="b" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="70" ry="6" fill={shadowColor} />
        <path d="M45 85 L45 210 Q45 220 55 220 L145 220 Q155 220 155 210 L155 85" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M45 85 L20 105 L20 140 L45 130" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M155 85 L180 105 L180 140 L155 130" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M60 85 Q60 30 100 25 Q140 30 140 85" fill={adjustBrightness(color, 5)} stroke={strokeColor} strokeWidth="1" />
        {/* Back logo area */}
        <text x="100" y="160" textAnchor="middle" fill={labelColor} opacity="0.12" fontSize="28" fontWeight="800" fontFamily="system-ui">BRAND</text>
      </svg>,
      // Side left
      <svg key="sl" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="40" ry="6" fill={shadowColor} />
        <path d="M70 85 L70 210 Q70 220 80 220 L130 220 Q135 220 135 210 L135 85" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M70 85 L55 100 L55 140 L70 130" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M80 85 Q85 35 102 30 Q120 35 125 85" fill={adjustBrightness(color, 5)} stroke={strokeColor} strokeWidth="1" />
        <ellipse cx="102" cy="85" rx="28" ry="6" fill={adjustBrightness(color, -15)} />
      </svg>,
      // Side right
      <svg key="sr" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="40" ry="6" fill={shadowColor} />
        <path d="M65 85 L65 210 Q65 220 70 220 L120 220 Q130 220 130 210 L130 85" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M130 85 L145 100 L145 140 L130 130" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M75 85 Q80 35 98 30 Q115 35 120 85" fill={adjustBrightness(color, 5)} stroke={strokeColor} strokeWidth="1" />
        <ellipse cx="98" cy="85" rx="28" ry="6" fill={adjustBrightness(color, -15)} />
      </svg>,
    ],
    "T-SHIRT": [
      // Front
      <svg key="f" viewBox="0 0 200 220" width={size} height={size * 1.1} className={className}>
        <ellipse cx="100" cy="212" rx="65" ry="5" fill={shadowColor} />
        <path d="M55 60 L55 200 Q55 210 65 210 L135 210 Q145 210 145 200 L145 60" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M55 60 L15 80 L25 110 L55 95" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        <path d="M145 60 L185 80 L175 110 L145 95" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        {/* Collar */}
        <path d="M75 55 Q100 70 125 55 Q115 45 100 42 Q85 45 75 55 Z" fill={adjustBrightness(color, -12)} stroke={strokeColor} strokeWidth="0.8" />
      </svg>,
      // Back
      <svg key="b" viewBox="0 0 200 220" width={size} height={size * 1.1} className={className}>
        <ellipse cx="100" cy="212" rx="65" ry="5" fill={shadowColor} />
        <path d="M55 60 L55 200 Q55 210 65 210 L135 210 Q145 210 145 200 L145 60" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M55 60 L15 80 L25 110 L55 95" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        <path d="M145 60 L185 80 L175 110 L145 95" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        <path d="M75 55 Q100 48 125 55" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <text x="100" y="145" textAnchor="middle" fill={labelColor} opacity="0.1" fontSize="24" fontWeight="800" fontFamily="system-ui">BRAND</text>
      </svg>,
      // Side
      <svg key="sl" viewBox="0 0 200 220" width={size} height={size * 1.1} className={className}>
        <ellipse cx="100" cy="212" rx="35" ry="5" fill={shadowColor} />
        <path d="M75 60 L75 200 Q75 210 82 210 L118 210 Q125 210 125 200 L125 60" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M75 60 L55 75 L60 100 L75 90" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        <path d="M88 55 Q100 60 112 55 Q108 48 100 46 Q92 48 88 55 Z" fill={adjustBrightness(color, -12)} stroke={strokeColor} strokeWidth="0.5" />
      </svg>,
      // Side right
      <svg key="sr" viewBox="0 0 200 220" width={size} height={size * 1.1} className={className}>
        <ellipse cx="100" cy="212" rx="35" ry="5" fill={shadowColor} />
        <path d="M75 60 L75 200 Q75 210 82 210 L118 210 Q125 210 125 200 L125 60" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M125 60 L145 75 L140 100 L125 90" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        <path d="M88 55 Q100 60 112 55 Q108 48 100 46 Q92 48 88 55 Z" fill={adjustBrightness(color, -12)} stroke={strokeColor} strokeWidth="0.5" />
      </svg>,
    ],
    CAP: [
      // Front
      <svg key="f" viewBox="0 0 200 160" width={size} height={size * 0.8} className={className}>
        <ellipse cx="100" cy="148" rx="60" ry="5" fill={shadowColor} />
        <ellipse cx="100" cy="100" rx="65" ry="25" fill={adjustBrightness(color, -5)} stroke={strokeColor} strokeWidth="1" />
        <path d="M35 100 Q35 50 100 40 Q165 50 165 100" fill={color} stroke={strokeColor} strokeWidth="1" />
        {/* Brim */}
        <path d="M30 100 Q30 115 60 130 L160 130 Q170 115 170 100 Q170 105 100 108 Q30 105 30 100 Z" fill={adjustBrightness(color, -15)} stroke={strokeColor} strokeWidth="1" />
        {/* Button top */}
        <circle cx="100" cy="40" r="4" fill={adjustBrightness(color, -20)} />
        {/* Logo */}
        <text x="100" y="80" textAnchor="middle" fill={labelColor} opacity="0.3" fontSize="14" fontWeight="700" fontFamily="system-ui">BRAND</text>
      </svg>,
      // Side
      <svg key="s" viewBox="0 0 200 160" width={size} height={size * 0.8} className={className}>
        <ellipse cx="100" cy="148" rx="50" ry="5" fill={shadowColor} />
        <path d="M60 100 Q60 45 110 38 Q155 45 155 100" fill={color} stroke={strokeColor} strokeWidth="1" />
        <ellipse cx="108" cy="100" rx="50" ry="18" fill={adjustBrightness(color, -5)} stroke={strokeColor} strokeWidth="1" />
        <path d="M155 100 Q160 112 170 125 L185 130 Q175 118 158 100" fill={adjustBrightness(color, -15)} stroke={strokeColor} strokeWidth="1" />
        <circle cx="110" cy="38" r="3.5" fill={adjustBrightness(color, -20)} />
      </svg>,
      // Back
      <svg key="b" viewBox="0 0 200 160" width={size} height={size * 0.8} className={className}>
        <ellipse cx="100" cy="148" rx="60" ry="5" fill={shadowColor} />
        <ellipse cx="100" cy="100" rx="65" ry="25" fill={adjustBrightness(color, -5)} stroke={strokeColor} strokeWidth="1" />
        <path d="M35 100 Q35 50 100 40 Q165 50 165 100" fill={color} stroke={strokeColor} strokeWidth="1" />
        <circle cx="100" cy="40" r="4" fill={adjustBrightness(color, -20)} />
        {/* Strap */}
        <path d="M60 108 Q100 120 140 108" fill="none" stroke={strokeColor} strokeWidth="1.5" />
        <rect x="95" y="108" width="10" height="8" rx="1" fill={adjustBrightness(color, -20)} />
      </svg>,
      // Side 2
      <svg key="s2" viewBox="0 0 200 160" width={size} height={size * 0.8} className={className}>
        <ellipse cx="100" cy="148" rx="50" ry="5" fill={shadowColor} />
        <path d="M140 100 Q140 45 90 38 Q45 45 45 100" fill={color} stroke={strokeColor} strokeWidth="1" />
        <ellipse cx="92" cy="100" rx="50" ry="18" fill={adjustBrightness(color, -5)} stroke={strokeColor} strokeWidth="1" />
        <path d="M45 100 Q40 112 30 125 L15 130 Q25 118 42 100" fill={adjustBrightness(color, -15)} stroke={strokeColor} strokeWidth="1" />
        <circle cx="90" cy="38" r="3.5" fill={adjustBrightness(color, -20)} />
      </svg>,
    ],
    ACCESSORY: [
      // View 1 - metallic case/keychain
      <svg key="f" viewBox="0 0 160 160" width={size} height={size} className={className}>
        <defs>
          <linearGradient id={`ag-${color}`} x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor={adjustBrightness(color, 20)} />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor={adjustBrightness(color, -15)} />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="148" rx="40" ry="4" fill={shadowColor} />
        <rect x="30" y="30" width="100" height="110" rx="16" fill={`url(#ag-${color})`} stroke={strokeColor} strokeWidth="1" />
        <rect x="40" y="40" width="80" height="90" rx="10" fill="none" stroke={strokeColor} strokeWidth="0.5" />
        <text x="80" y="92" textAnchor="middle" fill={labelColor} opacity="0.35" fontSize="11" fontWeight="700" fontFamily="system-ui" letterSpacing="2">BRAND</text>
      </svg>,
      // View 2 - angled
      <svg key="a" viewBox="0 0 160 160" width={size} height={size} className={className}>
        <ellipse cx="85" cy="148" rx="35" ry="4" fill={shadowColor} />
        <path d="M40 35 L120 30 L130 135 L50 140 Z" rx="12" fill={color} stroke={strokeColor} strokeWidth="1" />
        <text x="85" y="92" textAnchor="middle" fill={labelColor} opacity="0.3" fontSize="10" fontWeight="700" fontFamily="system-ui" letterSpacing="2" transform="rotate(-2, 85, 92)">BRAND</text>
      </svg>,
      // View 3
      <svg key="b" viewBox="0 0 160 160" width={size} height={size} className={className}>
        <ellipse cx="80" cy="148" rx="40" ry="4" fill={shadowColor} />
        <rect x="30" y="30" width="100" height="110" rx="16" fill={adjustBrightness(color, -5)} stroke={strokeColor} strokeWidth="1" />
      </svg>,
      // View 4
      <svg key="s" viewBox="0 0 160 160" width={size} height={size} className={className}>
        <ellipse cx="80" cy="148" rx="20" ry="4" fill={shadowColor} />
        <rect x="65" y="30" width="30" height="110" rx="8" fill={color} stroke={strokeColor} strokeWidth="1" />
      </svg>,
    ],
    POSTER: [
      <svg key="f" viewBox="0 0 180 240" width={size} height={size * 1.33} className={className}>
        <ellipse cx="90" cy="232" rx="65" ry="5" fill={shadowColor} />
        <rect x="15" y="10" width="150" height="215" rx="2" fill={color} stroke={strokeColor} strokeWidth="1" />
        <rect x="25" y="20" width="130" height="155" rx="1" fill={adjustBrightness(color, 10)} opacity="0.3" />
        <circle cx="90" cy="90" r="35" fill="none" stroke={labelColor} opacity="0.15" strokeWidth="1" />
        <text x="90" y="200" textAnchor="middle" fill={labelColor} opacity="0.2" fontSize="10" fontWeight="700" fontFamily="system-ui" letterSpacing="3">BRAND</text>
      </svg>,
      <svg key="a" viewBox="0 0 180 240" width={size} height={size * 1.33} className={className}>
        <ellipse cx="95" cy="232" rx="55" ry="5" fill={shadowColor} />
        <path d="M25 15 L160 10 L165 220 L30 225 Z" fill={color} stroke={strokeColor} strokeWidth="1" />
        <circle cx="95" cy="110" r="30" fill="none" stroke={labelColor} opacity="0.12" strokeWidth="1" />
      </svg>,
      <svg key="b" viewBox="0 0 180 240" width={size} height={size * 1.33} className={className}>
        <ellipse cx="90" cy="232" rx="65" ry="5" fill={shadowColor} />
        <rect x="15" y="10" width="150" height="215" rx="2" fill={adjustBrightness(color, -5)} stroke={strokeColor} strokeWidth="1" />
      </svg>,
      <svg key="s" viewBox="0 0 180 240" width={size} height={size * 1.33} className={className}>
        <ellipse cx="95" cy="232" rx="55" ry="5" fill={shadowColor} />
        <path d="M30 15 L155 10 L150 220 L25 225 Z" fill={color} stroke={strokeColor} strokeWidth="1" />
      </svg>,
    ],
    JACKET: [
      // Front
      <svg key="f" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="70" ry="6" fill={shadowColor} />
        <path d="M45 65 L45 210 Q45 220 55 220 L145 220 Q155 220 155 210 L155 65" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M45 65 L15 85 L15 135 L45 120" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M155 65 L185 85 L185 135 L155 120" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        {/* Collar */}
        <path d="M65 60 L80 45 L100 50 L120 45 L135 60" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        {/* Zipper */}
        <line x1="100" y1="60" x2="100" y2="220" stroke={strokeColor} strokeWidth="1.5" />
        <rect x="96" y="58" width="8" height="12" rx="2" fill={adjustBrightness(color, -25)} stroke={strokeColor} strokeWidth="0.5" />
        {/* Pockets */}
        <path d="M55 150 L90 150 L90 190 L55 190 Z" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <path d="M110 150 L145 150 L145 190 L110 190 Z" fill="none" stroke={strokeColor} strokeWidth="0.8" />
      </svg>,
      // Back
      <svg key="b" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="70" ry="6" fill={shadowColor} />
        <path d="M45 65 L45 210 Q45 220 55 220 L145 220 Q155 220 155 210 L155 65" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M45 65 L15 85 L15 135 L45 120" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M155 65 L185 85 L185 135 L155 120" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M65 60 L80 45 L100 50 L120 45 L135 60" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="1" />
        <text x="100" y="155" textAnchor="middle" fill={labelColor} opacity="0.12" fontSize="30" fontWeight="800" fontFamily="system-ui">BRAND</text>
      </svg>,
      // Side
      <svg key="sl" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="40" ry="5" fill={shadowColor} />
        <path d="M70 65 L70 210 Q70 220 78 220 L122 220 Q130 220 130 210 L130 65" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M70 65 L52 80 L52 125 L70 115" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M78 60 L90 48 L100 52 L108 48 L118 60" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="0.8" />
      </svg>,
      <svg key="sr" viewBox="0 0 200 240" width={size} height={size * 1.2} className={className}>
        <ellipse cx="100" cy="230" rx="40" ry="5" fill={shadowColor} />
        <path d="M70 65 L70 210 Q70 220 78 220 L122 220 Q130 220 130 210 L130 65" fill={color} stroke={strokeColor} strokeWidth="1" />
        <path d="M130 65 L148 80 L148 125 L130 115" fill={adjustBrightness(color, -10)} stroke={strokeColor} strokeWidth="1" />
        <path d="M78 60 L90 48 L100 52 L108 48 L118 60" fill={adjustBrightness(color, -8)} stroke={strokeColor} strokeWidth="0.8" />
      </svg>,
    ],
  };

  // Map category to shape key
  const shapeKey = category === "JACKET" ? "JACKET" : category === "HOODIE" ? "HOODIE" : category === "T-SHIRT" ? "T-SHIRT" : category === "CAP" ? "CAP" : category === "POSTER" ? "POSTER" : "ACCESSORY";

  const views = shapes[shapeKey] || shapes["ACCESSORY"];
  const viewIndex = rotation % views.length;

  return <>{views[viewIndex]}</>;
}

function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}
