import type { GPAResult, GradeScale } from "@/types";

interface MetricGridProps {
  result: GPAResult | null;
  scale: GradeScale;
}

export default function MetricGrid({ result, scale }: MetricGridProps) {
  const metrics = [
    {
      label: scale === "10" ? "CGPA" : "GPA",
      value: result ? result.sgpa.toFixed(2) : "--",
      className: "text-white",
    },
    {
      label: "Out of",
      value: scale === "10" ? "10.0" : "4.0",
      className: "text-white",
    },
    {
      label: "Grade",
      value: result?.letter ?? "--",
      className: result?.status === "backlog" ? "text-red-300" : "text-white",
    },
    {
      label: "Credits",
      value: result ? `${result.totalCredits}` : "0",
      className: "text-white",
      sub: result?.backlogs ? `${result.backlogs} backlog` : "clean",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-2 md:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="border border-border bg-surface p-3 md:p-4"
        >
          <p className="mb-3 font-mono text-[10px] uppercase tracking-widest2 text-sub">
            {metric.label}
          </p>
          <div className="flex items-end justify-between gap-2">
            <p className={`text-xl font-black tabular-nums ${metric.className}`}>
              {metric.value}
            </p>
            {metric.sub ? (
              <span className="pb-1 font-mono text-[10px] uppercase text-muted">
                {metric.sub}
              </span>
            ) : null}
          </div>
        </div>
      ))}
    </section>
  );
}
