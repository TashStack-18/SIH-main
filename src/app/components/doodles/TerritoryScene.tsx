import type { ReactNode } from "react";
import { Mover, Scene, waves } from "./DoodleScene";

const birds = (x: number, y: number) => `M${x} ${y}q7-9 13 0q6-9 13 0M${x + 34} ${y - 14}q6-7 11 0q5-7 11 0`;

export function Palm({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-4 0C-6-26 0-48 8-62M4 0C2-24 6-46 11-60" />
      <path className="g" d="M9-62C-3-78-22-76-31-60C-16-66-3-65 9-62Z" />
      <path className="g" d="M9-62C17-80 38-76 44-60C31-66 20-65 9-62Z" />
      <path className="g" d="M9-62C-6-58-14-48-14-35C-6-46 2-52 9-62Z" />
      <path className="g" d="M9-62C24-58 32-48 31-35C23-46 16-52 9-62Z" />
    </g>
  );
}

export function Fish({ x, y, tone }: { x: number; y: number; tone: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className={tone} d="M10 12L0 3V21ZM10 12C18 0 38 0 46 12C38 24 18 24 10 12Z" />
      <path d="M37 10V11M28 5C31 9 31 15 28 19" />
    </g>
  );
}

interface TerritoryArt {
  hello: string;
  meaning: string;
  still: ReactNode;
  movers: ReactNode;
}

