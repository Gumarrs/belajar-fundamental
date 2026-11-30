<template>
  <svg viewBox="0 0 360 260" class="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="hero-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#3B82F6" />
        <stop offset="1" stop-color="#1E3A8A" />
      </linearGradient>
      <linearGradient id="hero-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#CBD5E1" />
        <stop offset="1" stop-color="#94A3B8" />
      </linearGradient>
    </defs>

    <circle cx="180" cy="130" r="112" fill="#BFDBFE" opacity=".45" />
    <circle cx="300" cy="50" r="6" fill="#FBBF24" />
    <circle cx="48" cy="92" r="5" fill="#60A5FA" />
    <circle cx="326" cy="150" r="4" fill="#38BDF8" />

    <!-- laptop -->
    <rect x="78" y="60" width="204" height="130" rx="12" fill="#0F172A" />
    <rect x="86" y="68" width="188" height="114" rx="7" fill="url(#hero-screen)" />
    <path d="M150 105l-22 20 22 20M210 105l22 20-22 20" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M192 98l-24 54" fill="none" stroke="#FBBF24" stroke-width="8" stroke-linecap="round" />
    <path d="M56 192h248l-14 22a8 8 0 0 1-7 4H77a8 8 0 0 1-7-4z" fill="url(#hero-base)" />
    <rect x="150" y="192" width="60" height="6" rx="3" fill="#64748B" />

    <!-- floating cards -->
    <g transform="translate(250 28)">
      <rect width="84" height="46" rx="12" fill="#fff" />
      <rect x="12" y="12" width="36" height="6" rx="3" fill="#93C5FD" />
      <rect x="12" y="24" width="56" height="6" rx="3" fill="#DBEAFE" />
      <circle cx="68" cy="15" r="5" fill="#22C55E" />
    </g>
    <g transform="translate(26 150)">
      <rect width="72" height="44" rx="12" fill="#fff" />
      <path d="M20 22l-6 6 6 6M42 22l6 6-6 6" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M34 20l-4 16" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" />
    </g>
    <path d="M300 214l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#FBBF24" transform="translate(-20 -26) scale(.9)" />
  </svg>
</template>
