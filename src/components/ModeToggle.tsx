import type { GradeScale } from "@/types";

interface ModeToggleProps {
  value: GradeScale;
  onChange: (value: GradeScale) => void;
}

const options: { label: string; value: GradeScale }[] = [
  { label: "10 PT", value: "10" },
  { label: "4 PT", value: "4" },
];

export default function ModeToggle({ value, onChange }: ModeToggleProps) {
  return (
    <div className="flex rounded-full border border-border bg-surface p-1">
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-full px-4 py-2 text-[10px] font-semibold tracking-widest2 transition-colors ${
              isActive ? "bg-white text-black" : "text-sub hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
