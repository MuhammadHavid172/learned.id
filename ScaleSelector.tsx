import { cn } from "@/lib/utils";

interface ScaleSelectorProps {
  value: number | null;
  onChange: (value: number) => void;
}

const scaleLabels = [
  { value: 1, label: 'sangat rendah' },
  { value: 2, label: 'rendah' },
  { value: 3, label: 'sedang' },
  { value: 4, label: 'tinggi' },
  { value: 5, label: 'sangat tinggi' },
];

export function ScaleSelector({ value, onChange }: ScaleSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        {scaleLabels.map((scale) => (
          <button
            key={scale.value}
            onClick={() => onChange(scale.value)}
            className={cn(
              "scale-button",
              value === scale.value && "scale-button-active"
            )}
            aria-label={scale.label}
          >
            {scale.value}
          </button>
        ))}
      </div>
      
      <div className="flex justify-between w-full max-w-xs text-xs text-muted-foreground lowercase-text">
        <span>sangat rendah</span>
        <span>sangat tinggi</span>
      </div>
    </div>
  );
}
