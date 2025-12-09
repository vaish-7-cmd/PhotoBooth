import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Trash2, Undo } from "lucide-react";
import { FilterType } from "./FilterSelector";
import { TemplateType } from "./TemplateSelector";
import { LayoutType } from "./LayoutSelector";
import { PlacedText } from "@/pages/Index";
import { toast } from "sonner";

export interface PlacedSticker {
  id: string;
  emoji: string;
  x: number;
  y: number;
}

interface PhotoStripProps {
  photos: Array<{ image: string; filter: FilterType }>;
  filter: FilterType;
  template: TemplateType;
  stripCount: number;
  layout: LayoutType;
  stickers: PlacedSticker[];
  onStickersUpdate: (stickers: PlacedSticker[]) => void;
  textOverlays: PlacedText[];
  onTextUpdate: (texts: PlacedText[]) => void;
  onReset: () => void;
  backgroundColor?: string;
  backgroundImage?: string | null;
  photoSpacing?: number;
  cardStyleEnabled?: boolean;
}

const getFilterStyle = (filter: FilterType): string => {
  const filters = {
    none: "",
    grayscale: "grayscale(100%)",
    sepia: "sepia(100%)",
    vintage: "sepia(50%) contrast(120%) brightness(90%)",
    vibrant: "saturate(150%) contrast(110%)",
    cool: "saturate(120%) hue-rotate(180deg)",
    warm: "saturate(120%) hue-rotate(340deg)",
    noir: "grayscale(100%) contrast(150%) brightness(90%)",
    sunset: "saturate(130%) hue-rotate(330deg) brightness(105%)",
    ocean: "saturate(140%) hue-rotate(200deg) brightness(95%)",
    dreamy: "saturate(80%) brightness(110%) contrast(90%) blur(0.5px)",
    neon: "saturate(200%) contrast(120%) brightness(110%)",
    retro: "sepia(40%) saturate(120%) contrast(110%) hue-rotate(350deg)",
  };
  return filters[filter];
};

const getLayoutGrid = (layout: LayoutType): { columns: number; rows: number } => {
  const layouts: Record<LayoutType, { columns: number; rows: number }> = {
    "1x2": { columns: 1, rows: 2 },
    "2x1": { columns: 2, rows: 1 },
    "1x4": { columns: 1, rows: 4 },
    "2x2": { columns: 2, rows: 2 },
    "4x1": { columns: 4, rows: 1 },
    "1x6": { columns: 1, rows: 6 },
    "2x3": { columns: 2, rows: 3 },
    "3x2": { columns: 3, rows: 2 },
    "6x1": { columns: 6, rows: 1 },
  };
  return layouts[layout];
};

const getTemplateBorder = (template: TemplateType): string => {
  const borders = {
    classic: "border-8 border-white",
    modern: "border-4 border-primary",
    polaroid: "border-8 border-white shadow-xl",
    filmstrip: "border-y-8 border-x-4 border-black",
    vintage: "border-[12px] border-[#8b7355] shadow-2xl",
    neon: "border-4 border-pink-500 shadow-lg shadow-pink-500/50",
    minimal: "border-2 border-gray-300",
    retro: "border-6 border-orange-400 shadow-xl",
  };
  return borders[template];
};

// Helper to bake CSS filter into image for exporting
const applyFilterToImage = (src: string, filterCss: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas context not available"));
      ctx.filter = filterCss || "none";
      ctx.drawImage(img, 0, 0, img.width, img.height);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = (e) => reject(e);
    img.src = src;
  });
};

