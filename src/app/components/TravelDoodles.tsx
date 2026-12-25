import type { ReactNode } from "react";

/* Hand-drawn travel doodles. Colours and motion live in main.css (.doodle-*). */

const TERRITORY_ART: Record<string, ReactNode> = {
  // Palm island
  ANDAMAN_NICOBAR: (
    <>
      <path className="y" d="M16 96C32 80 88 80 104 96Z" />
      <path d="M58 86C56 70 62 52 72 40M64 86C63 72 67 56 74 42" />
      <path className="g" d="M72 40C60 24 42 26 33 42C48 35 60 38 72 40Z" />
      <path className="g" d="M72 40C82 22 102 28 107 43C94 35 82 38 72 40Z" />
      <path className="g" d="M72 40C58 44 50 54 50 67C58 56 66 50 72 40Z" />
      <path className="g" d="M72 40C86 44 94 54 94 67C85 57 78 50 72 40Z" />
      <path className="g" d="M72 40C66 28 72 16 84 12C81 22 80 32 72 40Z" />
      <path className="b" d="M8 104q8-7 16 0t16 0t16 0t16 0t16 0t16 0M24 112q8-6 16 0t16 0t16 0t16 0" />
    </>
  ),
  // The Open Hand monument
  CHANDIGARH: (
    <>
      <path className="y" d="M8 42C22 40 34 46 42 56V28C42 19 53 19 53 28V22C53 12 65 12 65 22V28C65 19 76 19 76 28V54C85 43 99 41 113 49C100 54 96 71 79 78H45C31 72 27 54 8 42Z" />
      <path d="M53 28V52M65 28V52M56 78V108M64 78V108M38 109H84" />
    </>
  ),
  // Lighthouse and sea fort
  DNH_DD: (
    <>
      <path className="w" d="M12 104V84H23V91H32V84H43V91H52H74H82V84H93V91H101V84H110V104Z" />
      <path className="w" d="M50 98L55 40H70L75 98Z" />
      <path className="y" d="M53.5 58L55 42H70L71.5 58ZM51 90L52.5 74H72.5L74 90Z" />
      <path className="w" d="M55 40V28H70V40Z" />
      <path className="y" d="M50 28L62 15L75 28Z" />
      <path d="M81 30L100 24M81 37L100 42M44 30L25 24M44 37L25 42" />
      <path className="b" d="M10 112q8-6 16 0t16 0t16 0t16 0t16 0t16 0" />
    </>
  ),
  // India Gate
  DELHI: (
    <>
      <path className="y" d="M26 104V42H94V104H76V72C76 54 44 54 44 72V104Z" />
      <path className="w" d="M21 42V33H99V42Z" />
      <path className="w" d="M34 33V23H86V33ZM45 23V16H75V23Z" />
      <path d="M31 52H38M82 52H89M31 62H37M83 62H89M50 50H70M14 105H106" />
      <path d="M60 104V94M55 104H65" />
    </>
  ),
  // Shikara on Dal Lake
  JAMMU_KASHMIR: (
    <>
      <path className="w" d="M14 60L38 26L52 44L72 16L104 60Z" />
      <path d="M63 29L68 34L73 28L78 34L81 29M32 35L38 39L44 34" />
      <path className="y" d="M28 64C42 50 78 50 90 64Z" />
      <path d="M36 64V84M58 64V87M80 64V85M28 64q5 7 10 0t10 0t10 0t10 0t10 0t12 0" />
      <path className="w" d="M6 78C24 88 96 88 114 74C100 100 26 102 6 78Z" />
      <path d="M94 52L107 98" />
      <path className="b" d="M14 108q8-6 16 0t16 0t16 0t16 0t16 0" />
    </>
  ),
  // Peaks and prayer flags
  LADAKH: (
    <>
      <path className="w" d="M6 104L40 60L56 82L80 44L114 104Z" />
      <path d="M69 62L75 68L80 60L86 68L91 62M32 71L38 76L44 70L49 73" />
      <path d="M5 16C32 38 84 38 115 10" />
      <path className="y" d="M17 24L29 29L26 43L14 38ZM75 30L87 26L91 40L79 44Z" />
      <path className="b fill" d="M36 31L48 33L47 47L35 45Z" />
      <path className="r" d="M55 33L68 32L69 46L56 47Z" />
      <path className="g" d="M94 23L105 17L110 30L99 36Z" />
    </>
  ),
  // Sea turtle
  LAKSHADWEEP: (
    <>
      <path className="g" d="M72 42C74 24 90 16 102 20C100 34 92 44 82 50Z" />
      <path className="g" d="M74 84C80 98 94 104 101 101C98 90 92 82 83 76Z" />
      <path className="g" d="M36 48C28 38 18 38 12 43C18 52 24 56 30 57ZM36 78C28 88 20 90 13 86C17 76 24 71 30 69Z" />
      <path className="g" d="M86 54C94 44 111 50 111 63C111 75 95 80 86 71Z" />
      <path className="y" d="M26 63C26 32 90 32 90 63C90 94 26 94 26 63Z" />
      <path d="M58 48L71 55V70L58 78L45 70V55ZM58 48V40M71 55L81 48M71 70L81 78M58 78V86M45 70L34 77M45 55L34 49" />
      <path d="M101 58V60" />
    </>
  ),
  // Bicycle with a flower basket
  PUDUCHERRY: (
    <>
      <path className="w" d="M14 84a19 19 0 1 0 38 0a19 19 0 1 0-38 0M70 84a19 19 0 1 0 38 0a19 19 0 1 0-38 0" />
      <path d="M33 84L48 56H75L58 84ZM48 56L58 84M89 84L73 44L64 40M43 50H55" />
      <path className="y" d="M78 48H108L103 66H83Z" />
      <path className="r" d="M80 42a6 6 0 1 0 12 0a6 6 0 1 0-12 0" />
      <path className="r" d="M96 40a6 6 0 1 0 12 0a6 6 0 1 0-12 0" />
      <path className="g" d="M94 46C90 36 92 30 97 26C101 32 99 40 94 46Z" />
    </>
  ),
};

