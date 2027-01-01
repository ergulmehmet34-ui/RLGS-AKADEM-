import { useState } from 'react';
import { SubjectInfo } from '../types/lgs';

interface SubjectMediaProps {
  subject: SubjectInfo;
  className?: string;
}

function ArchitecturalIllustration({ subject }: { subject: SubjectInfo }) {
  if (subject.slug === 'din-kulturu') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F7F3E9]">
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="#F7F3E9" />
          <g stroke="#A16207" strokeOpacity="0.22" fill="none" strokeWidth="1.5">
            <circle cx="320" cy="180" r="112" />
            <circle cx="320" cy="180" r="76" />
            <rect
              x="241"
              y="101"
              width="158"
              height="158"
              transform="rotate(0 320 180)"
            />
            <rect
              x="241"
              y="101"
              width="158"
              height="158"
              transform="rotate(45 320 180)"
            />
            <path d="M80 180 H560" strokeDasharray="4 6" />
            <path d="M320 24 V336" strokeDasharray="4 6" />
          </g>
          <g stroke="#A16207" strokeOpacity="0.52" fill="none" strokeWidth="1.5">
            <polygon points="320,92 382,118 408,180 382,242 320,268 258,242 232,180 258,118" />
            <circle cx="320" cy="180" r="24" fill="#A16207" fillOpacity="0.1" />
          </g>
        </svg>
      </div>
    );
  }

  if (subject.slug === 'ingilizce') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F3EFFA]">
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="#F3EFFA" />
          <g stroke="#6D28D9" strokeOpacity="0.2" fill="none" strokeWidth="1.5">
            <line x1="64" y1="90" x2="576" y2="90" />
            <line x1="64" y1="150" x2="576" y2="150" />
            <line x1="64" y1="210" x2="576" y2="210" />
            <line x1="64" y1="270" x2="576" y2="270" />
          </g>
          <g>
            <rect
              x="146"
              y="108"
              width="210"
              height="74"
              rx="10"
              fill="#FFFFFF"
              stroke="#6D28D9"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />
            <line
              x1="172"
              y1="136"
              x2="312"
              y2="136"
              stroke="#6D28D9"
              strokeOpacity="0.58"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="172"
              y1="156"
              x2="262"
              y2="156"
              stroke="#64748B"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <rect
              x="284"
              y="196"
              width="210"
              height="74"
              rx="10"
              fill="#6D28D9"
              fillOpacity="0.1"
              stroke="#6D28D9"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />
            <line
              x1="310"
              y1="224"
              x2="454"
              y2="224"
              stroke="#6D28D9"
              strokeOpacity="0.62"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="310"
              y1="244"
              x2="404"
              y2="244"
              stroke="#6D28D9"
              strokeOpacity="0.38"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="flex h-full w-full items-center justify-center bg-slate-100 px-6 text-center dark:bg-slate-800"
      aria-hidden="true"
    >
      <span className="font-display text-lg font-bold tracking-tight text-slate-500 dark:text-slate-400">
        {subject.shortName}
      </span>
    </div>
  );
}

export default function SubjectMedia({ subject, className = '' }: SubjectMediaProps) {
  const [imageError, setImageError] = useState(false);

  if (!subject.image || imageError) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <ArchitecturalIllustration subject={subject} />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 dark:bg-slate-800 ${className}`}>
      <img
        src={subject.image}
        alt={`${subject.name} çalışma masası ve materyalleri`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}
