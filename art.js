// Kleine, flache 2D-Illustrationen für jeden Artikel.
// Alle Zeichnungen teilen sich einen 120 × 120-Rahmen und eine weiche Schattenlinie.

const shadow = '<ellipse cx="60" cy="102" rx="30" ry="4.5" fill="#1c2b22" opacity=".08"/>';

function sparkle(x, y, s, color = '#d9a441') {
  return `<path d="M${x} ${y - s} Q${x + s * 0.14} ${y - s * 0.14} ${x + s} ${y} Q${x + s * 0.14} ${y + s * 0.14} ${x} ${y + s} Q${x - s * 0.14} ${y + s * 0.14} ${x - s} ${y} Q${x - s * 0.14} ${y - s * 0.14} ${x} ${y - s} Z" fill="${color}"/>`;
}

const steam = '<path d="M46 40c-4-5 4-8 0-14M60 36c-4-6 4-9 0-15M74 40c-4-5 4-8 0-14" stroke="#cbb994" stroke-width="3" stroke-linecap="round" fill="none"/>';

function mug({ liquid, light, accent, deco = '', garnish = '' }) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  ${steam}
  <path d="M87 61h4a10 10 0 0 1 0 20h-4" fill="none" stroke="#24392c" stroke-width="4" stroke-linecap="round"/>
  <path d="M33 51h54v31a12 12 0 0 1-12 12H45a12 12 0 0 1-12-12V51Z" fill="#fffaf0" stroke="#24392c" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M36 79h48" stroke="${accent}" stroke-width="2.6" opacity=".55"/>
  ${deco}
  <ellipse cx="60" cy="51" rx="27" ry="7" fill="${liquid}" stroke="#24392c" stroke-width="3.4"/>
  <ellipse cx="60" cy="51" rx="17" ry="3.8" fill="${light}"/>
  ${garnish}
</svg>`;
}

export const art = {
  kinderpunsch: mug({
    liquid: '#b13a32',
    light: '#d45f51',
    accent: '#b13a32',
    deco: '<path d="M60 74c-4-3.6-7-6-7-9a3.4 3.4 0 0 1 7-1.4 3.4 3.4 0 0 1 7 1.4c0 3-3 5.4-7 9Z" fill="#b13a32"/>',
    garnish: '<circle cx="51" cy="49" r="3.2" fill="#fffaf0" stroke="#24392c" stroke-width="1.2"/><circle cx="59" cy="47" r="2.6" fill="#fffaf0" stroke="#24392c" stroke-width="1.2"/>'
  }),

  punsch: mug({
    liquid: '#d9772b',
    light: '#eda04a',
    accent: '#c79a45',
    deco: '<path d="M54 68c0 2.5 2 4.5 4.5 4.5S63 70.5 63 68" fill="none" stroke="#c79a45" stroke-width="2.4" stroke-linecap="round"/>',
    garnish: `<g>
      <circle cx="84" cy="47" r="10" fill="#f2b24a" stroke="#24392c" stroke-width="2.6"/>
      <circle cx="84" cy="47" r="6.6" fill="#f9d98c"/>
      <path d="M84 40.4v13.2M77.4 47h13.2M79.3 42.3l9.4 9.4M88.7 42.3l-9.4 9.4" stroke="#e09a37" stroke-width="1.3"/>
    </g>`
  }),

  gluehmost: mug({
    liquid: '#c98b36',
    light: '#e3ae5c',
    accent: '#6f8a4c',
    deco: '<path d="M60 72c-4-3.6-7-6-7-9a3.4 3.4 0 0 1 7-1.4 3.4 3.4 0 0 1 7 1.4c0 3-3 5.4-7 9Z" fill="#6f8a4c"/>',
    garnish: `<g>
      <circle cx="38" cy="47" r="9.5" fill="#f2ecd8" stroke="#6f8a4c" stroke-width="3"/>
      <ellipse cx="36" cy="46" rx="1.5" ry="2.3" fill="#6b4a20" transform="rotate(-18 36 46)"/>
      <ellipse cx="41" cy="48" rx="1.5" ry="2.3" fill="#6b4a20" transform="rotate(20 41 48)"/>
    </g>`
  }),

  bier: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M51 23h18v10c0 7 11 11 11 23v35a9 9 0 0 1-9 9H48a9 9 0 0 1-9-9V56c0-12 11-16 11-23Z" fill="#7b4a26" stroke="#2a1a10" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M57 35v52" stroke="#a06a3b" stroke-width="3" stroke-linecap="round" opacity=".65"/>
  <rect x="48" y="14" width="24" height="10" rx="3" fill="#d9a441" stroke="#2a1a10" stroke-width="2.8"/>
  <path d="M52 15.5v7M68 15.5v7" stroke="#a97a2c" stroke-width="1.4"/>
  <rect x="43" y="61" width="34" height="27" rx="3.5" fill="#f6ead2" stroke="#2a1a10" stroke-width="2.8"/>
  <path d="M60 66l5.5 8-5.5 8-5.5-8Z" fill="#2e5c3c"/>
  <path d="M47.5 70h4M68.5 70h4M47.5 80h4M68.5 80h4" stroke="#c79a45" stroke-width="2" stroke-linecap="round"/>
</svg>`,

  alkoholfrei: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M51 23h18v10c0 7 11 11 11 23v35a9 9 0 0 1-9 9H48a9 9 0 0 1-9-9V56c0-12 11-16 11-23Z" fill="#3f7d5a" stroke="#1d3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M57 35v52" stroke="#6aa57c" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <rect x="48" y="14" width="24" height="10" rx="3" fill="#f0e2c4" stroke="#1d3a2a" stroke-width="2.8"/>
  <rect x="43" y="61" width="34" height="27" rx="3.5" fill="#fffaf0" stroke="#1d3a2a" stroke-width="2.8"/>
  <path d="M60 80c-4.5-2-6.5-6.5-4.5-10.5 4.5 0 7 3.5 7 8 1.6-3.6 4.5-6.4 8-5.5 0 4.8-4.4 7.7-10.5 8Z" fill="#3f7d5a"/>
  <circle cx="68" cy="69" r="2.2" fill="#d9772b"/>
