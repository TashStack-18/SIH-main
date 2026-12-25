import { Mover, Scene } from "./DoodleScene";

const PIN = "c-14-18-6-36 12-36s26 18 12 36l-12 18Z";

/** Itinerary: a plane following a route from bag to pins. */
export function RouteDoodle() {
  return (
    <Scene
      size={[640, 110]}
      className="doodle-strip"
      movers={
        <Mover box={[290, 6, 64, 44]} move="cross" seconds={14}>
          <path className="w" d="M294 30L350 10L330 46L318 34ZM350 10L318 34L316 46L324 40" />
        </Mover>
      }
    >
      <path className="dash" d="M84 82C150 20 200 100 270 74S390 40 430 78S540 92 580 66" />
      <path className="y" d="M22 54H74C80 54 84 58 84 64V94C84 100 80 104 74 104H22C16 104 12 100 12 94V64C12 58 16 54 22 54Z" />
      <path d="M34 54V44H62V54M28 54V104M68 54V104" />
      <path className="r" d={`M256 58${PIN}`} />
      <path className="b fill" d={`M418 62${PIN}`} />
      <path className="g" d={`M568 50${PIN}`} />
      <path className="w" d="M263 44a5 5 0 1 0 10 0a5 5 0 1 0-10 0M425 48a5 5 0 1 0 10 0a5 5 0 1 0-10 0M575 36a5 5 0 1 0 10 0a5 5 0 1 0-10 0" />
      <path d="M160 24q7-9 13 0q6-9 13 0M480 26q6-7 11 0q5-7 11 0" />
    </Scene>
  );
}

/** Bookings: a little train crossing the hills. */
export function TrainDoodle() {
  return (
    <Scene
      size={[640, 110]}
      className="doodle-strip"
      movers={
        <Mover box={[200, 28, 236, 72]} move="cross" seconds={16}>
          <path className="b fill" d="M206 86V48H266V86ZM274 86V48H334V86Z" />
          <path className="y" d="M342 86V40H376V58H416C424 58 428 66 428 74V86Z" />
          <path className="r" d="M396 58V42H410V58Z" />
          <path className="w" d="M214 56H230V70H214ZM240 56H256V70H240ZM282 56H298V70H282ZM308 56H324V70H308ZM350 48H368V62H350Z" />
          <path className="w" d="M214 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M244 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M282 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M312 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M352 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M400 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
          <path d="M266 80H274M334 80H342M404 36C398 28 388 34 384 30" />
        </Mover>
      }
    >
      <path className="y" d="M500 30a18 18 0 1 0 36 0a18 18 0 1 0-36 0" />
      <path className="g" d="M20 98C60 40 120 40 160 98ZM440 98C490 50 560 54 610 98Z" />
      <path className="w" d="M110 98L180 26L214 62L246 34L310 98Z" />
      <path d="M164 43L174 50L183 42L194 52M6 99H634M6 107H634" />
      <path d="M40 99V107M90 99V107M140 99V107M190 99V107M240 99V107M290 99V107M340 99V107M390 99V107M440 99V107M490 99V107M540 99V107M590 99V107" />
    </Scene>
  );
}

/** Festivals: marigold garland, dhol and diyas. */
export function FestivalDoodle() {
  const flowers = Array.from({ length: 9 }, (_, i) => ({ x: 24 + i * 39, y: 22 + 34 * (1 - ((i - 4) / 4) ** 2) }));
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot"
      movers={[52, 304].map((x, i) => (
        <Mover key={x} box={[x - 14, 116, 28, 44]} move="flicker" delay={-i * 0.7}>
          <path className="r" d={`M${x} 118C${x + 18} 138 ${x + 10} 156 ${x} 156C${x - 10} 156 ${x - 18} 138 ${x} 118Z`} />
          <path className="y" d={`M${x} 136C${x + 8} 146 ${x + 5} 154 ${x} 154C${x - 5} 154 ${x - 8} 146 ${x} 136Z`} />
        </Mover>
      ))}
    >
      <path d="M10 14C80 74 280 74 350 14" />
      {flowers.map(({ x, y }, i) => (
        <path key={x} className={i % 2 ? "r" : "y"} d={`M${x - 11} ${y}a11 11 0 1 0 22 0a11 11 0 1 0-22 0M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0-8 0`} />
      ))}
      <path className="r" d="M130 106C150 94 210 94 230 106V164C210 176 150 176 130 164Z" />
      <path className="w" d="M114 135C114 116 120 104 130 104C140 104 146 116 146 135C146 154 140 166 130 166C120 166 114 154 114 135ZM214 135C214 116 220 104 230 104C240 104 246 116 246 135C246 154 240 166 230 166C220 166 214 154 214 135Z" />
      <path d="M146 116L214 154M146 154L214 116M146 135H214M92 92L118 122M268 92L242 122" />
      <path className="y" d="M22 162H82C80 184 24 184 22 162ZM274 162H334C332 184 276 184 274 162Z" />
      <path d="M10 188H350" />
    </Scene>
  );
}

