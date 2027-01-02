export function TrophyStatIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 mx-auto" fill="none" aria-hidden="true">
      <path d="M11 6h14v9c0 4.4-3.1 8-7 8s-7-3.6-7-8V6Z" fill="#D99B26" />
      <path d="M11 8H7.5c-.8 0-1.5.7-1.5 1.5v2c0 2.5 2 4.5 4.5 4.5H11" stroke="#C68617" strokeWidth="2" />
      <path d="M25 8h3.5c.8 0 1.5.7 1.5 1.5v2c0 2.5-2 4.5-4.5 4.5H25" stroke="#C68617" strokeWidth="2" />
      <path d="M18 23v5" stroke="#B67812" strokeWidth="3" />
      <rect x="12" y="28" width="12" height="3.5" rx="1.5" fill="#9A6008" />
    </svg>
  );
}

export function CustomersStatIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 mx-auto" fill="none" aria-hidden="true">
      <circle cx="14" cy="13" r="4.2" fill="#4E6C8E" />
      <path d="M6.5 27c0-3.9 3.3-6.5 7.5-6.5s7.5 2.6 7.5 6.5" fill="#4E6C8E" />
      <circle cx="23.5" cy="14" r="3.4" fill="#6D86A3" />
      <path d="M20.5 27c.3-3 2.5-5.2 5.7-5.2 2.9 0 5.3 2 5.3 5.2" fill="#6D86A3" />
    </svg>
  );
}

export function ToolsStatIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 mx-auto" fill="none" aria-hidden="true">
      <path d="M8.5 27.5 22 14l2.5 2.5-13.5 13.5-2.5-2.5Z" fill="#7D8590" />
      <path d="M21 10.5c1.5-2 4.5-2.4 6.5-1.1l-2.6 2.6 2 2 2.6-2.6c1.3 2 .9 5-1.1 6.5-1.8 1.3-4.2 1.1-5.8-.3l-1.9-1.9c-1.1-1.6-1.3-3.7.3-5.2Z" fill="#646D78" />
      <path d="M10 11.5 25.5 27l-2 2L8 13.5l2-2Z" fill="#8E96A0" />
      <path d="M7.5 14 14 7.5l3 3-6.5 6.5-3-3Z" fill="#59626D" />
    </svg>
  );
}

export function ClockStatIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 mx-auto" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="12" fill="#ECEFF1" stroke="#A6B0B9" strokeWidth="2.5" />
      <path d="M18 11v7.5l5 3" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhyIcon({ type }: { type: 'experienced' | 'workmanship' | 'support' | 'satisfaction' }) {
  return (
    <div className="w-10 h-10 rounded-full bg-[#1C6ED5] text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
      {type === 'experienced' && (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      )}
      {type === 'workmanship' && (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9" />
          <path d="M17.64 15 22 10.64" />
          <path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91" />
        </svg>
      )}
      {type === 'support' && (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="6" y="7" width="12" height="10" rx="2" fill="#EF4444" />
          <path d="M7 9.5C8.5 8 15.5 8 17 9.5" stroke="#FCA5A5" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="13" r="2" fill="#FEE2E2" />
        </svg>
      )}
      {type === 'satisfaction' && (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </div>
  );
}

export function PlumberMascotSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 160"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Shoulders / Cyan shirt */}
      <path
        d="M12 142 C12 114 34 102 65 102 C96 102 118 114 118 142 L118 147 L12 147 Z"
        fill="#7AD2D2"
        stroke="#223540"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Neck */}
      <path
        d="M52 88 L52 103 C52 109 78 109 78 103 L78 88"
        fill="#FFFFFF"
        stroke="#223540"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Shirt collar */}
      <path
        d="M46 101 C50 112 80 112 84 101"
        stroke="#223540"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Overalls */}
      <path
        d="M36 105 L44 105 L44 122 L86 122 L86 105 L94 105 L94 156 L36 156 Z"
        fill="#223540"
        stroke="#223540"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Face */}
      <path
        d="M43 52 C43 75 51 92 65 92 C79 92 87 75 87 52 Z"
        fill="#FFFFFF"
        stroke="#223540"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Hard hat dome */}
      <path
        d="M35 45 C35 23 48 12 65 12 C82 12 95 23 95 45 Z"
        fill="#FFD447"
        stroke="#223540"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Hat ridges */}
      <path d="M56 15 L53 43" stroke="#223540" strokeWidth="4" strokeLinecap="round" />
      <path d="M74 15 L77 43" stroke="#223540" strokeWidth="4" strokeLinecap="round" />
      {/* Hat brim */}
      <path
        d="M27 50 C36 41 94 41 103 50 C105 53 102 56 97 56 C78 53 52 53 33 56 C28 56 25 53 27 50 Z"
        fill="#FFD447"
        stroke="#223540"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsAppLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.93-5.35 11.93-11.92 0-3.18-1.24-6.17-3.48-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function GoogleLogoIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

export function JustdialLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#FFFFFF" stroke="#0076D7" strokeWidth="2" />
      <path
        d="M10.4 7.6v7.7c0 2.05-1.08 3.22-2.96 3.22-.82 0-1.56-.21-2.04-.54l.66-1.8c.33.22.74.36 1.14.36.8 0 1.2-.5 1.2-1.45V7.6h2Z"
        fill="#0076D7"
      />
      <path
        d="M19.85 7.2h2v11.1h-1.88l-.08-1.04c-.58.78-1.48 1.24-2.54 1.24-2.08 0-3.55-1.66-3.55-4.12 0-2.46 1.5-4.14 3.6-4.14.98 0 1.84.4 2.45 1.06V7.2Zm-2.1 4.78c-1.15 0-1.94.96-1.94 2.4s.79 2.4 1.94 2.4 1.95-.94 1.95-2.4-.79-2.4-1.95-2.4Z"
        fill="#FF6D00"
      />
    </svg>
  );
}

export function AiBotAnimatedIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <g className="animate-bot-head">
        <line x1="12" y1="6.5" x2="12" y2="3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="2.6" r="1.4" fill="#FDE047" className="animate-bot-spark" />
        <rect
          x="4.5"
          y="6.8"
          width="15"
          height="11.4"
          rx="3.6"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M2.5 11.2v2.6M21.5 11.2v2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <g className="animate-bot-eyes">
          <circle cx="9.2" cy="11.8" r="1.35" fill="#FDE047" />
          <circle cx="14.8" cy="11.8" r="1.35" fill="#FDE047" />
        </g>
        <path d="M9.4 15.1c.7.55 1.65.85 2.6.85s1.9-.3 2.6-.85" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FacebookLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF" aria-hidden="true">
      <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73Z" />
    </svg>
  );
}

export function InstagramLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.242 1.308 3.608.058 1.266.069 1.646.069 4.851s-.011 3.584-.069 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.242 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.242-1.308-3.608-.058-1.266-.069-1.646-.069-4.85s.011-3.585.069-4.851c.062-1.366.334-2.634 1.308-3.608.974-.974 2.242-1.246 3.608-1.308 1.266-.058 1.646-.07 4.85-.07ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.668.072 4.948c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.668-.014 4.948-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  );
}

export function YouTubeLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

export function RedditLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF" aria-hidden="true">
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0Zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701ZM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249Zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249Zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095Z" />
    </svg>
  );
}

