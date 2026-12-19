import { LANDING } from "@/lib/constants";

export default function LandingIntro() {
  return (
    <div className="mx-auto mb-8 w-full max-w-[720px] text-center">
      <span aria-hidden="true" className="stamp inline-flex h-14 w-14 items-center justify-center font-display text-2xl font-bold">?</span>
      <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted">{LANDING.name}</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink">{LANDING.hero}</h1>
      <p className="mt-3 text-sm text-muted">{LANDING.description}</p>
      <h2 className="mt-8 font-display text-xl font-semibold text-ink">{LANDING.cardsTitle}</h2>
      <ol className="mt-3 grid gap-3 text-left sm:grid-cols-3">
        {LANDING.cards.map((card) => (
          <li key={card.title} className="rounded-xl border-2 border-line bg-card p-4">
            <h3 className="font-semibold text-ink">{card.title}</h3>
            <p className="mt-1 text-sm text-muted">{card.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
