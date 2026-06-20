interface GPABarProps {
  sgpa?: number;
  maxGPA: number;
}

export default function GPABar({ sgpa = 0, maxGPA }: GPABarProps) {
  const width = Math.min(100, Math.max(0, (sgpa / maxGPA) * 100));

  return (
    <section className="mt-5">
      <div className="h-px bg-border">
        <div
          className="h-px bg-white transition-all duration-500"
          style={{ width: `${width.toFixed(1)}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
        <span>0</span>
        <span>{maxGPA.toFixed(1)}</span>
      </div>
    </section>
  );
}
