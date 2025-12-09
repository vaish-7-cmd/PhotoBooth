import { Button } from "@/components/ui/button";
import { LayoutGrid } from "lucide-react";

export type LayoutType = "1x2" | "2x1" | "1x4" | "2x2" | "4x1" | "1x6" | "2x3" | "3x2" | "6x1";

interface LayoutSelectorProps {
  selectedLayout: LayoutType;
  onSelect: (layout: LayoutType) => void;
  stripCount: number;
}

const getLayoutOptions = (stripCount: number): { layout: LayoutType; label: string }[] => {
  if (stripCount === 2) {
    return [
      { layout: "1x2", label: "Vertical (1×2)" },
      { layout: "2x1", label: "Horizontal (2×1)" },
    ];
  }
  if (stripCount === 4) {
    return [
      { layout: "1x4", label: "Vertical (1×4)" },
      { layout: "2x2", label: "Grid (2×2)" },
      { layout: "4x1", label: "Horizontal (4×1)" },
    ];
  }
  if (stripCount === 6) {
    return [
      { layout: "1x6", label: "Vertical (1×6)" },
      { layout: "2x3", label: "Grid (2×3)" },
      { layout: "3x2", label: "Grid (3×2)" },
      { layout: "6x1", label: "Horizontal (6×1)" },
    ];
  }
  return [{ layout: "1x2", label: "Vertical (1×2)" }];
};

export const LayoutSelector = ({ selectedLayout, onSelect, stripCount }: LayoutSelectorProps) => {
  const options = getLayoutOptions(stripCount);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <LayoutGrid className="w-6 h-6 text-primary" />
        Strip Layout
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <Button
            key={option.layout}
            variant={selectedLayout === option.layout ? "default" : "outline"}
            onClick={() => onSelect(option.layout)}
            className="h-16 text-sm font-semibold transition-all hover:scale-105"
          >
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
};
