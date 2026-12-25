import type { ReactNode } from "react";
import type { BookingServiceCategory } from "@/src/lib/bookingProviders";
import { Mover, Scene, waves } from "./DoodleScene";
import { Fish, Palm } from "./TerritoryScene";
import { Sticker } from "./TravelDoodles";

const CLOUD = "c-18 0-20-24-2-26c2-18 30-20 36-6c18-8 34 6 28 20c14 2 12 12 0 12Z";

/** Full-width opening scene: plane, kites and a train passing landmarks. */
export function BookingPanorama() {
  return (
    <Scene
      size={[1440, 560]}
      className="booking-panorama"
      movers={
        <>
          <Mover box={[500, 14, 260, 84]} move="cross" seconds={34}>
            <path className="dash" d="M506 74C550 84 590 80 626 68" />
            <path className="r" d="M636 58L626 34H640L658 54Z" />
            <path className="w" d="M632 64C628 56 636 52 644 52L720 40C736 38 746 42 746 48C746 54 738 58 726 60L650 72C642 74 636 70 632 64Z" />
            <path className="y" d="M682 58L664 22H678L708 52ZM686 66L678 94H690L710 60Z" />
            <path d="M662 60V60.5M720 50V50.5" />
          </Mover>
          <Mover box={[84, 96, 90, 62]} move="soar">
            <path className="w" d={`M104 150${CLOUD}`} />
          </Mover>
          <Mover box={[1284, 210, 90, 62]} move="soar" delay={-4}>
            <path className="w" d={`M1304 264${CLOUD}`} />
          </Mover>
          <Mover box={[232, 150, 80, 126]} move="kite">
            <path className="r" d="M270 156L296 184L274 214L248 186Z" />
            <path d="M270 156L274 214M248 186L296 184M274 214C286 234 262 244 272 270" />
          </Mover>
          <Mover box={[72, 212, 64, 96]} move="kite" seconds={5} delay={-2}>
            <path className="y" d="M102 218L120 238L104 260L86 240Z" />
            <path d="M102 218L104 260M86 240L120 238M104 260C112 276 94 284 102 302" />
          </Mover>
          <Mover box={[300, 396, 360, 112]} move="cross" seconds={24}>
            <g transform="translate(0 354) scale(1.5)">
              <path className="b fill" d="M206 86V48H266V86ZM274 86V48H334V86Z" />
              <path className="y" d="M342 86V40H376V58H416C424 58 428 66 428 74V86Z" />
              <path className="r" d="M396 58V42H410V58Z" />
              <path className="w" d="M214 56H230V70H214ZM240 56H256V70H240ZM282 56H298V70H282ZM308 56H324V70H308ZM350 48H368V62H350Z" />
              <path className="w" d="M214 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M244 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M282 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M312 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M352 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M400 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
              <path d="M266 80H274M334 80H342M404 36C398 28 388 34 384 30" />
            </g>
          </Mover>
        </>
      }
    >
      <path className="y" d="M1140 150a46 46 0 1 0 92 0a46 46 0 1 0-92 0" />
      <path d="M1186 88V70M1124 150H1106M1248 150H1266M1142 106L1129 93M1230 106L1243 93M1142 194L1129 207M1230 194L1243 207" />
      <path className="w" d="M-20 500L150 318L236 404L360 262L560 500Z" />
      <path d="M116 354L134 366L150 350L168 366L184 353M322 304L342 320L360 300L380 322L398 306" />
      <path className="w" d="M900 500L1070 306L1160 408L1270 280L1470 500Z" />
      <path d="M1036 344L1054 358L1070 340L1088 360L1102 344M1232 322L1252 338L1270 318L1290 340L1306 322" />
      <path className="g" d="M-20 500C60 424 210 420 320 500ZM470 500C590 418 800 418 920 500ZM1150 500C1240 424 1390 428 1470 500Z" />
      <g transform="translate(160 294)">
        <path className="w" d="M74 206L82 84H106L114 206Z" />
        <path className="r" d="M80 118L82 98H106L108 118ZM76 164L78 142H110L112 164Z" />
        <path className="y" d="M84 84V70H104V84Z" />
        <path d="M78 70L94 56L110 70" />
      </g>
      <g transform="translate(436 296)">
        <path className="y" d="M196 204V96H330V204H298V154C298 120 228 120 228 154V204Z" />
        <path className="w" d="M188 98V84H338V98ZM206 84V70H320V84ZM226 70V58H300V70Z" />
        <path d="M204 120H216M310 120H322M204 142H214M312 142H322M244 112H282" />
      </g>
      <g transform="translate(700 294)">
        <path className="y" d="M196 206V92H404V206Z" />
        <path className="w" d="M188 92V78H412V92Z" />
        <path className="b fill" d="M220 106H250V132H220ZM285 106H315V132H285ZM350 106H380V132H350ZM282 206V168C282 146 318 146 318 168V206Z" />
        <path className="w" d="M218 206V170C218 150 252 150 252 170V206ZM348 206V170C348 150 382 150 382 170V206Z" />
        <path d="M235 106V132M300 106V132M365 106V132M196 142H404M300 154V206" />
      </g>
      <Palm x={1190} y={500} />
      <Palm x={1238} y={500} />
      <Palm x={420} y={500} />
      <path className="g flat" d="M-20 500H1470V580H-20Z" />
      <path d="M-20 501H1470M-20 516H1470" />
      <path d={Array.from({ length: 37 }, (_, i) => `M${i * 40} 501V516`).join("")} />
    </Scene>
  );
}

