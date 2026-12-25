import { Mover, Scene } from "./DoodleScene";

/** A thin line-drawn horizon with one small train passing through. */
export function BookingHorizon() {
  return (
    <Scene
      size={[1200, 130]}
      className="booking-horizon"
      movers={
        <Mover box={[380, 78, 170, 40]} move="cross" seconds={40}>
          <path className="w" d="M386 108V88H424V108ZM430 108V88H468V108Z" />
          <path className="y" d="M474 108V82H494V92H518C524 92 526 98 526 108Z" />
          <path d="M394 94H404M410 94H418M438 94H448M454 94H462M480 89H488M424 104H430M468 104H474" />
        </Mover>
      }
    >
      <path d="M40 112L150 40L196 78L262 22L390 112M126 57L142 64L152 54L164 62L172 57M236 44L250 54L262 43L276 54L290 42" />
      <path d="M560 112V62H640V112M578 112V84C578 68 622 68 622 84V112M554 62V54H646V62M566 54V46H634V54" />
      <path d="M820 112L826 50H842L848 112M824 70H844M822 90H846M826 50V42H842V50M822 42L834 34L846 42" />
      <path d="M930 112L1010 52L1050 82L1100 38L1170 112" />
      <path d="M10 112H1190" />
    </Scene>
  );
}