/** Safety: first-aid kit, shield and a steady heartbeat. */
export function CareDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot doodle-care"
      movers={
        <Mover box={[262, 34, 74, 66]} move="pulse">
          <path className="r" d="M299 94C262 72 262 40 282 40C292 40 298 48 299 54C300 48 306 40 316 40C336 40 336 72 299 94Z" />
        </Mover>
      }
    >
      <path className="w" d="M118 84V66H186V84" />
      <path className="y" d="M80 84H224C232 84 236 88 236 96V170C236 178 232 182 224 182H80C72 182 68 178 68 170V96C68 88 72 84 80 84Z" />
      <path className="w" d="M118 133a34 34 0 1 0 68 0a34 34 0 1 0-68 0" />
      <path className="r" d="M144 112H160V125H173V141H160V154H144V141H131V125H144Z" />
      <path className="b fill" d="M20 50C34 50 42 44 48 38C54 44 62 50 76 50C76 78 66 94 48 102C30 94 20 78 20 50Z" />
      <path d="M36 68L46 78L62 60M244 150H268L278 128L292 172L304 150H346M16 184H346" />
    </Scene>
  );
}

/** Search: a magnifying glass wandering over a map. */
export function SearchDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot"
      movers={
        <Mover box={[170, 36, 120, 124]} move="wander">
          <path className="glass" d="M176 82a40 40 0 1 0 80 0a40 40 0 1 0-80 0" />
          <path d="M192 70C196 60 204 54 214 54" />
          <path className="y" d="M242 114L250 106L284 142C290 150 280 160 272 152Z" />
        </Mover>
      }
    >
      <path className="w" d="M36 52L124 32L212 52L320 32V160L212 180L124 160L36 180Z" />
      <path className="g" d="M36 120C70 100 96 126 124 112V160L36 180Z" />
      <path className="s" d="M212 116C250 96 280 128 320 104V160L212 180Z" />
      <path d="M124 32V160M212 52V180" />
      <path className="dash" d="M60 84C90 60 120 100 160 84S230 80 290 72" />
      <path className="r" d={`M278 58${PIN}`} />
    </Scene>
  );
}

/** Map: a compass whose needle settles north. */
export function CompassDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot doodle-compass"
      movers={
        <Mover box={[108, 38, 144, 144]} move="needle">
          <path className="r" d="M180 58L193 110H167Z" />
          <path className="w" d="M180 162L193 110H167Z" />
        </Mover>
      }
    >
      <path className="y" d="M102 110a78 78 0 1 0 156 0a78 78 0 1 0-156 0" />
      <path className="w" d="M118 110a62 62 0 1 0 124 0a62 62 0 1 0-124 0" />
      <path d="M180 48V56M180 164V172M118 110H126M234 110H242M168 32V18H192V32" />
      <path className="dash" d="M10 176C30 130 60 176 90 150M270 150C300 176 320 120 350 140" />
      <path className="b fill" d={`M322 98${PIN}`} />
      <path className="g" d={`M18 118${PIN}`} />
    </Scene>
  );
}

/** Profile: a packed bag with its name tag swinging. */
export function BackpackDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot"
      movers={
        <Mover box={[222, 74, 50, 74]} move="swing">
          <path d="M246 76V92" />
          <path className="w" d="M232 92H260V136C260 142 256 144 252 144H240C236 144 232 142 232 136Z" />
          <path d="M240 112H252M240 124H252" />
        </Mover>
      }
    >
      <path className="g" d="M128 184V92C128 56 150 40 180 40C210 40 232 56 232 92V184Z" />
      <path d="M164 42C164 18 196 18 196 42" />
      <path className="y" d="M144 126H216V184H144Z" />
      <path className="r" d="M136 80H224V104H136Z" />
      <path className="w" d="M170 96H190V114H170Z" />
      <path d="M144 146H216M112 184C104 160 108 130 128 118" />
      <path className="b fill" d="M34 112L84 100L98 168L48 180Z" />
      <path className="y" d="M54 132a12 12 0 1 0 24 0a12 12 0 1 0-24 0" />
      <path className="w" d="M286 130H338V184H286Z" />
      <path className="s" d="M292 136H332V168H292Z" />
      <path className="g" d="M292 168L306 148L316 160L322 154L332 168Z" />
      <path d="M16 186H346" />
    </Scene>
  );
}

