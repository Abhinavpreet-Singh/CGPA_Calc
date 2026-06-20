interface InsightBoxProps {
  text?: string;
  analysis?: string[];
}

export default function InsightBox({ text, analysis = [] }: InsightBoxProps) {
  return (
    <section className="mt-4 border border-border bg-surface p-4">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest2 text-sub">
        Analysis
      </p>
      <p className="text-sm leading-5 text-zinc-300">
        {text ?? "Add subjects, credits, and grades to calculate your GPA."}
      </p>
      {analysis.length > 0 ? (
        <div className="mt-3 grid gap-1.5 border-t border-border pt-3 text-xs leading-5 text-sub">
          {analysis.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ) : null}
    </section>
  );
}