export const PhotoStrip = ({ photos, filter, template, stripCount, layout, stickers, onStickersUpdate, textOverlays, onTextUpdate, onReset, backgroundColor = "#ffffff", backgroundImage = null, photoSpacing = 24, cardStyleEnabled = true }: PhotoStripProps) => {
  const stripRef = useRef<HTMLDivElement>(null);
  const [draggedSticker, setDraggedSticker] = useState<string | null>(null);
  const [draggedText, setDraggedText] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleDownload = async () => {
    if (!stripRef.current) return;

    // Find images within the strip and bake their CSS filters into the pixels
    const images = Array.from(stripRef.current.querySelectorAll("img")) as HTMLImageElement[];
    const originals = images.map((img) => ({ src: img.src, filter: img.style.filter }));

    try {
      // Generate filtered data URLs and swap them into the DOM temporarily
      const baked = await Promise.all(
        originals.map(async ({ src, filter }) => (filter ? await applyFilterToImage(src, filter) : src))
      );
      images.forEach((img, i) => {
        img.src = baked[i];
        img.style.filter = ""; // remove CSS filter since it's baked in
      });

      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(stripRef.current, {
        backgroundColor: template === "polaroid" ? "#f0f0f0" : "#ffffff",
        scale: 2,
      });

      const link = document.createElement("a");
      link.download = `photobooth-strip-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      toast.success("Photo strip downloaded!");
    } catch (error) {
      console.error("Error downloading:", error);
      toast.error("Failed to download photo strip");
    } finally {
      // Restore original image sources and CSS filters
      images.forEach((img, i) => {
        img.src = originals[i].src;
        img.style.filter = originals[i].filter;
      });
    }
  };

  const handleStickerMouseDown = (e: React.MouseEvent, stickerId: string) => {
    e.preventDefault();
    const sticker = stickers.find((s) => s.id === stickerId);
    if (!sticker) return;
    
    setDraggedSticker(stickerId);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleStickerMouseMove = (e: React.MouseEvent) => {
    if (!stripRef.current) return;
    
    const stripRect = stripRef.current.getBoundingClientRect();
    const x = ((e.clientX - stripRect.left - dragOffset.x) / stripRect.width) * 100;
    const y = ((e.clientY - stripRect.top - dragOffset.y) / stripRect.height) * 100;
    
    if (draggedSticker) {
      const updatedStickers = stickers.map((s) =>
        s.id === draggedSticker
          ? { ...s, x: Math.max(0, Math.min(95, x)), y: Math.max(0, Math.min(95, y)) }
          : s
      );
      onStickersUpdate(updatedStickers);
    }

    if (draggedText) {
      const updatedTexts = textOverlays.map((t) =>
        t.id === draggedText
          ? { ...t, x: Math.max(0, Math.min(90, x)), y: Math.max(0, Math.min(90, y)) }
          : t
      );
      onTextUpdate(updatedTexts);
    }
  };

  const handleStickerMouseUp = () => {
    setDraggedSticker(null);
    setDraggedText(null);
  };

  const handleRemoveSticker = (stickerId: string) => {
    onStickersUpdate(stickers.filter((s) => s.id !== stickerId));
  };

  const handleUndoLastSticker = () => {
    if (stickers.length === 0 && textOverlays.length === 0) return;
    
    if (textOverlays.length > 0) {
      const newTexts = textOverlays.slice(0, -1);
      onTextUpdate(newTexts);
      toast.success("Last text removed");
    } else {
      const newStickers = stickers.slice(0, -1);
      onStickersUpdate(newStickers);
      toast.success("Last sticker removed");
    }
  };

  const handleTextMouseDown = (e: React.MouseEvent, textId: string) => {
    e.preventDefault();
    const text = textOverlays.find((t) => t.id === textId);
    if (!text) return;
    
    setDraggedText(textId);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleRemoveText = (textId: string) => {
    onTextUpdate(textOverlays.filter((t) => t.id !== textId));
  };

  const { columns, rows } = getLayoutGrid(layout);
  
  // Determine if layout is primarily horizontal
  const isHorizontal = columns > rows;
  const photoSize = isHorizontal ? "w-48 h-60" : "w-64";
  const aspectRatio = isHorizontal ? "aspect-[3/4]" : "aspect-[4/5]";
  const gapSize = isHorizontal ? photoSpacing : 4;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Your Photo Strip</h2>
      
      {photos.length === 0 && (
        <p className="text-muted-foreground text-center">
          Start capturing or uploading photos to create your strip!
        </p>
      )}
      
      <div 
        ref={stripRef}
        className={`p-6 rounded-lg inline-block ${template === "polaroid" ? "bg-gray-100" : ""} relative`}
        style={{
          backgroundColor: backgroundImage ? "transparent" : backgroundColor,
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        onMouseMove={handleStickerMouseMove}
        onMouseUp={handleStickerMouseUp}
        onMouseLeave={handleStickerMouseUp}
      >
        <div 
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            gap: `${gapSize}px`,
          }}
        >
          {Array.from({ length: stripCount }).map((_, index) => (
            <div
              key={index}
              className={`${aspectRatio} ${photoSize} overflow-hidden ${getTemplateBorder(template)} ${isHorizontal && cardStyleEnabled ? "rounded-xl shadow-md ring-1 ring-border" : ""} bg-background flex items-center justify-center`}
            >
              {photos[index] ? (
                <img
                  src={photos[index].image}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover"
                  style={{ filter: getFilterStyle(photos[index].filter) }}
                />
              ) : (
                <span className="text-muted-foreground text-sm">Photo {index + 1}</span>
              )}
            </div>
          ))}
        </div>
        
        {/* Render stickers */}
        {stickers.map((sticker) => (
          <div
            key={sticker.id}
            className="absolute cursor-move select-none hover:scale-110 transition-transform"
            style={{
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              fontSize: "3rem",
            }}
            onMouseDown={(e) => handleStickerMouseDown(e, sticker.id)}
            onDoubleClick={() => handleRemoveSticker(sticker.id)}
            title="Drag to move, double-click to remove"
          >
            {sticker.emoji}
          </div>
        ))}

        {/* Render text overlays */}
        {textOverlays.map((text) => (
          <div
            key={text.id}
            className={`absolute cursor-move select-none hover:scale-105 transition-transform ${text.font}`}
            style={{
              left: `${text.x}%`,
              top: `${text.y}%`,
              fontSize: `${text.size}px`,
              color: text.color,
              textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
              fontWeight: "700",
            }}
            onMouseDown={(e) => handleTextMouseDown(e, text.id)}
            onDoubleClick={() => handleRemoveText(text.id)}
            title="Drag to move, double-click to remove"
          >
            {text.text}
          </div>
        ))}
      </div>
      
      {(stickers.length > 0 || textOverlays.length > 0) && (
        <p className="text-xs text-muted-foreground text-center mt-2">
          💡 Drag stickers/text to reposition, double-click to remove
        </p>
      )}

      <div className="flex gap-3">
        <Button 
          onClick={handleDownload} 
          size="lg" 
          className="flex-1"
          disabled={photos.length === 0}
        >
          <Download className="w-5 h-5 mr-2" />
          Download Strip
        </Button>
        <Button 
          onClick={handleUndoLastSticker} 
          variant="outline" 
          size="lg"
          disabled={stickers.length === 0 && textOverlays.length === 0}
        >
          <Undo className="w-5 h-5 mr-2" />
          Undo Last
        </Button>
        <Button 
          onClick={onReset} 
          variant="outline" 
          size="lg"
          disabled={photos.length === 0}
        >
          <Trash2 className="w-5 h-5 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
};
