import React from 'react';

export function AthleteWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-y-0 right-0 w-full sm:w-[540px] lg:w-[760px] flex items-center justify-end overflow-hidden z-0"
    >
      <svg
        viewBox="0 0 720 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[380px] sm:w-[520px] lg:w-[720px] h-auto text-[#1746A2] opacity-[0.06] translate-x-10 sm:translate-x-6 lg:translate-x-8"
      >
        {/* Flowing architectural track arcs & motion lines */}
        <path
          d="M80 560C220 490 380 390 690 120"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M110 600C250 530 420 420 710 175"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="10 14"
        />
        <path
          d="M160 635C310 565 470 460 720 245"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Horizontal speed / motion lines behind runner */}
        <line x1="70" y1="235" x2="215" y2="235" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="115" y1="262" x2="245" y2="262" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="50" y1="289" x2="185" y2="289" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="95" y1="316" x2="220" y2="316" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

        {/* Dynamic Running Athlete Silhouette */}
        <g transform="translate(215, 145)">
          {/* Head */}
          <circle cx="148" cy="36" r="22" fill="currentColor" />
          {/* Torso + Striding Limbs */}
          <path
            d="M132 66C146 66 158 76 156 92L144 176L196 218C204 224 206 235 201 244L176 302C171 312 159 316 149 311C139 306 135 294 140 284L160 240L116 206L82 264L24 294C14 299 2 295 -3 285C-8 275 -4 263 6 258L58 232L96 164L108 92C110 77 119 66 132 66Z"
            fill="currentColor"
          />
          {/* Leading & Trailing Arms */}
          <path
            d="M126 78L76 112L36 96C26 92 16 97 12 106C8 116 13 127 23 130L76 150C83 153 91 151 97 146L134 116"
            fill="currentColor"
          />
          <path
            d="M148 84L194 120L234 102C243 98 254 102 258 112C262 121 258 132 248 136L198 158C190 162 181 160 174 155L138 122"
            fill="currentColor"
          />
        </g>

        {/* Football (Minimal geometric line art - upper right) */}
        <g transform="translate(530, 56)">
          <circle cx="58" cy="58" r="52" stroke="currentColor" strokeWidth="2.2" />
          <polygon
            points="58,34 80,50 72,76 44,76 36,50"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="58" y1="34" x2="58" y2="6" stroke="currentColor" strokeWidth="1.8" />
          <line x1="80" y1="50" x2="107" y2="41" stroke="currentColor" strokeWidth="1.8" />
          <line x1="72" y1="76" x2="89" y2="100" stroke="currentColor" strokeWidth="1.8" />
          <line x1="44" y1="76" x2="27" y2="100" stroke="currentColor" strokeWidth="1.8" />
          <line x1="36" y1="50" x2="9" y2="41" stroke="currentColor" strokeWidth="1.8" />
        </g>

        {/* Cricket Bat & Ball (Minimal outline - mid right) */}
        <g transform="translate(555, 255) rotate(26)">
          {/* Handle */}
          <rect x="20" y="0" width="12" height="58" rx="4" stroke="currentColor" strokeWidth="2.2" />
          {/* Shoulder & Blade */}
          <path
            d="M20 58L8 74V198C8 205 13 210 20 210H32C39 210 44 205 44 198V74L32 58"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="26" y1="68" x2="26" y2="198" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Cricket Ball */}
          <circle cx="68" cy="168" r="16" stroke="currentColor" strokeWidth="2.2" />
          <path d="M56 158C63 165 63 171 56 178" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M80 158C73 165 73 171 80 178" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Boxing Glove (Minimal outline - lower right) */}
        <g transform="translate(465, 480) rotate(-14)">
          <path
            d="M32 42C32 20 50 6 76 6C106 6 124 26 124 56V84C124 100 112 112 96 112H44C30 112 20 100 20 84V66C20 54 24 46 32 42Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Thumb */}
          <path
            d="M32 54H18C10 54 6 60 6 68V82C6 90 12 96 20 96H30"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cuff */}
          <rect
            x="38"
            y="112"
            width="68"
            height="28"
            rx="6"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <line x1="54" y1="126" x2="90" y2="126" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Subtle geometric focus ring */}
        <circle
          cx="460"
          cy="340"
          r="210"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 12"
        />
      </svg>
    </div>
  );
}
