interface GeometricDividerProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/** Subtle Islamic 8-point star ornamental divider between sections. */
export function GeometricDivider({ variant = 'light', className = '' }: GeometricDividerProps) {
  const strokeColor = variant === 'dark' ? '#E8D29B' : '#C9A24B';
  const lineClass = variant === 'dark' ? 'bg-[#E8D29B]/25' : 'bg-[#C9A24B]/35';

  return (
    <div className={`flex items-center justify-center gap-4 w-full max-w-md mx-auto ${className}`} aria-hidden="true">
      <div className={`h-px flex-1 ${lineClass}`} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 1.5L14.9 9.1L22.5 12L14.9 14.9L12 22.5L9.1 14.9L1.5 12L9.1 9.1L12 1.5Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill={strokeColor}
          fillOpacity="0.14"
        />
        <circle cx="12" cy="12" r="2.2" fill={strokeColor} />
      </svg>
      <div className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}
