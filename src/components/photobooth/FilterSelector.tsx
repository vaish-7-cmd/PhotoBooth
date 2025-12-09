import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export type FilterType = "none" | "grayscale" | "sepia" | "vintage" | "vibrant" | "cool" | "warm" | "noir" | "sunset" | "ocean" | "dreamy" | "neon" | "retro";

interface FilterSelectorProps {
  selectedFilter: FilterType;
  onSelect: (filter: FilterType) => void;
}

export const FilterSelector = ({ selectedFilter, onSelect }: FilterSelectorProps) => {
  const filters: { name: string; value: FilterType }[] = [
    { name: "None", value: "none" },
    { name: "Grayscale", value: "grayscale" },
    { name: "Sepia", value: "sepia" },
    { name: "Vintage", value: "vintage" },
    { name: "Vibrant", value: "vibrant" },
    { name: "Cool", value: "cool" },
    { name: "Warm", value: "warm" },
    { name: "Noir", value: "noir" },
    { name: "Sunset", value: "sunset" },
    { name: "Ocean", value: "ocean" },
    { name: "Dreamy", value: "dreamy" },
    { name: "Neon", value: "neon" },
    { name: "Retro", value: "retro" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-secondary" />
        Choose Filter
      </h2>
      <div className="grid grid-cols-4 gap-3">
        {filters.map((filter) => (
          <Button
            key={filter.value}
            variant={selectedFilter === filter.value ? "default" : "outline"}
            onClick={() => onSelect(filter.value)}
            className="transition-all hover:scale-105"
          >
            {filter.name}
          </Button>
        ))}
      </div>
    </div>
  );
};