</svg>`,

  'alkoholfrei-dose': `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <rect x="44" y="26" width="32" height="70" rx="6" fill="#2f7164" stroke="#233c2f" stroke-width="3.4"/>
  <path d="M49 40v48" stroke="#5b9c8c" stroke-width="3" stroke-linecap="round" opacity=".75"/>
  <rect x="45" y="52" width="30" height="23" fill="#f7ecd6"/>
  <circle cx="60" cy="63" r="5.5" fill="#e0a03f"/>
  <path d="M60 57.5c1.6 0 2.8 1.4 2.8 3H57.2c0-1.6 1.2-3 2.8-3Z" fill="#6f8a4c"/>
  <ellipse cx="60" cy="26.5" rx="15.5" ry="4.2" fill="#dcd5c5" stroke="#233c2f" stroke-width="2.6"/>
  <ellipse cx="63" cy="25.5" rx="4.6" ry="1.9" fill="#9c9a8f"/>
  <ellipse cx="60" cy="96" rx="15" ry="2.6" fill="#3d8275"/>
</svg>`,

  mineral: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M51 23h18v10c0 7 11 11 11 23v35a9 9 0 0 1-9 9H48a9 9 0 0 1-9-9V56c0-12 11-16 11-23Z" fill="#d9ebee" stroke="#3f6568" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M57 35v52" stroke="#f4fbfc" stroke-width="4" stroke-linecap="round" opacity=".9"/>
  <circle cx="49" cy="47" r="2.4" fill="#fff" opacity=".8"/>
  <circle cx="66" cy="52" r="1.8" fill="#fff" opacity=".8"/>
  <circle cx="53" cy="57" r="1.4" fill="#fff" opacity=".8"/>
  <circle cx="70" cy="92" r="1.8" fill="#fff" opacity=".8"/>
  <rect x="48" y="14" width="24" height="10" rx="3" fill="#4d8aa8" stroke="#203c47" stroke-width="2.8"/>
  <rect x="43" y="61" width="34" height="27" rx="3.5" fill="#fffaf0" stroke="#203c47" stroke-width="2.8"/>
  <path d="M47 78c4 4 8-4 12 0s8 4 13 0" stroke="#4d8aa8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M47 72h26" stroke="#c79a45" stroke-width="2" stroke-linecap="round"/>
</svg>`,

  redbull: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <rect x="47" y="22" width="26" height="76" rx="6.5" fill="#1f4e8e" stroke="#16243a" stroke-width="3.2"/>
  <path d="M47 45l26-11v13L47 58Z" fill="#d7dee3"/>
  <path d="M47 86h26" stroke="#d7dee3" stroke-width="7"/>
  <path d="M62.5 49.5 55 61h5.2l-3 10.5L66 58h-5.4l2.9-8.5Z" fill="#b03a35"/>
  <ellipse cx="60" cy="23" rx="13" ry="3.8" fill="#d7dee3" stroke="#16243a" stroke-width="2.6"/>
  <ellipse cx="63" cy="22" rx="4" ry="1.6" fill="#9c9a8f"/>
  <path d="M51 31v12" stroke="#5e82b5" stroke-width="2" stroke-linecap="round" opacity=".8"/>