/** Privacy: a smiling padlock and its key. */
export function PadlockDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot"
      movers={
        <Mover box={[246, 70, 60, 104]} move="swing">
          <path className="b fill" d="M254 96a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
          <path className="w" d="M267 92a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
          <path d="M276 118V168M276 154H290M276 166H288" />
        </Mover>
      }
    >
      <path className="w" d="M128 92V64C128 22 206 22 206 64V92H190V66C190 42 144 42 144 66V92Z" />
      <path className="y" d="M106 92H228V174C228 182 224 186 216 186H118C110 186 106 182 106 174Z" />
      <path d="M146 124V130M188 124V130M146 148C156 162 178 162 188 148M276 62V72M80 188H310" />
    </Scene>
  );
}

/** Share a story: a diary with a scribbling pencil. */
export function DiaryDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot"
      movers={
        <Mover box={[226, 40, 90, 92]} move="scribble">
          <path className="y" d="M242 106L290 48L308 62L260 122Z" />
          <path className="r" d="M290 48L298 40L316 54L308 62Z" />
          <path className="w" d="M242 106L236 128L260 122Z" />
        </Mover>
      }
    >
      <path className="b fill" d="M34 60L180 72L326 60V184L180 192L34 184Z" />
      <path className="w" d="M46 48C90 40 140 48 180 66C220 48 270 40 314 48V172C270 164 220 172 180 188C140 172 90 164 46 172Z" />
      <path d="M180 66V188M202 86C222 78 240 76 256 76M202 106C214 100 222 98 230 98M202 128C212 124 222 122 234 122M202 150C230 142 260 140 292 142" />
      <path className="y" d="M66 66L156 76V136L66 126Z" />
      <path className="g" d="M66 126L94 94L112 114L126 100L156 136Z" />
      <path d="M66 148C96 146 128 150 156 158" />
    </Scene>
  );
}

/** Experience gallery: a camera whose flash pops. */
export function CameraDoodle() {
  return (
    <Scene
      size={[200, 160]}
      className="doodle-camera"
      movers={
        <Mover box={[112, 2, 60, 48]} move="flash">
          <path d="M142 34V8M124 38L112 20M160 38L172 20" />
        </Mover>
      }
    >
      <path className="r" d="M56 54L66 36H104L114 54Z" />
      <path className="y" d="M30 54H170C178 54 182 58 182 66V134C182 142 178 146 170 146H30C22 146 18 142 18 134V66C18 58 22 54 30 54Z" />
      <path className="w" d="M58 100a34 34 0 1 0 68 0a34 34 0 1 0-68 0" />
      <path className="b fill" d="M74 100a18 18 0 1 0 36 0a18 18 0 1 0-36 0" />
      <path className="w" d="M132 44H156V54H132ZM144 70H166V84H144Z" />
      <path d="M30 72H46" />
    </Scene>
  );
}

/** 404: a signpost that has lost its bearings. */
export function LostDoodle() {
  return (
    <Scene
      size={[360, 200]}
      className="doodle-spot"
      movers={
        <>
          <Mover box={[176, 36, 130, 40]} move="sign">
            <path className="y" d="M184 40H274L298 56L274 72H184Z" />
            <path d="M204 56H256" />
          </Mover>
          <Mover box={[60, 84, 130, 40]} move="sign" seconds={5} delay={-2}>
            <path className="r" d="M182 88H92L68 104L92 120H182Z" />
            <path d="M110 104H162" />
          </Mover>
        </>
      }
    >
      <path className="w" d="M172 186V26H190V186Z" />
      <path className="g" d="M130 186C136 164 156 166 160 186ZM200 186C206 168 228 168 236 186Z" />
      <path className="dash" d="M20 176C50 120 90 190 128 176M240 176C290 190 280 120 330 140C356 152 332 184 312 164" />
      <path d="M96 188H270" />
    </Scene>
  );
}