/** Shared wobble that makes the vector lines look inked by hand. Render once per page. */
export function DoodleDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter id="doodle-ink" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="3.2" />
      </filter>
    </svg>
  );
}

/** Die-cut sticker of a territory's landmark. */
export function TerritoryDoodle({ id, className = "" }: { id: string; className?: string }) {
  const art = TERRITORY_ART[id];
  if (!art) return null;
  return (
    <svg className={`doodle doodle-sticker ${className}`} viewBox="-6 0 132 124" aria-hidden="true">
      <g filter="url(#doodle-ink)">
        <g className="doodle-halo">{art}</g>
        <g>{art}</g>
      </g>
    </svg>
  );
}

/** Auto-rickshaw road trip beside the page title. */
export function RoadTripDoodle() {
  return (
    <svg className="doodle doodle-scene" viewBox="0 0 360 200" aria-hidden="true">
      <g filter="url(#doodle-ink)">
        <path className="y" d="M226 60a30 30 0 1 0 60 0a30 30 0 1 0-60 0" />
        <path d="M256 20V8M216 60H204M228 32L219 23M284 32L293 23M296 60H308" />
        <path className="w" d="M140 148L196 70L222 106L252 64L316 148Z" />
        <path d="M183 88L190 95L197 86L204 94L209 88M241 80L247 87L253 78L260 86L265 81" />
        <path d="M112 34q7-9 13 0q6-9 13 0M150 18q5-7 10 0q5-7 10 0" />
        <path d="M322 148C321 126 324 108 330 94M329 148C328 128 331 110 335 96" />
        <path className="g" d="M332 94C322 80 308 82 301 95C313 90 322 92 332 94Z" />
        <path className="g" d="M332 94C338 78 352 80 357 92C348 88 340 91 332 94Z" />
        <path className="g" d="M332 94C322 98 316 106 316 116C322 108 328 102 332 94Z" />
        <path className="g" d="M332 94C342 98 348 106 348 116C342 108 336 102 332 94Z" />
        <path d="M6 180H60M150 180H354" />
        <path className="dash" d="M20 193H340" />
        <g className="doodle-rickshaw">
          <path className="g" d="M36 168V126H132C138 136 146 144 146 168Z" />
          <path className="y" d="M34 126V110C34 94 46 88 62 88H104C118 88 124 104 132 126Z" />
          <path className="w" d="M58 126V104H82V126ZM92 126V104H106C112 104 116 114 120 126Z" />
          <path d="M88 126V168M130 146H142" />
          <path className="w" d="M48 169a13 13 0 1 0 26 0a13 13 0 1 0-26 0M112 169a13 13 0 1 0 26 0a13 13 0 1 0-26 0" />
          <path d="M61 168V170M125 168V170M24 142H8M26 154H14" />
        </g>
      </g>
    </svg>
  );
}

/** Fills the empty ninth cell of the three-column territory grid. */
export function WhereNextDoodle() {
  return (
    <div className="doodle-next" aria-hidden="true">
      <p>Where to next?</p>
      <svg className="doodle" viewBox="0 0 320 250">
        <g filter="url(#doodle-ink)">
          <path className="dash" d="M20 40C70 6 128 24 116 62C106 92 60 78 76 48C96 14 186 20 226 62" />
          <path className="y" d="M226 66C212 48 220 28 240 28C260 28 268 48 254 66L240 86Z" />
          <path className="w" d="M233 47a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
          <path className="w" d="M4 46L38 26L28 56L20 46Z" />
          <path d="M130 124V106C130 98 136 96 142 96H178C184 96 190 98 190 106V124" />
          <path className="y" d="M70 124H250C258 124 262 128 262 136V222C262 230 258 234 250 234H70C62 234 58 230 58 222V136C58 128 62 124 70 124Z" />
          <path className="w" d="M90 124H106V234H90ZM214 124H230V234H214Z" />
          <path className="b fill" d="M124 150a18 18 0 1 0 36 0a18 18 0 1 0-36 0" />
          <path className="r" d="M166 186L198 178L203 202L171 210Z" />
          <path className="w" d="M122 214L136 190L150 214Z" />
          <path d="M30 242H290" />
        </g>
      </svg>
    </div>
  );
}