/** Full-width closing scene: the lagoon at the end of the trip. */
export function BookingSea() {
  return (
    <Scene
      size={[1440, 240]}
      className="booking-sea"
      movers={
        <>
          <Mover box={[420, 8, 130, 84]} move="bob">
            <path className="w" d="M484 12V60L532 60Z" />
            <path className="y" d="M476 24V60H444Z" />
            <path className="r" d="M424 66H546L526 90H444Z" />
            <path d="M480 12V66" />
          </Mover>
          <Mover box={[600, 118, 150, 72]} move="cross" seconds={26}>
            <Fish x={606} y={122} tone="r" />
            <Fish x={664} y={150} tone="y" />
            <Fish x={700} y={120} tone="g" />
          </Mover>
          <Mover box={[700, 98, 128, 90]} move="cross" seconds={40} delay={-30}>
            <g transform="translate(704 86)">
              <path className="g" d="M72 42C74 24 90 16 102 20C100 34 92 44 82 50ZM74 74C80 88 94 92 101 88C98 78 92 72 83 66ZM36 44C28 34 18 34 12 40C18 48 24 52 30 53ZM36 68C28 78 20 80 13 76C17 66 24 62 30 60ZM86 48C94 38 111 44 111 56C111 68 95 72 86 63Z" />
              <path className="y" d="M26 56C26 26 90 26 90 56C90 86 26 86 26 56Z" />
              <path d="M58 42L71 49V63L58 71L45 63V49ZM101 51V53" />
            </g>
          </Mover>
        </>
      }
    >
      <path className="s flat" d="M-20 84C240 76 480 90 720 84S1200 78 1470 84V260H-20Z" />
      <Palm x={1170} y={86} />
      <Palm x={1220} y={86} />
      <path className="y" d="M1080 88C1120 54 1300 54 1340 88Z" />
      <path className="w" d="M1256 68V44H1290V70M1250 44L1273 30L1296 44Z" />
      <path className="b" d={`${waves(-10, 88, 26)}${waves(560, 90, 32)}${waves(1350, 88, 6)}${waves(180, 140, 4)}${waves(980, 134, 5)}`} />
      <path className="y" d="M-20 226C180 200 360 222 560 210S940 224 1140 208S1360 212 1470 204V260H-20Z" />
      <path className="p" d="M172 218C146 194 158 174 176 182C182 162 204 166 202 182C222 178 226 200 204 218ZM1290 212C1264 188 1276 168 1294 176C1300 156 1322 160 1320 176C1340 172 1344 194 1322 212Z" />
      <path className="r" d="M330 214V180C330 172 340 172 340 180V190H348V176C348 169 357 169 357 176V198H340V214ZM860 210L865 219L875 220L867 226L870 235L860 230L851 235L854 226L846 220L856 219Z" />
      <path className="g" d="M260 216C252 200 268 194 260 180C274 190 264 202 272 216ZM1060 214C1052 198 1068 192 1060 178C1074 188 1064 200 1072 214Z" />
    </Scene>
  );
}