</svg>`,

  leberkaes: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M24 76c0-3 3-4.5 6-4.5h60c3 0 6 1.5 6 4.5v3c0 8-16 13-36 13S24 87 24 79Z" fill="#d99a4e" stroke="#6b3f1d" stroke-width="3.2"/>
  <rect x="17" y="63" width="86" height="15" rx="7.5" fill="#d98b8c" stroke="#6b3f1d" stroke-width="3"/>
  <path d="M22 72c9 3 18-1 27 1s18-1 27 1 14 0 22-2" stroke="#e8b63f" stroke-width="2.8" stroke-linecap="round" fill="none"/>
  <circle cx="32" cy="74.5" r="1.3" fill="#b4676a"/>
  <circle cx="57" cy="75" r="1.2" fill="#b4676a"/>
  <circle cx="84" cy="74.5" r="1.3" fill="#b4676a"/>
  <path d="M24 67c0-16 16-27 36-27s36 11 36 27c-10 4-23 6-36 6s-26-2-36-6Z" fill="#e2a860" stroke="#6b3f1d" stroke-width="3.2"/>
  <g fill="#f7e6bf">
    <ellipse cx="48" cy="54" rx="2.2" ry="1.3" transform="rotate(-20 48 54)"/>
    <ellipse cx="65" cy="48" rx="2.2" ry="1.3" transform="rotate(14 65 48)"/>
    <ellipse cx="74" cy="59" rx="2" ry="1.2" transform="rotate(-8 74 59)"/>
    <ellipse cx="55" cy="62" rx="1.9" ry="1.1" transform="rotate(24 55 62)"/>
  </g>
</svg>`,

  'leberkaes-kaese': `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M24 76c0-3 3-4.5 6-4.5h60c3 0 6 1.5 6 4.5v3c0 8-16 13-36 13S24 87 24 79Z" fill="#d99a4e" stroke="#6b3f1d" stroke-width="3.2"/>
  <rect x="17" y="63" width="86" height="15" rx="7.5" fill="#d98b8c" stroke="#6b3f1d" stroke-width="3"/>
  <path d="M24 67c0-16 16-27 36-27s36 11 36 27c-10 4-23 6-36 6s-26-2-36-6Z" fill="#e2a860" stroke="#6b3f1d" stroke-width="3.2"/>
  <path d="M26 68c7 4 14 0 21 2s13 0 20 2 13-1 18-3l-2 7c-6 3-10-1-16 1s-12-1-18 1-13 0-17-2Z" fill="#f2c65c" stroke="#8b6428" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M36 71c5 2 9-1 14 1M62 72c4 1 7-1 11 0" stroke="#f8dda0" stroke-width="2" stroke-linecap="round" fill="none"/>
  <g fill="#f7e6bf">
    <ellipse cx="48" cy="54" rx="2.2" ry="1.3" transform="rotate(-20 48 54)"/>
    <ellipse cx="68" cy="50" rx="2.2" ry="1.3" transform="rotate(14 68 50)"/>
    <ellipse cx="55" cy="61" rx="1.9" ry="1.1" transform="rotate(24 55 61)"/>
  </g>
</svg>`,

  'leberkaes-chili': `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M24 76c0-3 3-4.5 6-4.5h60c3 0 6 1.5 6 4.5v3c0 8-16 13-36 13S24 87 24 79Z" fill="#d99a4e" stroke="#6b3f1d" stroke-width="3.2"/>
  <rect x="17" y="63" width="86" height="15" rx="7.5" fill="#d98b8c" stroke="#6b3f1d" stroke-width="3"/>
  <path d="M22 72c9 3 18-1 27 1s18-1 27 1 14 0 22-2" stroke="#e8b63f" stroke-width="2.8" stroke-linecap="round" fill="none"/>
  <path d="M24 67c0-16 16-27 36-27s36 11 36 27c-10 4-23 6-36 6s-26-2-36-6Z" fill="#e2a860" stroke="#6b3f1d" stroke-width="3.2"/>
  <path d="M32 74h6M49 75h6M67 74h6M84 75h5" stroke="#b23a30" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M75 55c6-3 12 1 11 7-1 5-6 7-10 4" fill="none" stroke="#b23a30" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M77 54c0-3-2-4.5-4.5-4.5" fill="none" stroke="#587a3a" stroke-width="2.6" stroke-linecap="round"/>
  <g fill="#f7e6bf">
    <ellipse cx="47" cy="53" rx="2.2" ry="1.3" transform="rotate(-20 47 53)"/>
    <ellipse cx="60" cy="61" rx="1.9" ry="1.1" transform="rotate(24 60 61)"/>
    <ellipse cx="66" cy="48" rx="2" ry="1.2" transform="rotate(14 66 48)"/>
  </g>
</svg>`,

  raclettebrot: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M45 32c-3-4 3-7 0-12M60 29c-3-4 3-7 0-12M75 32c-3-4 3-7 0-12" stroke="#cbb994" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".8"/>
  <path d="M28 43h64a5 5 0 0 1 5 5v37a10 10 0 0 1-10 10H33a10 10 0 0 1-10-10V48a5 5 0 0 1 5-5Z" fill="#8f5a2e" stroke="#402711" stroke-width="3.4"/>
  <rect x="28" y="49" width="64" height="42" rx="7" fill="#c68c50"/>
  <path d="M29 55c8 5 15 0 22 3s14 1 21 4 14 0 18-2v17c-6 5-11 0-17 2s-11-2-17 0-12-2-17 0-8-1-10-3Z" fill="#f2c65c" stroke="#8b6428" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M34 57c6 2 11-1 17 1" stroke="#f8dda0" stroke-width="3" stroke-linecap="round" opacity=".9"/>
  <circle cx="45" cy="66" r="2.2" fill="#d9a441"/>
  <circle cx="74" cy="70" r="1.8" fill="#d9a441"/>
  <g fill="#587a3a">
    <ellipse cx="57" cy="62" rx="2" ry="1.2" transform="rotate(20 57 62)"/>
    <ellipse cx="65" cy="78" rx="2" ry="1.2" transform="rotate(-14 65 78)"/>
  </g>
  <ellipse cx="72" cy="59" rx="2.6" ry="1.5" fill="#b23a30" transform="rotate(-18 72 59)"/>
