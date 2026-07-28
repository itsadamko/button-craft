# Two buttons

The same button, twice. Left is roughly what a prompt hands you. Right is the same
brief after an afternoon of sitting with it.

**[Try it →](https://button-craft-two.vercel.app)** — the GIF doesn't do the
cursor tracking justice, go hover the thing.

![preview](docs/preview.gif)

## Why

Every "AI builds your UI now" demo I scroll past lands on the same button —
`bg-indigo-600`, `rounded-lg`, `transition-all duration-200`, `hover:scale-105`.
It isn't wrong. It compiles, it's accessible enough, it ships.

It's also completely inert, and I got tired of trying to explain the gap in words
when a side-by-side closes the argument in about two seconds. So the left button is
deliberately that — stock Tailwind, one layer, no lighting. The right one is what I
actually wanted to look at.

## What's in the right one

Nine layers composited into a single button:

- an **ambient aura** underneath, blurred, with a slow idle breathe so it isn't dead
  before you touch it
- a **contact shadow** that widens as the button lifts — this is the layer that makes
  it read as sitting *on* something rather than floating in front of it
- a **six-stop box-shadow** on the body: specular top edge, bottom grounding, hairline
  border, tight contact shadow, mid lift, coloured ambient occlusion
- a **cursor-tracked spotlight**, 240px radial, following the pointer
- an **edge light** — 1px gradient border via `mask-composite: exclude`, brightest
  nearest the cursor
- a **specular sheen** that sweeps across on hover
- text lifts 1px, the arrow displaces 3px up-and-right, the badge shifts to accent

Everything eases on `cubic-bezier(0.16, 1, 0.3, 1)`. The press response and the
magnetic pull are springs rather than tweens — coming back from a press on a tween
always reads as rubbery, and once you've noticed it you can't stop noticing it.

## The part worth stealing

The pointer handler never touches React state. Each mousemove writes two CSS custom
properties straight to the node, batched into one `requestAnimationFrame`:

```tsx
target.current = { mx, my, x: nx * 14, y: ny * 8 };

if (frame.current === null) {
  frame.current = requestAnimationFrame(flush);
}
```

Route that through `useState` instead and you re-render the component on every
pointer event. You can feel it — under any load the light trails the cursor by a
frame or two, which is exactly the tell you're trying to avoid.

The other half of it: the magnetic pull and the press spring live on two *separate*
wrapper elements. Framer Motion writes to `transform`, the spotlight writes to CSS
variables, and if you put both on the same node they fight over it.

## Running it

```bash
npm install
npm run dev
```

Then open `localhost:3000` and hover both.

## Stack

Next.js 16, React 19, Tailwind v4, Framer Motion, Lucide. No component library —
the button is hand-written CSS in `app/globals.css` (everything under `TIER 2`,
prefixed `lux-`), and Tailwind only does layout.

`components/CraftedButton.tsx` is self-contained apart from that stylesheet, so
lifting it out is a copy of two files.

## License

MIT.
