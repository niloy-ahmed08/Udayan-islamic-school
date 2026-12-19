import { GeometricDivider } from './GeometricDivider';

interface SectionTitleProps {
  eyebrow?: string;
  arabic?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  variant?: 'light' | 'dark';
}

/** Reusable editorial heading with optional Arabic accent and geometric divider. */
export function SectionTitle({
  eyebrow,
  arabic,
  title,
  subtitle,
  align = 'center',
  variant = 'light',
}: SectionTitleProps) {
  const isDark = variant === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-10 md:mb-12 ${alignClass}`}>
      {arabic && (
        <p
          className={`font-arabic text-2xl md:text-3xl mb-1 leading-relaxed ${
            isDark ? 'text-[#E8D29B]' : 'text-[#C9A24B]'
          }`}
        >
          {arabic}
        </p>
      )}
      {eyebrow && (
        <p
          className={`text-xs md:text-sm font-semibold tracking-wider mb-2 ${
            isDark ? 'text-[#E8D29B]/90' : 'text-[#0B4D3A]/80'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-snug ${
          isDark ? 'text-[#FAF7F0]' : 'text-[#0B4D3A]'
        }`}
      >
        {title}
      </h2>
      {align === 'center' && <GeometricDivider variant={variant} className="mt-4" />}
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#E8F1EC]/85' : 'text-[#3F554C]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
