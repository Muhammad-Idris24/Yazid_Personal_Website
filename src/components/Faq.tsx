export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details key={f.question} className="faq-item group overflow-hidden rounded-xl bg-white/70 ring-1 ring-ink/10" open={i === 0}>
          <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4 text-base font-semibold">
            {f.question}
            <span aria-hidden className="faq-icon grid size-6 shrink-0 place-items-center text-base leading-none">
              +
            </span>
          </summary>
          <p className="px-5 pb-5 text-ink/80">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
