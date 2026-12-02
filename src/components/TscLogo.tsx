interface TscLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function TscLogo({ variant = 'light', compact = false, className = '' }: TscLogoProps) {
  const mainText = variant === 'light' ? '#FFFFFF' : '#121A45';
  const railColor = variant === 'light' ? '#7BB6F0' : '#24379A';
  const accentColor = '#DE781E';
  const subText = variant === 'light' ? '#CBD5E1' : '#475569';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}>
      {/* Clean transparent vector version of TSC's signature trench-box emblem */}
      <svg
        viewBox="0 0 64 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${compact ? 'w-10 h-9' : 'w-10 h-9 sm:w-12 sm:h-10'}`}
      >
        {/* Top spreader bar */}
        <rect x="6" y="7" width="52" height="5" rx="1.5" fill={railColor} />
        {/* Bottom spreader bar */}
        <rect x="6" y="42" width="52" height="5" rx="1.5" fill={railColor} />
        {/* Left aluminum sidewall rail */}
        <rect x="11" y="3" width="6" height="48" rx="1.5" fill={mainText} />
        <rect x="12.5" y="13" width="3" height="28" rx="0.75" fill={accentColor} />
        {/* Right aluminum sidewall rail */}
        <rect x="47" y="3" width="6" height="48" rx="1.5" fill={mainText} />
        <rect x="48.5" y="13" width="3" height="28" rx="0.75" fill={accentColor} />
        {/* Spreader pin caps */}
        <circle cx="8" cy="9.5" r="2" fill={accentColor} />
        <circle cx="56" cy="9.5" r="2" fill={accentColor} />
        <circle cx="8" cy="44.5" r="2" fill={accentColor} />
        <circle cx="56" cy="44.5" r="2" fill={accentColor} />
        {/* TSC monogram centered inside the shield */}
        <text
          x="32"
          y="33"
          textAnchor="middle"
          fill={mainText}
          fontFamily="Oswald, sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="1.2"
        >
          TSC
        </text>
      </svg>

      <div className="flex flex-col leading-none min-w-0">
        <span
          className="font-display font-bold uppercase tracking-wide sm:tracking-wider text-[1rem] sm:text-[1.18rem] whitespace-nowrap"
          style={{ color: mainText }}
        >
          Trench System Control
        </span>
        {!compact && (
          <span
            className="hidden sm:block text-[9px] xl:text-[10px] font-semibold uppercase tracking-[0.16em] xl:tracking-[0.2em] mt-1 whitespace-nowrap"
            style={{ color: subText }}
          >
            American-Made Aluminum Shoring
          </span>
        )}
      </div>
    </div>
  );
}
