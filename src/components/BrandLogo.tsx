import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

export const BRAND_LOGO_URL = '/assets/aistudio/rlgs-akademi-profil-800_993df029.png';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

const TEXT_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'text-[17px]',
  md: 'text-xl',
  lg: 'text-2xl',
};

export default function BrandLogo({
  size = 'sm',
  showText = true,
  subtitle,
  className = '',
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-xs ${SIZE_CLASSES[size]}`}
      >
        {!imgError ? (
          <img
            src={BRAND_LOGO_URL}
            alt="RLGS Akademi Logosu"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <GraduationCap className="h-5 w-5 text-[#0F2D59]" aria-hidden="true" />
        )}
      </span>

      {showText && (
        <span className="flex flex-col text-left leading-none">
          <span
            className={`font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-100 ${TEXT_CLASSES[size]}`}
          >
            <span className="text-[#0F2D59] dark:text-amber-400">RLGS</span>{' '}
            <span className="text-slate-900 dark:text-slate-100">Akademi</span>
          </span>
          {subtitle && (
            <span className="mt-1 text-[10px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
