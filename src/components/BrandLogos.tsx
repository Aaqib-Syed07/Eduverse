/**
 * Vector recreation of the Eduverse Tuitions brand mark from the pamphlet:
 * Open curved navy/blue book wings, joyful rising student silhouette,
 * three colored stars (orange, blue, coral), and flying paper airplane with dashed trail.
 */
export function EduverseLogo({
  className = '',
  compact = false,
  dark = false,
}: {
  className?: string;
  compact?: boolean;
  dark?: boolean;
}) {
  const titleColor = dark ? 'text-white' : 'text-[#1E2656]';
  const subColor = dark ? 'text-[#E0D9FF]' : 'text-[#4B3B8C]';
  const bookNavy = dark ? '#FFFFFF' : '#1E2656';
  const bookBlue = dark ? '#78B4FF' : '#2563B0';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 42 : 58}
        height={compact ? 36 : 48}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Flying paper plane dashed trail */}
        <path
          d="M52 20 C60 15, 65 21, 70 14"
          stroke={bookBlue}
          strokeWidth="1.6"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        {/* Paper airplane */}
        <path
          d="M68 11 L84 6 L75 21 L72.5 14.5 L68 11Z"
          fill={dark ? '#B5A8FF' : '#4B3B8C'}
        />
        <path d="M72.5 14.5 L84 6 L74 16.5 L72.5 14.5Z" fill={dark ? '#E0D9FF' : '#6F5EC0'} />

        {/* Three stars */}
        <path
          d="M36 9 L37.3 12.2 L40.8 12.5 L38.1 14.8 L38.9 18.2 L36 16.4 L33.1 18.2 L33.9 14.8 L31.2 12.5 L34.7 12.2 Z"
          fill="#F4C430"
        />
        <circle cx="46.5" cy="10.5" r="2.2" fill="#2563B0" />
        <path
          d="M54 14 L54.9 16.1 L57.2 16.3 L55.4 17.8 L56 20 L54 18.8 L52 20 L52.6 17.8 L50.8 16.3 L53.1 16.1 Z"
          fill="#D9465B"
        />

        {/* Rising student silhouette */}
        <circle cx="41" cy="27" r="4.6" fill={bookNavy} />
        <path
          d="M27.5 23.5 C31.5 29.5, 36.2 33.5, 41 33.5 C45.8 33.5, 50.5 29.5, 54.5 23.5 C52 28.5, 48.2 36, 45.2 44.5 L36.8 44.5 C33.8 36, 30 28.5, 27.5 23.5 Z"
          fill={bookNavy}
        />

        {/* Open curved book wings */}
        <path
          d="M6 48 C18 40, 31 41, 41 48 C51 41, 64 40, 76 48 C63 45, 50 47, 41 55 C32 47, 19 45, 6 48 Z"
          fill={bookNavy}
        />
        <path
          d="M11 54 C22 47, 32 48, 41 55 C50 48, 60 47, 71 54 C59 52, 49 54, 41 61 C33 54, 23 52, 11 54 Z"
          fill={bookBlue}
        />
      </svg>

      <div className="leading-none">
        <span
          className={`font-display font-extrabold tracking-tight block ${titleColor} ${
            compact ? 'text-[17px]' : 'text-[22px] sm:text-[26px]'
          }`}
        >
          Eduverse
        </span>
        <span
          className={`font-display font-bold tracking-[0.06em] uppercase block ${subColor} ${
            compact ? 'text-[10px] mt-0.5' : 'text-[12px] sm:text-[13px] mt-1'
          }`}
        >
          Tuitions
        </span>
      </div>
    </div>
  );
}

/**
 * Vector recreation of the Phoniverse multi-color wordmark from the pamphlet:
 * Playful rounded lettering with ringed green planet 'O', launching mini rocket, and star accent.
 */
