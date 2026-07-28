import CraftedButton from "@/components/CraftedButton";
import PlainButton from "@/components/PlainButton";

function Spec({ items }: { items: string[] }) {
  return (
    <ul className="font-mono-ui mt-7 space-y-1.5 text-[11px] leading-relaxed text-zinc-600">
      {items.map((line) => (
        <li key={line} className="tracking-tight">
          {line}
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#09090B]">
      {/* grid, key light, film grain — three separate layers so the glow
          has something to sit on instead of flat black */}
      <div className="canvas-grid pointer-events-none absolute inset-0" />
      <div className="canvas-light pointer-events-none absolute inset-0" />
      <div className="canvas-noise pointer-events-none absolute inset-0" />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-8 py-24">
        <div className="mb-16 text-center">
          <p className="font-mono-ui text-[11px] uppercase tracking-[0.28em] text-zinc-600">
            Same brief · Same stack
          </p>
          <h1 className="mt-4 text-[28px] font-medium leading-tight tracking-[-0.03em] text-zinc-100 sm:text-[34px]">
            The gap isn&apos;t the code.
            <span className="text-zinc-500"> It&apos;s the craft.</span>
          </h1>
        </div>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <section className="panel flex flex-col items-center px-8 py-12">
            <span className="badge-basic">Prompted by a vibe coder ($99)</span>

            <div className="flex min-h-[180px] items-center justify-center">
              <PlainButton />
            </div>

            <Spec
              items={[
                "bg-indigo-600 · rounded-lg",
                "transition-all duration-200",
                "hover:scale-105 · active:scale-95",
                "1 layer · 0 lighting",
              ]}
            />
          </section>

          <section className="panel panel-lux flex flex-col items-center px-8 py-12">
            <span className="badge-lux">
              <span className="badge-dot" aria-hidden />
              Crafted with taste ($10,000)
            </span>

            <div className="flex min-h-[180px] items-center justify-center">
              <CraftedButton />
            </div>

            <Spec
              items={[
                "9 layers · glass + specular + aura",
                "cubic-bezier(0.16, 1, 0.3, 1)",
                "cursor-tracked spotlight & edge light",
                "magnetic pull · spring press response",
              ]}
            />
          </section>
        </div>

        <p className="font-mono-ui mt-14 text-[11px] tracking-[0.16em] text-zinc-700">
          HOVER BOTH. YOU ALREADY KNOW WHICH ONE YOU&apos;D PAY FOR.
        </p>
      </div>
    </main>
  );
}
