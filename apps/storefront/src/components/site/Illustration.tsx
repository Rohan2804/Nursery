import type { ReactNode, SVGProps } from "react";

/**
 * Nakshatra spot illustrations. One shared style: a soft leaf-tinted blob,
 * a 1.8px deep-green outline, flat leaf greens, terracotta pots and a warm
 * sun accent. Use these for feature / benefit / step icons across the site
 * (keep lucide icons for UI controls like cart, search, arrows and checks).
 */

const STROKE = "var(--color-leaf-800)";
const LEAF = "var(--color-leaf-500)";
const LEAF_LIGHT = "var(--color-leaf-100)";
const SUN = "var(--color-sun)";
const RED = "var(--color-sale)";
const POT = "#d9a77c";
const PAPER = "#ffffff";
const CREAM = "#f3e3d0";
const WATER = "#9fd3e6";
const STRAW = "#e8c77b";
const SKIN = "#f1d2b6";

const l = { stroke: STROKE, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

/** A leaf from (x,y) pointing in direction (dx,dy), with a midrib. */
function Leaf({ d, vein, fill = LEAF }: { d: string; vein?: string; fill?: string }) {
  return (
    <>
      <path d={d} {...l} fill={fill} />
      {vein && <path d={vein} {...l} />}
    </>
  );
}

const drawings = {
  // ——— Shop by preference ———
  beginners: (
    <>
      <path d="M17 31h18l-2.2 9.5a2 2 0 0 1-2 1.5h-9.6a2 2 0 0 1-2-1.5L17 31Z" {...l} fill={POT} />
      <path d="M16 31h20M26 31V20" {...l} />
      <Leaf d="M26 23c-1-5-5-8-10-7 0 5 4 8 10 7Z" />
      <Leaf d="M26 20c1-5 5-8 10-7 0 5-4 8-10 7Z" />
    </>
  ),
  pet: (
    <>
      <path d="M17 33c0-5 4-8 8-8s8 3 8 8c0 3-2.5 4.5-5 4-1.2-.3-2-.8-3-.8s-1.8.5-3 .8c-2.5.5-5-1-5-4Z" {...l} fill={LEAF} />
      <ellipse cx="15.5" cy="23.5" rx="2.4" ry="3.1" {...l} fill={LEAF} />
      <ellipse cx="21" cy="17.5" rx="2.4" ry="3.2" {...l} fill={LEAF} />
      <ellipse cx="29" cy="17.5" rx="2.4" ry="3.2" {...l} fill={LEAF} />
      <Leaf d="M35 21c2-4 6-5 9-4-1 4-5 6-9 4Z" vein="M35 21l4-2.5" fill={LEAF_LIGHT} />
    </>
  ),
  lowLight: (
    <>
      <path d="M33 9.5a7 7 0 1 0 6.5 9.5 5.5 5.5 0 0 1-6.5-9.5Z" {...l} fill="#f6d77a" />
      <path d="M19 34h14l-1.6 7a2 2 0 0 1-2 1.5h-6.8a2 2 0 0 1-2-1.5L19 34Z" {...l} fill={POT} />
      <path d="M26 34c0-5-2-9-6-12M26 34c0-4 2-7 5-9" {...l} />
      <Leaf d="M20 22c-4 0-7 2-8 5 4 1 7-1 8-5Z" />
      <Leaf d="M31 25c3-2 6-2 8 0-2 3-5 3-8 0Z" />
      <circle cx="13" cy="13" r="1" fill={STROKE} />
      <circle cx="20" cy="9" r="0.8" fill={STROKE} />
    </>
  ),
  air: (
    <>
      <Leaf d="M14 37C12 24 20 13 36 11c1 15-7 26-22 26Z" vein="M14 37c5-7 11-14 18-21M22 26l-4-3M26 22l-1-5" />
      <path d="M30 31h8a3 3 0 1 0-3-3M28 36h12a2.5 2.5 0 1 1-2.5 2.5" {...l} />
    </>
  ),
  sun: (
    <>
      <circle cx="34" cy="14" r="5.5" {...l} fill={SUN} />
      <path d="M34 4.5v2M43.5 14h-2M40.7 7.3l-1.4 1.4M27.3 7.3l1.4 1.4M40.7 20.7l-1.4-1.4" {...l} />
      <path d="M17 33h14l-1.6 7.5a2 2 0 0 1-2 1.5h-6.8a2 2 0 0 1-2-1.5L17 33Z" {...l} fill={POT} />
      <path d="M24 33V22" {...l} />
      <Leaf d="M24 26c-2-5-6-7-11-6 1 5 5 7 11 6Z" />
      <Leaf d="M24 23c2-3 4.5-4.5 8-4-1 3.5-4 5-8 4Z" />
    </>
  ),
  gift: (
    <>
      <rect x="12" y="23" width="24" height="17" rx="2" {...l} fill={CREAM} />
      <rect x="10" y="18" width="28" height="6" rx="1.5" {...l} fill={LEAF_LIGHT} />
      <path d="M24 18v22" {...l} stroke={LEAF} strokeWidth={3} />
      <Leaf d="M24 18c-2-5-7-8-11-6 1 5 6 7 11 6Z" />
      <Leaf d="M24 18c2-5 7-8 11-6-1 5-6 7-11 6Z" />
    </>
  ),

  // ——— Promises & delivery ———
  truck: (
    <>
      <rect x="6" y="17" width="22" height="16" rx="2" {...l} fill={PAPER} />
      <path d="M28 21h7l5 6v6H28Z" {...l} fill={LEAF_LIGHT} />
      <path d="M30 23h4l3 4h-7Z" {...l} fill={PAPER} />
      <circle cx="13" cy="34" r="3.2" {...l} fill={PAPER} />
      <circle cx="34" cy="34" r="3.2" {...l} fill={PAPER} />
      <Leaf d="M11 29c0-5 4-8 10-8 0 5-4 8-10 8Z" vein="M11 29l6-5" />
    </>
  ),
  shield: (
    <>
      <path d="M24 7l13 5v9c0 9-6 15-13 19-7-4-13-10-13-19v-9l13-5Z" {...l} fill={PAPER} />
      <path d="M18 23l4.5 4.5L31 19" {...l} stroke={LEAF} strokeWidth={3.2} />
      <Leaf d="M33 33c1-4 4-6 8-6-1 4-4 6-8 6Z" />
    </>
  ),
  chat: (
    <>
      <path d="M9 14a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H20l-7 6v-6a4 4 0 0 1-4-4Z" {...l} fill={PAPER} />
      <Leaf d="M17 26c0-6 4-10 12-10 0 6-4 10-12 10Z" vein="M17 26l7-6" />
      <path d="M34 15v4M32 17h4" {...l} stroke={RED} />
    </>
  ),
  phone: (
    <>
      <rect x="14" y="7" width="18" height="34" rx="4" {...l} fill={PAPER} />
      <path d="M21 11h4" {...l} />
      <Leaf d="M23 32c-4-1-5-6-3-11 4 1 5 6 3 11Z" vein="M23 32l-1.5-6" />
      <path d="M36 17c2 2 2 6 0 8M39.5 14c4 4 4 10 0 14" {...l} />
    </>
  ),
  mail: (
    <>
      <rect x="7" y="15" width="32" height="22" rx="3" {...l} fill={PAPER} />
      <path d="M7.5 18l15.5 10 15.5-10" {...l} />
      <Leaf d="M33 15c0-4 3-7 9-7 0 5-3 7-9 7Z" vein="M33 15l4-3.5" />
    </>
  ),
  pin: (
    <>
      <path d="M24 42s-12-11-12-21a12 12 0 0 1 24 0c0 10-12 21-12 21Z" {...l} fill={LEAF} />
      <circle cx="24" cy="21" r="5" {...l} fill={PAPER} />
      <path d="M14 43h20" {...l} />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="26" r="13" {...l} fill={PAPER} />
      <path d="M24 19v7l5 3" {...l} />
      <Leaf d="M24 13c-2-3-5-4-8-3 2 3 5 4 8 3Z" />
      <Leaf d="M24 13c2-3 5-4 8-3-2 3-5 4-8 3Z" />
    </>
  ),
  car: (
    <>
      <path d="M7 33v-6a2 2 0 0 1 2-2h2l4-7h16l5 7h3a2 2 0 0 1 2 2v6Z" {...l} fill={LEAF} />
      <path d="M17 25l2.5-4.5H24V25ZM27 25v-4.5h3l3 4.5Z" {...l} fill={PAPER} />
      <circle cx="15" cy="34" r="3.5" {...l} fill={PAPER} />
      <circle cx="33" cy="34" r="3.5" {...l} fill={PAPER} />
      <Leaf d="M22 18c-1-4 1-8 5-9 1 4-1 8-5 9Z" fill={LEAF_LIGHT} />
    </>
  ),
  greenhouse: (
    <>
      <path d="M8 40V22L24 10l16 12v18Z" {...l} fill={PAPER} />
      <path d="M24 10v30M8 29h32" {...l} />
      <Leaf d="M15 40c-2-4 0-8 5-9 1 4-1 8-5 9Z" />
      <Leaf d="M33 40c2-4 0-8-5-9-1 4 1 8 5 9Z" />
    </>
  ),
  cup: (
    <>
      <path d="M12 20h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8Z" {...l} fill={PAPER} />
      <path d="M32 23h2.5a4 4 0 0 1 0 8H32M9 41h26M18 9c-2 2 2 4 0 7M25 8c-2 2 2 4 0 7" {...l} />
      <Leaf d="M18 29c0-4 3-6 8-6 0 4-3 6-8 6Z" />
    </>
  ),

  // ——— Services ———
  office: (
    <>
      <rect x="9" y="8" width="19" height="32" rx="1.5" {...l} fill={PAPER} />
      <path d="M13.5 13h3M20.5 13h3M13.5 19h3M20.5 19h3M13.5 25h3M20.5 25h3M16.5 40v-6h4v6" {...l} />
      <path d="M31 33h10l-1.5 7h-7Z" {...l} fill={POT} />
      <Leaf d="M36 33c-3-4-3-9 0-13 3 4 3 9 0 13Z" vein="M36 33v-9" />
      <Leaf d="M36 33c1-4 4-6 7-6-1 4-3 6-7 6Z" />
      <path d="M6 40h37" {...l} />
    </>
  ),
  event: (
    <>
      <path d="M10 40V24a14 14 0 0 1 28 0v16M6 40h36" {...l} />
      <ellipse cx="10.5" cy="27" rx="3" ry="1.8" transform="rotate(-70 10.5 27)" {...l} fill={LEAF} />
      <ellipse cx="13" cy="17.5" rx="3" ry="1.8" transform="rotate(-45 13 17.5)" {...l} fill={LEAF} />
      <ellipse cx="19.5" cy="11.5" rx="3" ry="1.8" transform="rotate(-20 19.5 11.5)" {...l} fill={LEAF} />
      <ellipse cx="28.5" cy="11.5" rx="3" ry="1.8" transform="rotate(20 28.5 11.5)" {...l} fill={LEAF} />
      <ellipse cx="35" cy="17.5" rx="3" ry="1.8" transform="rotate(45 35 17.5)" {...l} fill={LEAF} />
      <ellipse cx="37.5" cy="27" rx="3" ry="1.8" transform="rotate(70 37.5 27)" {...l} fill={LEAF} />
      <circle cx="24" cy="10" r="2.6" {...l} fill={SUN} />
      <circle cx="16" cy="14" r="1.6" {...l} fill="#f2a6b3" />
      <circle cx="32" cy="14" r="1.6" {...l} fill="#f2a6b3" />
    </>
  ),
  home: (
    <>
      <path d="M12 21v19h24V21" {...l} fill={PAPER} />
      <path d="M8 23l16-13 16 13" {...l} />
      <path d="M17 40v-9h6v9" {...l} fill={LEAF_LIGHT} />
      <path d="M27 31h6l-1 5h-4Z" {...l} fill={POT} />
      <Leaf d="M30 31c-2.5-2-2.5-5.5 0-7.5 2.5 2 2.5 5.5 0 7.5Z" />
    </>
  ),
  calendar: (
    <>
      <rect x="9" y="12" width="30" height="27" rx="3" {...l} fill={PAPER} />
      <path d="M9 19v-4a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v4Z" {...l} fill={LEAF} />
      <path d="M17 9v6M31 9v6" {...l} />
      <path d="M18 29l4 4 8-8" {...l} stroke={LEAF} strokeWidth={3} />
    </>
  ),
  gardener: (
    <>
      <path d="M12 42c0-7 5-12 12-12s12 5 12 12Z" {...l} fill={LEAF} />
      <circle cx="24" cy="23" r="6" {...l} fill={SKIN} />
      <path d="M18.5 18c0-5 2.5-8 5.5-8s5.5 3 5.5 8" {...l} fill={STRAW} />
      <ellipse cx="24" cy="18" rx="11" ry="2.4" {...l} fill={STRAW} />
      <Leaf d="M28 12.5c2-3 5-3.5 7.5-2-1.5 3-4.5 3.5-7.5 2Z" />
    </>
  ),
  shears: (
    <>
      <path d="M19 27L33 8c3 1 5.5 3.5 5.5 6.5L24.5 30Z" {...l} fill={PAPER} />
      <path d="M23 32L40 19c1.2 2.5.2 5.5-2.5 7L26.5 34Z" {...l} fill={PAPER} />
      <circle cx="13.5" cy="32.5" r="5" {...l} fill={LEAF} />
      <circle cx="13.5" cy="32.5" r="2" {...l} fill={PAPER} />
      <circle cx="21" cy="39" r="5" {...l} fill={LEAF} />
      <circle cx="21" cy="39" r="2" {...l} fill={PAPER} />
      <circle cx="23" cy="29.5" r="1.3" fill={STROKE} />
      <Leaf d="M34 41c0-4 3-6 8-6 0 4-3 6-8 6Z" />
    </>
  ),
  trowel: (
    <>
      <path d="M6 42c5-5 13-5 18 0Z" {...l} fill="#b98a64" />
      <path d="M21 27l9-9c3-3 8-3 10-1s2 7-1 10l-9 9Z" {...l} fill="#d5ddd8" />
      <path d="M21 27l9 9" {...l} />
      <path d="M12 36l6-6" {...l} stroke="#a0714f" strokeWidth={4.5} />
      <Leaf d="M30 41c-1-3 1-6 5-7 1 3-1 6-5 7Z" />
    </>
  ),
  feed: (
    <>
      <path d="M14 15h20l2 25H12Z" {...l} fill={PAPER} />
      <path d="M14 15l2-5h16l2 5" {...l} fill={CREAM} />
      <Leaf d="M24 34c-5 0-7-4-6-10 5 0 7 4 6 10Z" vein="M24 34l-3-6" />
      <Leaf d="M24 34c1-4 4-6 7-6 0 4-3 6-7 6Z" />
      <circle cx="38" cy="30" r="1" fill={STROKE} />
      <circle cx="40" cy="35" r="1" fill={STROKE} />
    </>
  ),
  pest: (
    <>
      <Leaf d="M8 37C8 22 18 12 39 10c0 19-10 28-31 27Z" />
      <circle cx="26" cy="24" r="6.5" {...l} fill={RED} />
      <circle cx="30.5" cy="19.5" r="2.6" {...l} fill={STROKE} />
      <path d="M21.5 28.5l8-8" {...l} />
      <circle cx="23.3" cy="21.8" r="1.1" fill={STROKE} />
      <circle cx="28.2" cy="26.7" r="1.1" fill={STROKE} />
    </>
  ),
  water: (
    <>
      <path d="M12 21h16l-2 17H14Z" {...l} fill={LEAF} />
      <path d="M14 21c0-6 12-6 12 0M28 26l9-8" {...l} />
      <path d="M35 15.5l4.5 4.5" {...l} strokeWidth={3} />
      <path d="M41 24v2M38 28v2M43 29v2" {...l} stroke="#4d9cbd" />
    </>
  ),
  broom: (
    <>
      <path d="M34 7L23 25" {...l} stroke="#a0714f" strokeWidth={3} />
      <path d="M21 24l-9 7c2 4 7 7 11 7l6-9Z" {...l} fill={STRAW} />
      <path d="M19 26l7 5M16 31l3 4M21 33l1 3" {...l} />
      <Leaf d="M35 39c0-3 2-5 6-5 0 3-2 5-6 5Z" />
      <Leaf d="M31 34c-1-2 0-5 3-6 1 3 0 5-3 6Z" fill={LEAF_LIGHT} />
    </>
  ),
  clipboard: (
    <>
      <rect x="11" y="10" width="24" height="31" rx="3" {...l} fill={PAPER} />
      <rect x="18" y="7" width="10" height="6" rx="2" {...l} fill={LEAF} />
      <path d="M16 20h14M16 26h14M16 32h7" {...l} />
      <Leaf d="M29 40c0-5 4-8 10-8 0 5-4 8-10 8Z" vein="M29 40l6-5" />
    </>
  ),
  swap: (
    <>
      <path d="M11 21a13.5 13.5 0 0 1 23-7M34 8v6h-6M37 27a13.5 13.5 0 0 1-23 7M14 40v-6h6" {...l} />
      <path d="M20 26h8l-1 6h-6Z" {...l} fill={POT} />
      <Leaf d="M24 26c-3-2-4-6-2-9 3 2 4 6 2 9Z" />
    </>
  ),

  // ——— Garden store ———
  pots: (
    <>
      <path d="M7 24h18l-2.5 14a2 2 0 0 1-2 1.6h-9a2 2 0 0 1-2-1.6Z" {...l} fill={POT} />
      <rect x="5.5" y="20" width="21" height="5" rx="1.5" {...l} fill={POT} />
      <path d="M27 29h14l-1.6 9.6a2 2 0 0 1-2 1.4h-6.8a2 2 0 0 1-2-1.4Z" {...l} fill={PAPER} />
      <path d="M29.5 33.5c2-1.5 4-1.5 6 0s4 1.5 5 .5" {...l} stroke={LEAF} />
      <Leaf d="M34 29c-3-3-3-8 0-11 3 3 3 8 0 11Z" />
      <Leaf d="M16 20c-1-5 2-9 7-10 1 5-2 9-7 10Z" fill={LEAF_LIGHT} />
    </>
  ),
  soil: (
    <>
      <path d="M6 39c3-8 8-14 13-15 3-.5 4 1.5 6 1 3-.7 5-3 8-2 5 1.6 8 9 9 16Z" {...l} fill="#8b5e3c" />
      <path d="M14 33l1.5-1M21 29l1-1.2M28 32l1.5-.6M33 28l1 .8M24 35l1.2-.8M36 35l1-.6" {...l} stroke="#d9b48f" />
      <Leaf d="M24 25c-1-5 1-9 5-11 1 5-1 9-5 11Z" />
      <path d="M24 25v-3" {...l} />
    </>
  ),
  seeds: (
    <>
      <path d="M11 13h17l2 26H9Z" {...l} fill={CREAM} />
      <path d="M11 13l1.5-4h14l1.5 4M12.5 19h14" {...l} />
      <Leaf d="M19.5 33c-4-1-5-5-3-9 4 1 5 5 3 9Z" />
      <Leaf d="M19.5 33c0-3 3-6 6-6 0 3-3 6-6 6Z" />
      <ellipse cx="35" cy="35" rx="4" ry="5.5" transform="rotate(-25 35 35)" {...l} fill="#a86a43" />
      <path d="M33.5 31.5c1 2 1.5 4 1 6.5" {...l} />
      <Leaf d="M36 29.5c0-3.5 2-6 5.5-6.5 0 3.5-2 6-5.5 6.5Z" />
    </>
  ),
  tools: (
    <>
      <path d="M15 8v14M11 8v9a4 4 0 0 0 8 0V8" {...l} stroke="#7d8a84" strokeWidth={2.2} />
      <path d="M15 22v17" {...l} stroke="#a0714f" strokeWidth={4.5} />
      <path d="M29 9c5 0 8 4 7 10l-2 5h-6l-2-5c-1-6 0-10 3-10Z" {...l} fill="#d5ddd8" />
      <path d="M31 24v15" {...l} stroke={LEAF} strokeWidth={4.5} />
      <path d="M31 13v7" {...l} />
    </>
  ),
  spray: (
    <>
      <path d="M17 19h12v4l3 3v13a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V26l3-3Z" {...l} fill={LEAF} />
      <path d="M19 19v-5h8v5M27 14h7l2 3h-6" {...l} fill={PAPER} />
      <path d="M38.5 15.5l3-1.5M39 19l3 1M38.5 12l2.5-2" {...l} stroke="#4d9cbd" />
      <rect x="17" y="29" width="12" height="7" rx="1" {...l} fill={PAPER} />
      <Leaf d="M20 34.5c0-2.5 2-4 5-4 0 2.5-2 4-5 4Z" />
    </>
  ),
  decor: (
    <>
      <path d="M14 18h12l3 6v12a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V24Z" {...l} fill={PAPER} />
      <path d="M14 18c0-4 2.5-7 6-7s6 3 6 7M11 24h18" {...l} />
      <path d="M20 33c-2 0-3-1.5-3-3.5S20 24 20 24s3 3.5 3 5.5-1 3.5-3 3.5Z" {...l} fill={SUN} />
      <ellipse cx="35" cy="38" rx="5" ry="2.8" {...l} fill="#cfd8d3" />
      <ellipse cx="40" cy="34" rx="3" ry="2" {...l} fill={CREAM} />
      <ellipse cx="32" cy="33.5" rx="2.6" ry="1.8" {...l} fill="#b9c7bf" />
    </>
  ),

  // ——— Plant care ———
  light: (
    <>
      <circle cx="24" cy="24" r="8" {...l} fill={SUN} />
      <path d="M24 8v4M24 36v4M8 24h4M36 24h4M12.7 12.7l2.8 2.8M32.5 32.5l2.8 2.8M12.7 35.3l2.8-2.8M32.5 15.5l2.8-2.8" {...l} />
    </>
  ),
  drop: (
    <>
      <path d="M24 7s-12 13-12 22a12 12 0 0 0 24 0c0-9-12-22-12-22Z" {...l} fill={WATER} />
      <path d="M18 30a6 6 0 0 0 5 6" {...l} stroke={PAPER} strokeWidth={2.4} />
    </>
  ),
  mist: (
    <>
      <path d="M14 31a7 7 0 0 1 .5-14 9.5 9.5 0 0 1 18-1.5A7.5 7.5 0 0 1 34 31Z" {...l} fill={PAPER} />
      <path d="M16 36l-1.5 3M24 36l-1.5 3M32 36l-1.5 3" {...l} stroke="#4d9cbd" />
    </>
  ),
  thermometer: (
    <>
      <path d="M19.5 31V12a3.5 3.5 0 0 1 7 0v19" {...l} fill={PAPER} />
      <circle cx="23" cy="35" r="5.5" {...l} fill={RED} />
      <path d="M23 31V19" {...l} stroke={RED} strokeWidth={3} />
      <path d="M30 14h3M30 19h3M30 24h3" {...l} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IllustrationName = keyof typeof drawings;

export function Illustration({ name, ...props }: { name: IllustrationName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden focusable="false" {...props}>
      <path d="M10 30c-3-9 3-19 13-21s19 3 21 12-2 18-12 20-19-2-22-11Z" fill={LEAF_LIGHT} />
      {drawings[name]}
    </svg>
  );
}
