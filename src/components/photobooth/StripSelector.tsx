import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";

interface StripSelectorProps {
  selectedStrips: number;
  onSelect: (strips: number) => void;
}

export const StripSelector = ({ selectedStrips, onSelect }: StripSelectorProps) => {
  const options = [2, 4, 6];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Camera className="w-6 h-6 text-primary" />
        Choose Photo Strip
      </h2>
      <div className="grid grid-cols-3 gap-4">
        {options.map((strips) => (
          <Button
            key={strips}
            variant={selectedStrips === strips ? "default" : "outline"}
            onClick={() => onSelect(strips)}
            className="h-24 text-lg font-semibold transition-all hover:scale-105"
          >
            {strips} Photos
          </Button>
        ))}
      </div>
    </div>
  );
};