export function PhoniverseWordmark({
  className = '',
  size = 'lg',
  dark = false,
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
}) {
  const sizeClass =
    size === 'sm'
      ? 'text-[22px]'
      : size === 'md'
        ? 'text-[30px] sm:text-[36px]'
        : 'text-[38px] sm:text-[54px] lg:text-[64px]';

  const planetSize = size === 'sm' ? 'w-6 h-6' : size === 'md' ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16';
  const rocketSize = size === 'sm' ? 20 : size === 'md' ? 30 : 40;

  const letters = [
    { ch: 'P', color: dark ? '#C7D2FE' : '#1E2656' },
    { ch: 'H', color: dark ? '#B8A9FF' : '#4B3B8C' },
    { ch: 'O', color: '#3F8A2E', isPlanet: true },
    { ch: 'N', color: '#E6901A' },
    { ch: 'I', color: '#D9465B', hasStar: true },
    { ch: 'V', color: dark ? '#A5B4FC' : '#4B3B8C' },
    { ch: 'E', color: dark ? '#7DD3FC' : '#2563B0' },
    { ch: 'R', color: '#E05263' },
    { ch: 'S', color: dark ? '#C4B5FD' : '#5B3E96' },
    { ch: 'E', color: dark ? '#93C5FD' : '#1E2656' },
  ];

  return (
    <div
      className={`relative inline-flex items-center font-display font-extrabold tracking-tight leading-none select-none ${sizeClass} ${className}`}
      aria-label="PHONIVERSE"
    >
      {/* Launching rocket above P/H */}
      <svg
        width={rocketSize}
        height={rocketSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`absolute -top-6 sm:-top-8 -left-2 sm:-left-3 -rotate-12 drop-shadow-sm ${
          size === 'sm' ? 'hidden' : 'block'
        }`}
      >
        {/* Flame */}
        <path d="M12 36 C10 42, 16 44, 18 39 C15 39, 13 38, 12 36 Z" fill="#F4C430" />
        <path d="M13 34 C9 40, 14 42, 17 37 Z" fill="#E67A28" />
        {/* Fins */}
        <path d="M14 28 L8 31 L14 34 Z" fill="#D9465B" />
        <path d="M22 36 L20 42 L26 36 Z" fill="#D9465B" />
        {/* Rocket body */}
        <path
          d="M36 10 C32 10, 22 14, 16 24 L24 32 C34 26, 38 16, 36 10 Z"
          fill="#FFFFFF"
          stroke="#1E2656"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Nose cone */}
        <path d="M36 10 C34 10, 30 11, 27 13 L35 21 C37 18, 38 14, 36 10 Z" fill="#D9465B" />
        {/* Window */}
        <circle cx="26" cy="22" r="4" fill="#2563B0" stroke="#1E2656" strokeWidth="2" />
        <circle cx="24.8" cy="20.8" r="1.1" fill="#FFFFFF" />
      </svg>

      {letters.map((item, idx) =>
        item.isPlanet ? (
          <span
            key={idx}
            className={`relative inline-flex items-center justify-center mx-0.5 ${planetSize}`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 64 64" fill="none" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id={`planetGrad-${size}`} cx="35%" cy="30%" r="68%">
                  <stop offset="0%" stopColor="#7ED356" />
                  <stop offset="55%" stopColor="#3F8A2E" />
                  <stop offset="100%" stopColor="#21531A" />
                </radialGradient>
              </defs>
              {/* Back ring */}
              <path
                d="M8 38 C16 27, 48 19, 56 26"
                stroke={dark ? '#93C5FD' : '#6FA8DC'}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Planet sphere */}
              <circle cx="32" cy="32" r="20" fill={`url(#planetGrad-${size})`} />
              {/* Subtle continent arc */}
              <path
                d="M22 24 C27 22, 34 25, 31 32 C28 38, 22 39, 20 34 Z"
                fill="rgba(255,255,255,0.22)"
              />
              <circle cx="40" cy="38" r="5" fill="rgba(255,255,255,0.16)" />
              {/* Front ring */}
              <path
                d="M7 38 C15 47, 50 38, 57 26"
                stroke={dark ? '#E0F2FE' : '#EBF4FC'}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M7 38 C15 47, 50 38, 57 26"
                stroke="#2563B0"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        ) : (
          <span
            key={idx}
            className="relative inline-block"
            style={{ color: item.color }}
          >
            {item.ch}
            {item.hasStar && (
              <svg
                viewBox="0 0 24 24"
                fill="#D9465B"
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute -top-2 sm:-top-3 left-1/2 -translate-x-1/2"
                aria-hidden="true"
              >
                <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
              </svg>
            )}
          </span>
        )
      )}
    </div>
  );
}
