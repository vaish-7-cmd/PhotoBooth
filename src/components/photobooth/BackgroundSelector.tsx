import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Palette, Upload, X } from "lucide-react";
import { toast } from "sonner";

interface BackgroundSelectorProps {
  backgroundColor: string;
  backgroundImage: string | null;
  onColorChange: (color: string) => void;
  onImageChange: (image: string | null) => void;
}

export const BackgroundSelector = ({
  backgroundColor,
  backgroundImage,
  onColorChange,
  onImageChange,
}: BackgroundSelectorProps) => {
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        onImageChange(event.target?.result as string);
        toast.success("Background image uploaded!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    onImageChange(null);
    toast.success("Background image removed");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Palette className="w-6 h-6 text-primary" />
        Background
      </h2>
      
      <div className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="bgColor" className="text-sm font-medium">
            Background Color
          </Label>
          <div className="flex gap-2">
            <Input
              id="bgColor"
              type="color"
              value={backgroundColor}
              onChange={(e) => onColorChange(e.target.value)}
              className="h-10 w-20 cursor-pointer"
            />
            <Input
              type="text"
              value={backgroundColor}
              onChange={(e) => onColorChange(e.target.value)}
              className="flex-1"
              placeholder="#ffffff"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bgImage" className="text-sm font-medium">
            Background Image
          </Label>
          {backgroundImage ? (
            <div className="space-y-2">
              <div className="relative w-full h-24 rounded-lg overflow-hidden border-2 border-border">
                <img
                  src={backgroundImage}
                  alt="Background preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                onClick={handleRemoveImage}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <X className="w-4 h-4 mr-2" />
                Remove Image
              </Button>
            </div>
          ) : (
            <div className="relative">
              <Input
                id="bgImage"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="cursor-pointer"
              />
              <Upload className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
