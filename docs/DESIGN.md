# Design

## The idea

A pasal is the small shop on every road in Nepal. Everything in the interface is something you would find in one.

| Interface | In the shop |
|---|---|
| Header, splash | Rolling shutter |
| Cart | Jhola, the cloth bag |
| Checkout | Thermal bill, torn off |
| Order history | Khata, the red ledger |
| Reminders | Patro, the wall calendar |
| Discount | An argument with Sahuji |
| Price filter, scrollbar | Tape measure |
| Comparison | Balance scale |
| Product grid | Slotted steel rack, with tags on strings |
| Back to top | The ladder. Its rungs fill as you go down |
| Pointer | A price tag |
| Notices | Slips from the bill printer |
| Error, 404, offline | Fallen shelf, empty boxes, closed road |

## Colour

| Name | Day | Used for |
|---|---|---|
| Shutter teal | `#0a5f64` | Paint: header, main buttons. One of six choices |
| Tag yellow | `#ffc32b` | Prices, and the action that spends money |
| Sindoor red | `#c62d1b` | Haggling, warnings, the shadow behind painted letters |
| Tile | `#e4eeec` | Background, with grout lines |
| Outline | `#20160f` | Every drawing |

The paints are teal, rickshaw red, Fewa blue, gurans pink, sal green and ledger ink. Each works by day and by night.

## Type

- **Yatra One** for signs and headings. It has the look of hand-painted lettering and covers Devanagari.
- **Mukta** for reading. It covers Devanagari too.
- **Spline Sans Mono** for anything a bill printer would print.

## Movement

**Nothing moves just because it was scrolled to.** A movement has to belong to the thing that makes it.

- **Products act like themselves.** Flowers sway and drop petals, a watch ticks, a keyboard types, a rug unrolls, a lamp comes back after load-shedding. There are about 30 acts in `lib/acts.ts`. One plays at a time: on hover, or for one product near the middle when scrolling stops.
- **Filtering rearranges the shelf.** Things are carried to their new place, and newcomers are set down.
- **Scrolling is a hand.** It lifts the shutters on the shelf tiles, drives the scooter home, pulls down the shutter at the end and swings what hangs.
- **Paper feeds, calendar leaves fall, frames settle on their nail, a crossed-out price is crossed out.**
- **Changing page is a plain, short crossfade.** Only the product photo travels.

No entrance fades, no staggered lists and no hover zoom. If the same movement would suit any other card, it is not used.

Nothing essential depends on movement. Turning it off shows the finished state.

## Sound and touch

Sounds are made with the Web Audio API when they are needed: cloth, a coin, a bell, a shutter. Each has a matching vibration. Both have their own switch.

## Words

Plain, short, a little dry. Sahuji can be cheeky, but errors and money are always stated clearly. No long dashes, no emoji, no "premium", no invented numbers.

## Logo

A teal jhola with स, the first letter of सजिलो, painted yellow with a red shadow, the way shop signs are. `npm run art` draws every size from one description.