</svg>`,

  kuchen: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  <ellipse cx="60" cy="99" rx="40" ry="6.5" fill="#f1e6cd" stroke="#d6c6a5" stroke-width="2"/>
  <path d="M40 54h40l8 38H32Z" fill="#9d3541" stroke="#4c2a1a" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M35.5 76h49l1.5 7H34Z" fill="#f2dfb6"/>
  <path d="M33.5 86h54l1 6H32.3Z" fill="#d5a05c"/>
  <g fill="#7e2633">
    <circle cx="50" cy="66" r="2.2"/>
    <circle cx="62" cy="70" r="1.8"/>
    <circle cx="72" cy="64" r="2"/>
  </g>
  <path d="M40 54h40l1 8c-4 4-7-2-11 0s-8 1-12-1-9 1-12-1Z" fill="#f7ecd4" stroke="#4c2a1a" stroke-width="2.6"/>
  <circle cx="60" cy="47" r="6" fill="#a83030" stroke="#4c2a1a" stroke-width="2.4"/>
  <path d="M60 41c0-4 2.6-6.2 5.8-6.4" stroke="#4c6b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <circle cx="86" cy="88" r="1.6" fill="#c98f52"/>
  <circle cx="91" cy="91" r="1.2" fill="#c98f52"/>
</svg>`,

  mandeln: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M38 54 82 52 72 97a6 6 0 0 1-6 5H52a6 6 0 0 1-6-5Z" fill="#f7ecd6" stroke="#4a3120" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M38 54l44-2 1 8-45 2Z" fill="#a83a44"/>
  <path d="M49 68l7 28M61 66l5 32M72 65l-3 30" stroke="#d9a441" stroke-width="3" opacity=".45" stroke-linecap="round"/>
  <circle cx="59" cy="83" r="8" fill="#f1d49a" stroke="#c79a45" stroke-width="2"/>
  <path d="M59 77l1.7 4.3L65 83l-4.3 1.7L59 89l-1.7-4.3L53 83l4.3-1.7Z" fill="#a83a44"/>
  <g stroke="#5d3a1c" stroke-width="2.2">
    ${[
      [43, 48, 7, '#b5773d'], [54, 40, 7.5, '#c58a4a'], [66, 42, 7, '#a86a35'],
      [77, 50, 6.5, '#c58a4a'], [47, 58, 6.5, '#c58a4a'], [60, 54, 7, '#b5773d'],
      [71, 57, 6, '#c58a4a'], [39, 61, 6, '#a86a35'], [79, 62, 5.5, '#b5773d']
    ].map(([x, y, r, fill]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/><path d="M${x - r / 2} ${y - r / 3}q${r / 2} -${r / 3} ${r} 0" stroke="#f0d3a0" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/>`).join('')}
  </g>
  ${sparkle(92, 38, 5, '#d9a441')}
  ${sparkle(31, 42, 4, '#c79a45')}
</svg>`,

  'likoer-klein': `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M51 36h18v12c6 4 9 9 9 16v26a8 8 0 0 1-8 8H50a8 8 0 0 1-8-8V64c0-7 3-12 9-16Z" fill="#f4e8cc" stroke="#6b4a20" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M46 67h28v22a5 5 0 0 1-5 5H51a5 5 0 0 1-5-5Z" fill="#e0a83f"/>
  <path d="M51 70v18" stroke="#f6d88f" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <g fill="#fff6dd" opacity=".9">
    <circle cx="57" cy="77" r="1.2"/>
    <circle cx="66" cy="84" r="1"/>
    <circle cx="54" cy="89" r="1"/>
    <circle cx="70" cy="74" r="1.1"/>
  </g>
  <rect x="50" y="28" width="20" height="10" rx="2.5" fill="#a5764a" stroke="#5a3a22" stroke-width="2.6"/>
  <path d="M48 52h24" stroke="#93372f" stroke-width="4" stroke-linecap="round"/>
  <path d="M59 52l-4 9 5-2 2 6 4-10Z" fill="#c79a45"/>
  ${sparkle(34, 42, 5, '#d9a441')}
  ${sparkle(88, 64, 4.5, '#d9a441')}
  ${sparkle(84, 30, 3.5, '#b5773d')}
</svg>`,

  'likoer-gross': `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <rect x="47" y="19" width="26" height="13" rx="3" fill="#8a5a33" stroke="#52351c" stroke-width="2.8"/>
  <path d="M50 33h20v11c8 5 12 11 12 20v26a10 10 0 0 1-10 10H48a10 10 0 0 1-10-10V64c0-9 4-15 12-20Z" fill="#f2e4c5" stroke="#6b4a20" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M44 64h32v27a7 7 0 0 1-7 7H51a7 7 0 0 1-7-7Z" fill="#e0a83f"/>
  <path d="M49 68v24" stroke="#f6d88f" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
  <rect x="43" y="70" width="34" height="20" rx="3.5" fill="#f7ecd6" stroke="#8b6428" stroke-width="1.8"/>
  <path d="M60 74l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#c79a45"/>
  <g fill="#fff6dd" opacity=".9">
    <circle cx="51" cy="60" r="1.3"/>
    <circle cx="70" cy="65" r="1.1"/>
    <circle cx="67" cy="92" r="1.2"/>
    <circle cx="53" cy="94" r="1"/>
  </g>
  <path d="M60 47l-9-6v12ZM60 47l9-6v12Z" fill="#93372f" stroke="#5c221e" stroke-width="2"/>
  <circle cx="60" cy="47" r="3.2" fill="#c79a45"/>
  ${sparkle(30, 55, 5.5, '#d9a441')}
  ${sparkle(91, 42, 4.5, '#d9a441')}
  ${sparkle(86, 88, 3.5, '#b5773d')}
</svg>`
};

export const emptyArt = `<svg viewBox="0 0 160 140" aria-hidden="true" focusable="false">
  <ellipse cx="80" cy="128" rx="44" ry="6" fill="#1c2b22" opacity=".06"/>
  <path d="M48 20h64v92l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5Z" fill="#fffaf0" stroke="#c9b183" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M62 42h36M62 54h26M62 66h32" stroke="#d8c7a4" stroke-width="3" stroke-linecap="round"/>
  <circle cx="80" cy="90" r="13" fill="#f4e6c9"/>
  <path d="M80 80l2.2 5.8L88 88l-5.8 2.2L80 96l-2.2-5.8L72 88l5.8-2.2Z" fill="#c79a45"/>
</svg>`;

export const brandMark = `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
  <circle cx="24" cy="24" r="22.5" fill="#0b2419" stroke="#c79a45" stroke-width="1.4"/>
  <circle cx="24" cy="24" r="18" fill="none" stroke="#c79a45" stroke-width=".8" opacity=".4"/>
  <path d="M24 8l3.4 9.4L37 21l-9.6 3.6L24 34l-3.4-9.4L11 21l9.6-3.6Z" fill="#e6c891"/>
  <path d="M24 17l1.6 4.4L30 23l-4.4 1.6L24 29l-1.6-4.4L18 23l4.4-1.6Z" fill="#102f23"/>
</svg>`;

export const icons = {
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10 11v4M14 11v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