const ART: Record<string, TerritoryArt> = {
  // Island above, reef below
  ANDAMAN_NICOBAR: {
    hello: "Namaste!",
    meaning: "That’s hello in Hindi",
    still: (
      <>
        <path className="y" d="M530 42a24 24 0 1 0 48 0a24 24 0 1 0-48 0" />
        <path className="s flat" d="M6 112C120 106 240 118 360 112S560 108 634 112V232H6Z" />
        <path className="y" d="M42 114C70 84 190 82 222 114Z" />
        <path className="w" d="M150 94V62H196V96M146 62L173 44L200 62Z" />
        <path className="b fill" d="M166 96V78H180V96Z" />
        <Palm x={90} y={96} />
        <Palm x={122} y={94} />
        <path className="b" d={waves(230, 114, 24)} />
        <path className="y" d="M6 232C60 212 120 226 180 220S320 226 400 218S560 226 634 214V234H6Z" />
        <path className="r" d="M70 222V188C70 180 80 180 80 188V198H88V184C88 177 97 177 97 184V206H80V222Z" />
        <path className="p" d="M520 220C494 196 506 176 524 184C530 164 552 168 550 184C570 180 574 202 552 220Z" />
        <path d="M524 184L532 216M550 184L542 216" />
        <path className="g" d="M448 220C440 204 456 198 448 180C462 192 452 204 460 220ZM250 222C242 206 258 200 250 186C264 196 254 208 262 222Z" />
      </>
    ),
    movers: (
      <>
        <Mover box={[330, 58, 96, 60]} move="bob">
          <path className="w" d="M376 62V94L410 94Z" />
          <path className="y" d="M370 70V94H348Z" />
          <path className="r" d="M334 98H422L408 116H348Z" />
          <path d="M373 62V98" />
        </Mover>
        <Mover box={[292, 142, 112, 56]} move="float" seconds={7}>
          <path className="y" d="M330 152H356V166H330Z" />
          <path className="b fill" d="M322 166H368C376 166 376 182 368 182H322L302 192L296 184L312 176Z" />
          <path className="w" d="M368 164a11 11 0 1 0 22 0a11 11 0 1 0-22 0" />
          <path d="M380 160H391V168H380ZM350 180L366 192" />
        </Mover>
        <Mover box={[384, 122, 30, 36]} move="rise">
          <path className="w" d="M390 150a5 5 0 1 0 10 0a5 5 0 1 0-10 0M398 134a4 4 0 1 0 8 0a4 4 0 1 0-8 0" />
        </Mover>
        <Mover box={[150, 140, 100, 60]} move="cross" seconds={20}>
          <Fish x={152} y={144} tone="r" />
          <Fish x={198} y={170} tone="y" />
        </Mover>
        <Mover box={[480, 136, 52, 28]} move="cross" seconds={28} delay={-14}>
          <Fish x={482} y={138} tone="g" />
        </Mover>
      </>
    ),
  },

  // Open Hand, Capitol Complex, Sukhna Lake
  CHANDIGARH: {
    hello: "Sat Sri Akal!",
    meaning: "That’s hello in Punjabi",
    still: (
      <>
        <path className="y" d="M560 40a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
        <path className="g" d="M22 198C2 180 14 152 34 156C38 132 70 134 70 156C88 156 90 184 70 198Z" />
        <path d="M46 212V172M46 184L58 174" />
        <path className="w" d="M112 210V128H124V210Z" />
        <path className="w" d="M206 206V112H414V206Z" />
        <path className="w" d="M194 112C250 78 372 78 428 112L418 122C372 98 250 98 204 122Z" />
        <path d="M234 122V206M262 118V206M290 116V206M318 116V206M346 116V206M374 118V206M206 146H414M206 176H414" />
        <path className="y" d="M234 146H262V176H234ZM346 176H374V206H346Z" />
        <path className="r" d="M290 146H318V176H290Z" />
        <path className="b fill" d="M374 146H414V176H374Z" />
        <path className="g" d="M262 176H290V206H262Z" />
        <path className="s flat" d="M438 196C480 186 600 186 636 196V234H416Z" />
        <path className="b" d="M452 224q8-7 16 0t16 0t16 0M568 226q8-7 16 0t16 0t16 0" />
        <path d="M6 212H436" />
        <path d="M150 212V196M168 212V192M186 212V198" />
        <path className="p" d="M143 190a8 8 0 1 0 16 0a8 8 0 1 0-16 0M178 192a8 8 0 1 0 16 0a8 8 0 1 0-16 0" />
        <path className="r" d="M160 185a8 8 0 1 0 16 0a8 8 0 1 0-16 0" />
      </>
    ),
    movers: (
      <>
        <Mover box={[60, 34, 116, 96]} move="turn">
          <path
            className="y"
            d="M66 74C82 72 94 80 102 90V60C102 50 114 50 114 60V52C114 40 128 40 128 52V60C128 50 140 50 140 60V88C149 76 160 74 172 80C160 86 156 104 138 112H104C90 106 86 88 66 74Z"
          />
          <path d="M114 58V86M128 58V86" />
        </Mover>
        <Mover box={[480, 146, 90, 66]} move="bob">
          <path className="w" d="M494 184H556C566 184 562 206 548 206H506C494 206 488 194 494 184Z" />
          <path className="w" d="M548 186C564 178 540 160 552 152C564 146 570 158 562 164" />
          <path className="r" d="M564 158L572 162L563 166Z" />
          <path className="y" d="M500 184C500 160 536 160 536 184Z" />
        </Mover>
        <Mover box={[440, 24, 60, 40]} move="soar">
          <path d={birds(444, 54)} />
        </Mover>
      </>
    ),
  },

  // Lighthouse, sea fort and white church
  DNH_DD: {
    hello: "Kem cho!",
    meaning: "That’s “how are you?” in Gujarati",
    still: (
      <>
        <path className="y" d="M34 50a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
        <path className="w" d="M28 206V148H48V158H66V148H86V158H104V148H124V158H142V148H162V158H180V148H200V206Z" />
        <path d="M44 176H60M84 188H100M120 172H136M160 190H176M52 196H66" />
        <path className="k" d="M106 206V186C106 172 126 172 126 186V206Z" />
        <path className="w" d="M262 206L272 86H308L318 206Z" />
        <path className="r" d="M270 112L272 88H308L310 112ZM266 164L268 138H312L314 164ZM263 194L264 184H316L317 194Z" />
        <path className="y" d="M274 86V64H306V86Z" />
        <path className="r" d="M268 64L290 44L312 64Z" />
        <path className="w" d="M376 206V112C390 108 392 92 410 84C428 92 430 108 444 112V206Z" />
        <path className="b fill" d="M398 206V172C398 158 422 158 422 172V206ZM402 122a8 8 0 1 0 16 0a8 8 0 1 0-16 0" />
        <path d="M410 84V64M403 71H417M376 146H444" />
        <Palm x={484} y={206} />
        <path className="y" d="M6 206H520C560 204 600 214 634 232H6Z" />
        <path className="b" d="M530 204q8-7 16 0t16 0t16 0t16 0t16 0t16 0M566 220q8-7 16 0t16 0t16 0t16 0" />
      </>
    ),
    movers: (
      <>
        <Mover box={[306, 34, 200, 80]} move="beam">
          <path className="light" d="M308 74L500 40V108Z" />
        </Mover>
        <Mover box={[536, 140, 90, 66]} move="bob">
          <path className="w" d="M582 144V184L612 184Z" />
          <path className="b fill" d="M542 186H622L608 204H556Z" />
          <path d="M582 144V186M582 150L550 184" />
        </Mover>
        <Mover box={[130, 40, 62, 40]} move="soar">
          <path d={birds(134, 70)} />
        </Mover>
      </>
    ),
  },

  // Qutub Minar, India Gate, Red Fort
  DELHI: {
    hello: "Namaste!",
    meaning: "That’s hello in Hindi",
    still: (
      <>
        <path className="y" d="M572 36a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
        <path className="r" d="M48 204L62 42H86L100 204Z" />
        <path className="w" d="M54 146H94V156H54ZM58 98H90V107H58ZM62 62H86V70H62Z" />
        <path d="M62 42C64 30 84 30 86 42M74 32V22M64 204L68 156M84 204L80 156M68 146L70 107M80 146L78 107" />
        <path className="y" d="M196 204V96H330V204H298V154C298 120 228 120 228 154V204Z" />
        <path className="w" d="M188 98V84H338V98ZM206 84V70H320V84ZM226 70V58H300V70Z" />
        <path d="M204 120H216M310 120H322M204 142H214M312 142H322M244 112H282" />
        <path className="r" d="M414 204V140H424V130H436V140H446V130H458V140H556V130H568V140H578V130H590V140H600V204Z" />
        <path className="r" d="M464 204V104H486V204ZM530 204V104H552V204Z" />
        <path className="w" d="M462 104C462 82 488 82 488 104ZM528 104C528 82 554 82 554 104Z" />
        <path className="w" d="M494 138C494 122 522 122 522 138Z" />
        <path className="k" d="M494 204V174C494 156 522 156 522 174V204Z" />
        <path d="M475 88V78M541 88V78M6 206H634M430 160H446M568 160H584" />
        <path className="dash" d="M14 226H630" />
      </>
    ),
    movers: (
      <>
        <Mover box={[356, 12, 90, 120]} move="kite">
          <path className="y" d="M392 18L416 42L396 70L374 44Z" />
          <path d="M392 18L396 70M374 44L416 42" />
          <path className="r" d="M396 70L388 84L404 82Z" />
          <path d="M396 82C402 96 384 104 392 126" />
        </Mover>
        <Mover box={[126, 20, 60, 90]} move="kite" seconds={5} delay={-2}>
          <path className="g" d="M154 24L172 42L156 64L138 44Z" />
          <path d="M154 24L156 64M138 44L172 42M156 64C164 78 146 86 154 106" />
        </Mover>
        <Mover box={[250, 158, 108, 72]} move="cross" seconds={16}>
          <path className="g" d="M260 212V186H334C342 192 346 200 346 212Z" />
          <path className="y" d="M258 186V178C258 166 268 162 280 162H314C326 162 330 174 334 186Z" />
          <path className="w" d="M278 186V172H296V186ZM304 186V172H314C320 172 322 180 326 186Z" />
          <path className="w" d="M268 214a10 10 0 1 0 20 0a10 10 0 1 0-20 0M318 214a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
          <path d="M252 196H240M254 206H246" />
        </Mover>
      </>
    ),
  },

  // Shikara, houseboat and a chinar tree
  JAMMU_KASHMIR: {
    hello: "Khush aamdeed!",
    meaning: "That’s welcome in Urdu",
    still: (
      <>
        <path className="w" d="M92 140L180 40L232 100L306 24L384 104L436 58L528 140Z" />
        <path d="M155 68L168 78L180 66L192 80L204 68M276 54L290 66L305 52L320 68L334 53M414 78L426 88L437 76L450 90L458 79" />
        <path className="g" d="M100 142C140 116 190 128 224 138C280 116 350 124 392 138C440 122 500 128 536 142Z" />
        <path className="s flat" d="M6 146C160 138 420 142 634 146V234H6Z" />
        <path d="M44 172C50 140 44 122 50 96M60 172C58 142 66 124 58 100" />
        <path className="r" d="M52 112C24 122 4 98 22 78C14 52 46 38 58 54C76 36 108 54 98 78C112 98 88 122 66 110Z" />
        <path d="M40 78L50 90M74 72L62 88M56 62V80" />
        <path className="y" d="M6 176C40 162 90 164 112 178Z" />
        <path className="w" d="M462 170V126H604V170Z" />
        <path className="y" d="M452 126L474 104H594L614 126Z" />
        <path className="b fill" d="M476 138H496V156H476ZM510 138H530V156H510ZM544 138H564V156H544Z" />
        <path className="r" d="M444 170H622L608 188H458Z" />
        <path d="M580 170V138H594V170" />
        <path className="b" d="M130 176q8-7 16 0t16 0t16 0M330 164q8-7 16 0t16 0t16 0M40 214q8-7 16 0t16 0t16 0t16 0M470 212q8-7 16 0t16 0t16 0t16 0" />
      </>
    ),
    movers: (
      <>
        <Mover box={[196, 136, 186, 88]} move="cross" seconds={26}>
          <path className="y" d="M232 164C250 146 300 146 318 164Z" />
          <path d="M238 164V194M274 164V196M312 164V194M232 164q6 9 12 0t12 0t12 0t12 0t13 0t13 0t12 0" />
          <path className="r" d="M252 194V182H298V194Z" />
          <path className="w" d="M202 184C230 200 336 200 372 178C354 212 226 214 202 184Z" />
          <path className="w" d="M334 158a8 8 0 1 0 16 0a8 8 0 1 0-16 0" />
          <path className="g" d="M332 192C330 176 336 168 344 168C352 168 356 176 354 190Z" />
          <path d="M348 176L364 216" />
        </Mover>
        {[0, 1, 2].map((i) => (
          <Mover key={i} box={[40 + i * 26, 104, 18, 18]} move="fall" delay={-i * 2.3}>
            <path className="r" d={`M${49 + i * 26} 106L${56 + i * 26} 112L${50 + i * 26} 120L${42 + i * 26} 113Z`} />
          </Mover>
        ))}
      </>
    ),
  },

  // Monastery, stupa, prayer flags and the high road
  LADAKH: {
    hello: "Julley!",
    meaning: "That’s hello in Ladakhi",
    still: (
      <>
        <path className="y" d="M314 66a24 24 0 1 0 48 0a24 24 0 1 0-48 0" />
        <path className="w" d="M150 206L262 74L326 146L402 52L532 206Z" />
        <path d="M230 112L244 124L260 108L276 126L290 105M366 96L382 110L400 92L420 112L436 93" />
        <path className="y" d="M6 206C24 150 60 136 104 138C150 140 176 176 192 206Z" />
        <path className="w" d="M44 160V124H84V160ZM84 154V104H128V158ZM128 162V128H160V166Z" />
        <path className="r" d="M44 132V124H84V132ZM84 113V104H128V113ZM128 136V128H160V136Z" />
        <path className="k" d="M54 142H61V151H54ZM68 142H75V151H68ZM94 122H101V132H94ZM110 122H117V132H110ZM94 142H101V151H94ZM110 142H117V151H110ZM140 144H147V153H140Z" />
        <path className="w" d="M548 206V190H620V206ZM556 190V178H612V190ZM562 178C556 148 612 148 606 178Z" />
        <path className="y" d="M576 154L584 116L592 154Z" />
        <path d="M584 116V106M6 208H634" />
        <path className="dash" d="M14 226H630" />
        <path d="M128 104C240 128 460 128 584 106" />
      </>
    ),
    movers: (
      <>
        {["b fill", "w", "r", "g", "y", "b fill", "w", "r", "g", "y"].map((tone, i) => {
          const x = 164 + i * 39;
          const y = 124 - ((x - 356) / 228) ** 2 * 14;
          return (
            <Mover key={i} box={[x - 2, y - 2, 30, 34]} move="flutter" delay={-i * 0.35}>
              <path className={tone} d={`M${x} ${y}H${x + 24}V${y + 26}H${x}Z`} />
            </Mover>
          );
        })}
        <Mover box={[300, 160, 96, 70]} move="cross" seconds={15}>
          <path className="w" d="M306 212a13 13 0 1 0 26 0a13 13 0 1 0-26 0M362 212a13 13 0 1 0 26 0a13 13 0 1 0-26 0" />
          <path className="r" d="M318 200H350L362 190L370 196L356 212H330Z" />
          <path d="M375 212L362 184L354 182" />
          <path className="g" d="M306 184H322V200H306Z" />
          <path className="b fill" d="M328 200L332 180C336 174 346 176 348 182L358 186L350 190L348 202Z" />
          <path className="y" d="M332 170a8 8 0 1 0 17 0a8 8 0 1 0-17 0" />
        </Mover>
      </>
    ),
  },

  // Lagoon, Minicoy lighthouse and a turtle
  LAKSHADWEEP: {
    hello: "Namaskaram!",
    meaning: "That’s hello in Malayalam",
    still: (
      <>
        <path className="y" d="M58 40a24 24 0 1 0 48 0a24 24 0 1 0-48 0" />
        <path className="s flat" d="M6 108C120 102 240 114 360 108S560 104 634 108V232H6Z" />
        <path className="y" d="M392 110C420 82 584 82 616 110Z" />
        <path className="w" d="M494 92L500 26H520L526 92Z" />
        <path className="r" d="M499 40L500 28H520L521 40ZM496 70L497 56H523L524 70Z" />
        <path className="y" d="M502 26V14H518V26Z" />
        <path d="M498 14L510 4L522 14" />
        <Palm x={440} y={94} />
        <Palm x={468} y={92} />
        <Palm x={562} y={94} />
        <path className="b" d="M20 112q8-7 16 0t16 0t16 0t16 0t16 0M210 112q8-7 16 0t16 0t16 0t16 0t16 0t16 0t16 0" />
        <path className="y" d="M6 232C70 214 150 226 220 218S380 226 460 216S580 224 634 212V234H6Z" />
        <path className="p" d="M66 222C42 198 54 178 72 186C78 166 100 170 98 186C118 182 122 204 100 222Z" />
        <path className="r" d="M536 218V186C536 178 546 178 546 186V196H554V180C554 173 563 173 563 180V204H546V218Z" />
        <path className="g" d="M150 222C142 206 158 200 150 184C164 196 154 208 162 222ZM470 218C462 202 478 196 470 180C484 192 474 204 482 218Z" />
        <path className="r" d="M340 208L345 217L355 218L347 224L350 233L340 228L331 233L334 224L326 218L336 217Z" />
      </>
    ),
    movers: (
      <>
        <Mover box={[230, 126, 128, 84]} move="cross" seconds={24}>
          <g transform="translate(232 116) scale(1.02)">
            <path className="g" d="M72 42C74 24 90 16 102 20C100 34 92 44 82 50ZM74 74C80 88 94 92 101 88C98 78 92 72 83 66ZM36 44C28 34 18 34 12 40C18 48 24 52 30 53ZM36 68C28 78 20 80 13 76C17 66 24 62 30 60ZM86 48C94 38 111 44 111 56C111 68 95 72 86 63Z" />
            <path className="y" d="M26 56C26 26 90 26 90 56C90 86 26 86 26 56Z" />
            <path d="M58 42L71 49V63L58 71L45 63V49ZM58 42V34M71 49L80 43M71 63L80 70M58 71V78M45 63L35 70M45 49L35 43M101 51V53" />
          </g>
        </Mover>
        <Mover box={[150, 64, 100, 54]} move="bob">
          <path className="y" d="M168 88V72H224V88M162 72H230" />
          <path className="r" d="M154 90H246L230 112H172Z" />
        </Mover>
        <Mover box={[90, 130, 100, 60]} move="cross" seconds={19} delay={-9}>
          <Fish x={92} y={134} tone="r" />
          <Fish x={136} y={158} tone="b fill" />
        </Mover>
      </>
    ),
  },

  // French Quarter, promenade and Matrimandir
  PUDUCHERRY: {
    hello: "Vanakkam!",
    meaning: "That’s hello in Tamil",
    still: (
      <>
        <path className="s flat" d="M6 176C40 170 80 172 104 178S140 194 152 206H6Z" />
        <path className="b" d="M12 190q8-7 16 0t16 0t16 0" />
        <path className="w" d="M74 206L82 84H106L114 206Z" />
        <path className="r" d="M80 118L82 98H106L108 118ZM76 164L78 142H110L112 164Z" />
        <path className="y" d="M84 84V70H104V84Z" />
        <path d="M78 70L94 56L110 70" />
        <path className="y" d="M196 206V92H404V206Z" />
        <path className="w" d="M188 92V78H412V92ZM196 78V62H404V78" />
        <path d="M210 62V78M228 62V78M246 62V78M264 62V78M282 62V78M300 62V78M318 62V78M336 62V78M354 62V78M372 62V78M390 62V78" />
        <path className="b fill" d="M220 106H250V132H220ZM285 106H315V132H285ZM350 106H380V132H350Z" />
        <path d="M235 106V132M300 106V132M365 106V132M196 142H404" />
        <path className="w" d="M218 206V170C218 150 252 150 252 170V206ZM348 206V170C348 150 382 150 382 170V206Z" />
        <path className="b fill" d="M282 206V168C282 146 318 146 318 168V206Z" />
        <path d="M300 154V206M235 156V206M365 156V206" />
        <path className="g" d="M392 60C420 54 430 78 420 96C430 116 414 134 402 122C388 110 398 92 388 80Z" />
        <path
          className="p"
          d="M392 68a7 7 0 1 0 14 0a7 7 0 1 0-14 0M408 82a7 7 0 1 0 14 0a7 7 0 1 0-14 0M394 94a7 7 0 1 0 14 0a7 7 0 1 0-14 0M407 112a7 7 0 1 0 14 0a7 7 0 1 0-14 0"
        />
        <path d="M452 206V112C452 98 474 98 474 112M446 206H458" />
        <path className="y" d="M466 112H482L478 132H470Z" />
        <path className="y" d="M506 146a46 40 0 1 0 92 0a46 40 0 1 0-92 0" />
        <path d="M524 128a7 7 0 1 0 14 0a7 7 0 1 0-14 0M546 120a7 7 0 1 0 14 0a7 7 0 1 0-14 0M567 130a7 7 0 1 0 14 0a7 7 0 1 0-14 0M518 152a7 7 0 1 0 14 0a7 7 0 1 0-14 0M544 146a7 7 0 1 0 14 0a7 7 0 1 0-14 0M571 154a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
        <path className="r" d="M486 206C494 184 518 180 530 206ZM574 206C586 180 610 184 618 206ZM526 206C534 184 570 184 578 206Z" />
        <path d="M6 208H634" />
        <path className="dash" d="M14 228H630" />
      </>
    ),
    movers: (
      <>
        <Mover box={[270, 134, 108, 92]} move="cross" seconds={18}>
          <path className="w" d="M278 206a17 17 0 1 0 34 0a17 17 0 1 0-34 0M334 206a17 17 0 1 0 34 0a17 17 0 1 0-34 0" />
          <path d="M295 206L308 184H336L320 206ZM308 184L320 206M351 206L336 174L328 171M302 180H314" />
          <path className="y" d="M340 176H364L360 190H344Z" />
          <path className="p" d="M341 171a5 5 0 1 0 10 0a5 5 0 1 0-10 0M353 170a5 5 0 1 0 10 0a5 5 0 1 0-10 0" />
          <path className="r" d="M301 180L304 160C308 152 318 154 319 162L330 172L324 176L316 170L315 181Z" />
          <path d="M312 181L320 194L316 204" />
          <path className="w" d="M304 146a8 8 0 1 0 17 0a8 8 0 1 0-17 0" />
          <path className="y" d="M298 142H327C324 134 302 134 298 142Z" />
        </Mover>
        {[0, 1, 2].map((i) => (
          <Mover key={i} box={[398 + i * 12, 116, 14, 14]} move="fall" delay={-i * 2.1}>
            <path className="p" d={`M${401 + i * 12} 123a4 4 0 1 0 8 0a4 4 0 1 0-8 0`} />
          </Mover>
        ))}
        <Mover box={[130, 26, 62, 40]} move="soar">
          <path d={birds(134, 56)} />
        </Mover>
      </>
    ),
  },
};

// Community stories use longer ids for two of the territories
const ALIASES: Record<string, string> = { DADRA_NAGAR_HAVELI_DAMAN_DIU: "DNH_DD" };

/** Animated drawing of a territory with a handwritten local greeting. */
export function TerritoryScene({ id, className = "" }: { id: string; className?: string }) {
  const art = ART[ALIASES[id] ?? id];
  if (!art) return null;
  return (
    <div className={`territory-scene ${className}`}>
      <p className="territory-hello">
        {art.hello} <small>{art.meaning}</small>
      </p>
      <Scene size={[640, 240]} movers={art.movers}>
        {art.still}
      </Scene>
    </div>
  );
}
