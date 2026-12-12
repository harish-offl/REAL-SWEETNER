"use client";

import { useId } from "react";

type MonkFruitClusterProps = {
  className?: string;
};

export function MonkFruitCluster({ className }: MonkFruitClusterProps) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 220 150"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <radialGradient
          id={id("fruit-a")}
          cx="0.34"
          cy="0.28"
          r="0.8"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#D7E0A0" />
          <stop offset="0.35" stopColor="#A6B45E" />
          <stop offset="0.72" stopColor="#6C7A33" />
          <stop offset="1" stopColor="#3E491C" />
        </radialGradient>
        <radialGradient
          id={id("fruit-b")}
          cx="0.36"
          cy="0.26"
          r="0.82"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#C4D187" />
          <stop offset="0.4" stopColor="#8D9C48" />
          <stop offset="0.76" stopColor="#566326" />
          <stop offset="1" stopColor="#333C16" />
        </radialGradient>
        <linearGradient
          id={id("leaf")}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#5B8A5C" />
          <stop offset="1" stopColor="#234A2E" />
        </linearGradient>
        <radialGradient
          id={id("shadow")}
          cx="0.5"
          cy="0.5"
          r="0.5"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stopColor="#06140C" stopOpacity="0.5" />
          <stop offset="1" stopColor="#06140C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="140" rx="88" ry="10" fill={`url(#${id("shadow")})`} />

      <path
        d="M104 58C88 34 60 24 32 34c10 28 38 42 72 24Z"
        fill={`url(#${id("leaf")})`}
      />
      <path
        d="M108 52C120 26 146 14 174 20c-4 30-28 46-66 32Z"
        fill={`url(#${id("leaf")})`}
        opacity="0.9"
      />
      <path
        d="M40 37C60 45 82 52 101 59M160 24C145 34 128 42 112 50"
        stroke="#A9C37A"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <path
        d="M68 92C68 88 72 85 77 86"
        stroke="#6B6B3A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M129 86C131 80 136 77 141 79"
        stroke="#6B6B3A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <circle cx="102" cy="64" r="31" fill={`url(#${id("fruit-a")})`} />
      <circle cx="61" cy="100" r="37" fill={`url(#${id("fruit-b")})`} />
      <circle cx="137" cy="103" r="33" fill={`url(#${id("fruit-a")})`} />

      <ellipse
        cx="91"
        cy="52"
        rx="12"
        ry="8"
        fill="#FFFFFF"
        fillOpacity="0.18"
        transform="rotate(-28 91 52)"
      />
      <ellipse
        cx="49"
        cy="86"
        rx="13"
        ry="9"
        fill="#FFFFFF"
        fillOpacity="0.16"
        transform="rotate(-30 49 86)"
      />
      <ellipse
        cx="126"
        cy="91"
        rx="12"
        ry="8"
        fill="#FFFFFF"
        fillOpacity="0.15"
        transform="rotate(-28 126 91)"
      />

      <g fill="#2E3812" fillOpacity="0.22">
        <circle cx="112" cy="75" r="1.4" />
        <circle cx="96" cy="83" r="1.1" />
        <circle cx="108" cy="50" r="1" />
        <circle cx="72" cy="112" r="1.5" />
        <circle cx="54" cy="92" r="1.1" />
        <circle cx="66" cy="121" r="1" />
        <circle cx="149" cy="112" r="1.3" />
        <circle cx="128" cy="120" r="1" />
      </g>

      <circle cx="61" cy="134" r="4" fill="#3C471B" fillOpacity="0.55" />
      <circle cx="137" cy="132" r="3.4" fill="#3C471B" fillOpacity="0.5" />
      <circle cx="102" cy="92" r="3" fill="#3C471B" fillOpacity="0.4" />
    </svg>
  );
}