const SERVICE_ART: Record<BookingServiceCategory, ReactNode> = {
  FLIGHTS: (
    <>
      <path className="r" d="M18 62L6 34H20L38 58Z" />
      <path className="w" d="M12 74C6 64 14 58 24 58L92 44C106 42 114 46 114 53C114 60 106 64 96 66L32 80C22 82 16 80 12 74Z" />
      <path className="y" d="M54 62L34 20H49L82 56ZM58 71L52 106H65L86 64Z" />
      <path d="M94 54V54.5M40 70V70.5" />
    </>
  ),
  STAYS: (
    <>
      <path className="r" d="M12 74L34 64L50 98L28 108Z" />
      <path className="y" d="M48 50L102 104M12 38a26 26 0 1 0 52 0a26 26 0 1 0-52 0" />
      <path className="w" d="M28 36a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
      <path d="M57 56L104 103M86 85L97 74M98 97L109 86M26 60L24 70" />
    </>
  ),
  TRAINS: (
    <>
      <path d="M36 98L18 116M84 98L102 116M27 108H93" />
      <path className="r" d="M28 88V30C28 10 92 10 92 30V88Z" />
      <path className="w" d="M38 34H82V56H38Z" />
      <path className="y" d="M22 86H98V98H22ZM36 71a6 6 0 1 0 12 0a6 6 0 1 0-12 0M72 71a6 6 0 1 0 12 0a6 6 0 1 0-12 0" />
      <path d="M60 34V56M52 72H68" />
    </>
  ),
  LOCAL_TRANSPORT: (
    <>
      <path className="g" d="M8 94V60H94C104 68 112 78 112 94Z" />
      <path className="y" d="M6 60V44C6 28 18 22 34 22H74C90 22 94 38 100 60Z" />
      <path className="w" d="M32 60V36H56V60ZM66 60V36H78C86 36 88 48 92 60Z" />
      <path className="w" d="M18 96a13 13 0 1 0 26 0a13 13 0 1 0-26 0M78 96a13 13 0 1 0 26 0a13 13 0 1 0-26 0" />
    </>
  ),
  GUIDES_EXPERIENCES: (
    <>
      <path d="M46 26C46 4 74 4 74 26" />
      <path className="g" d="M28 108V54C28 32 42 22 60 22C78 22 92 32 92 54V108Z" />
      <path className="y" d="M40 76H80V108H40Z" />
      <path className="r" d="M34 46H86V64H34Z" />
      <path className="w" d="M52 58H68V72H52Z" />
      <path d="M40 90H80M28 62C16 70 14 90 20 104M92 62C104 70 106 90 100 104" />
    </>
  ),
  TEMPLE_DARSHAN: (
    <>
      <path className="y" d="M50 28C50 12 70 12 70 28Z" />
      <path className="g" d="M42 44V28H78V44Z" />
      <path className="p" d="M34 62V44H86V62Z" />
      <path className="r" d="M26 82V62H94V82Z" />
      <path className="y" d="M16 108V82H104V108Z" />
      <path className="k" d="M51 108V96C51 88 69 88 69 96V108Z" />
      <path d="M60 14V6M46 62V52M60 62V52M74 62V52M38 82V71M52 82V71M68 82V71M82 82V71" />
    </>
  ),
};

export function ServiceSticker({ id, className }: { id: BookingServiceCategory; className?: string }) {
  return <Sticker className={className}>{SERVICE_ART[id]}</Sticker>;
}
