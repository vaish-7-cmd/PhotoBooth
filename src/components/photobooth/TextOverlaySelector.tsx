import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Type } from "lucide-react";

export interface TextOverlay {
  id: string;
  text: string;
  font: string;
  size: number;
  color: string;
}

interface TextOverlaySelectorProps {
  onTextAdd: (text: TextOverlay) => void;
}

const fonts = [
  { name: "Roboto", value: "font-roboto" },
  { name: "Open Sans", value: "font-open-sans" },
  { name: "Playfair Display", value: "font-playfair" },
  { name: "Pacifico", value: "font-pacifico" },
  { name: "Bebas Neue", value: "font-bebas" },
  { name: "Satisfy", value: "font-satisfy" },
];

export const TextOverlaySelector = ({ onTextAdd }: TextOverlaySelectorProps) => {
  const [text, setText] = useState("");
  const [selectedFont, setSelectedFont] = useState("font-roboto");
  const [fontSize, setFontSize] = useState(32);
  const [textColor, setTextColor] = useState("#ffffff");

  const handleAddText = () => {
    if (!text.trim()) return;

    const newText: TextOverlay = {
      id: `text-${Date.now()}`,
      text: text.trim(),
      font: selectedFont,
      size: fontSize,
      color: textColor,
    };

    onTextAdd(newText);
    setText("");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Type className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Add Text Overlay</h2>
      </div>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="text-input">Text</Label>
          <Input
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your text..."
            maxLength={50}
            onKeyPress={(e) => e.key === "Enter" && handleAddText()}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="font-select">Font</Label>
          <Select value={selectedFont} onValueChange={setSelectedFont}>
            <SelectTrigger id="font-select">
              <SelectValue placeholder="Select a font" />
            </SelectTrigger>
            <SelectContent>
              {fonts.map((font) => (
                <SelectItem key={font.value} value={font.value} className={font.value}>
                  {font.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="size-slider">Size: {fontSize}px</Label>
          <Slider
            id="size-slider"
            min={16}
            max={72}
            step={4}
            value={[fontSize]}
            onValueChange={(value) => setFontSize(value[0])}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="color-picker">Color</Label>
          <div className="flex gap-2 items-center">
            <Input
              id="color-picker"
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-20 h-10 cursor-pointer"
            />
            <span className="text-sm text-muted-foreground">{textColor}</span>
          </div>
        </div>

        <div className="p-4 bg-muted rounded-lg flex items-center justify-center min-h-[80px]">
          <span
            className={`${selectedFont} transition-all`}
            style={{
              fontSize: `${fontSize}px`,
              color: textColor,
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            {text || "Preview text"}
          </span>
        </div>

        <Button
          onClick={handleAddText}
          className="w-full"
          size="lg"
          disabled={!text.trim()}
        >
          <Type className="w-5 h-5 mr-2" />
          Add Text to Strip
        </Button>
      </div>
    </div>
  );
};
