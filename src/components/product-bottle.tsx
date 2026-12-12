"use client";

import { useId } from "react";

type ProductBottleProps = {
  className?: string;
};

export function ProductBottle({ className }: ProductBottleProps) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 420 640"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <linearGradient
          id={id("amber")}
          x1="116"
          y1="0"
          x2="304"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#6A3907" />
          <stop offset="0.1" stopColor="#A56418" />
          <stop offset="0.26" stopColor="#D08E30" />
          <stop offset="0.44" stopColor="#EAB55C" />
          <stop offset="0.6" stopColor="#DD9C40" />
          <stop offset="0.78" stopColor="#B06F22" />
          <stop offset="0.92" stopColor="#7C430B" />
          <stop offset="1" stopColor="#552B05" />
        </linearGradient>

        <linearGradient
          id={id("depth")}
          x1="0"
          y1="168"
          x2="0"
          y2="574"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="0.28" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="0.7" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#2A0F00" stopOpacity="0.34" />
        </linearGradient>

        <linearGradient
          id={id("gloss")}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#FFF4D8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFF4D8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFF4D8" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id={id("cap")}
          x1="168"
          y1="0"
          x2="252"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#2C2C2C" />
          <stop offset="0.22" stopColor="#141414" />
          <stop offset="0.55" stopColor="#3A3A3A" />
          <stop offset="0.78" stopColor="#171717" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>

        <linearGradient
          id={id("cap-top")}
          x1="180"
          y1="34"
          x2="240"
          y2="66"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#4A4A4A" />
          <stop offset="0.5" stopColor="#262626" />
          <stop offset="1" stopColor="#0A0A0A" />
        </linearGradient>

        <linearGradient
          id={id("label")}
          x1="126"
          y1="290"
          x2="294"
          y2="496"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#1D5239" />
          <stop offset="0.5" stopColor="#143D2B" />
          <stop offset="1" stopColor="#0B291B" />
        </linearGradient>

        <linearGradient
          id={id("label-gloss")}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <radialGradient
          id={id("shadow")}
          cx="0.5"
          cy="0.5"
          r="0.5"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#06140C" stopOpacity="0.55" />
          <stop offset="0.65" stopColor="#06140C" stopOpacity="0.2" />
          <stop offset="1" stopColor="#06140C" stopOpacity="0" />
        </radialGradient>

        <radialGradient
          id={id("bubble")}
          cx="0.5"
          cy="0.5"
          r="0.5"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#FFF7E3" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFF7E3" stopOpacity="0" />
        </radialGradient>

        <filter id={id("soft")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <ellipse cx="210" cy="604" rx="138" ry="24" fill={`url(#${id("shadow")})`} />

      <path
        d="M176 168H244V196C244 204 249 211 257 214L282 223C295 228 304 240 304 254V546C304 562 292 574 276 574H144C128 574 116 562 116 546V254C116 240 125 228 138 223L163 214C171 211 176 204 176 196V168Z"
        fill={`url(#${id("amber")})`}
      />
      <path
        d="M176 168H244V196C244 204 249 211 257 214L282 223C295 228 304 240 304 254V546C304 562 292 574 276 574H144C128 574 116 562 116 546V254C116 240 125 228 138 223L163 214C171 211 176 204 176 196V168Z"
        fill={`url(#${id("depth")})`}
      />
      <path
        d="M176 168H244V196C244 204 249 211 257 214L282 223C295 228 304 240 304 254V546C304 562 292 574 276 574H144C128 574 116 562 116 546V254C116 240 125 228 138 223L163 214C171 211 176 204 176 196V168Z"
        stroke="#F6D49B"
        strokeOpacity="0.35"
        strokeWidth="2"
      />

      <path
        d="M146 258C140 334 142 456 152 540"
        stroke={`url(#${id("gloss")})`}
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.5"
        filter={`url(#${id("soft")})`}
      />
      <path
        d="M286 260C292 342 290 462 282 536"
        stroke="#3A1B02"
        strokeOpacity="0.28"
        strokeWidth="9"
        strokeLinecap="round"
        filter={`url(#${id("soft")})`}
      />

      <circle cx="272" cy="530" r="5" fill={`url(#${id("bubble")})`} />
      <circle cx="258" cy="541" r="3" fill={`url(#${id("bubble")})`} />
      <circle cx="281" cy="514" r="2.4" fill={`url(#${id("bubble")})`} />

      <rect
        x="168"
        y="58"
        width="84"
        height="100"
        rx="9"
        fill={`url(#${id("cap")})`}
      />
      <rect x="180" y="34" width="60" height="30" rx="14" fill={`url(#${id("cap-top")})`} />
      <rect
        x="180"
        y="34"
        width="60"
        height="30"
        rx="14"
        stroke="#6E6E6E"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M184 68V148M196 68V148M208 68V148M220 68V148M232 68V148M244 68V148"
        stroke="#000000"
        strokeOpacity="0.38"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M187 68V146"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="164" y="145" width="92" height="5" rx="2.5" fill="#B7E84F" fillOpacity="0.6" />
      <rect x="164" y="150" width="92" height="16" rx="6" fill="#101010" />
      <rect x="164" y="150" width="92" height="16" rx="6" stroke="#7A7A7A" strokeOpacity="0.25" />
      <path
        d="M170 152H250"
        stroke="#FFFFFF"
        strokeOpacity="0.1"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <rect
        x="126"
        y="290"
        width="168"
        height="206"
        rx="8"
        fill={`url(#${id("label")})`}
      />
      <path
        d="M126 290H172L138 496H126V298C126 293.6 125.6 293.9 126 290Z"
        fill={`url(#${id("label-gloss")})`}
        opacity="0.7"
      />
      <rect
        x="126"
        y="290"
        width="168"
        height="206"
        rx="8"
        stroke="#DDF3B0"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <rect
        x="133"
        y="297"
        width="154"
        height="192"
        rx="5"
        stroke="#E6F7C4"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      <path
        d="M210 302C201 308 198 317 203 326C212 323 216 314 210 302Z"
        fill="#F4F9EF"
      />
      <path
        d="M207 324C208 317 210 312 213 308"
        stroke="#B7E84F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <text
        x="210"
        y="346"
        textAnchor="middle"
        fill="#F4F9EF"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="2.6"
      >
        REAL SWEETNER
      </text>
      <path d="M170 356H250" stroke="#B7E84F" strokeOpacity="0.5" strokeWidth="1" />

      <text
        x="210"
        y="382"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="18"
        fontWeight="600"
        letterSpacing="0.6"
      >
        MONK FRUIT
      </text>
      <text
        x="210"
        y="409"
        textAnchor="middle"
        fill="#DDF3B0"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="21"
        fontWeight="600"
        letterSpacing="1"
      >
        DROPS
      </text>

      <text
        x="210"
        y="427"
        textAnchor="middle"
        fill="#CFE8C3"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
        fontSize="6.4"
        fontWeight="700"
        letterSpacing="2.1"
      >
        NATURAL SWEETENER
      </text>

      <rect x="166" y="441" width="88" height="18" rx="9" fill="#B7E84F" />
      <text
        x="210"
        y="453.5"
        textAnchor="middle"
        fill="#143D2B"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
        fontSize="7.2"
        fontWeight="800"
        letterSpacing="1.7"
      >
        ZERO SUGAR
      </text>

      <text
        x="210"
        y="481"
        textAnchor="middle"
        fill="#D8EED0"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
        fontSize="6.4"
        fontWeight="600"
        letterSpacing="1.9"
      >
        NATURALLY SWEET
      </text>
    </svg>
  );
}
