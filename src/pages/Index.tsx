import { useState } from "react";
import { StripSelector } from "@/components/photobooth/StripSelector";
import { FilterSelector, FilterType } from "@/components/photobooth/FilterSelector";
import { TemplateSelector, TemplateType } from "@/components/photobooth/TemplateSelector";
import { LayoutSelector, LayoutType } from "@/components/photobooth/LayoutSelector";
import { CameraCapture } from "@/components/photobooth/CameraCapture";
import { PhotoStrip, PlacedSticker } from "@/components/photobooth/PhotoStrip";
import { StickerSelector, Sticker } from "@/components/photobooth/StickerSelector";
import { BackgroundSelector } from "@/components/photobooth/BackgroundSelector";
import { TextOverlaySelector, TextOverlay } from "@/components/photobooth/TextOverlaySelector";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export interface PlacedText extends TextOverlay {
  x: number;
  y: number;
}

const Index = () => {
  const [stripCount, setStripCount] = useState(4);
  const [filter, setFilter] = useState<FilterType>("none");
  const [template, setTemplate] = useState<TemplateType>("classic");
  const [layout, setLayout] = useState<LayoutType>("1x4");
  const [photos, setPhotos] = useState<Array<{ image: string; filter: FilterType }>>([]);
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [photoSpacing, setPhotoSpacing] = useState(24);
  const [cardStyleEnabled, setCardStyleEnabled] = useState(true);
  const [textOverlays, setTextOverlays] = useState<PlacedText[]>([]);

  const handleStripCountChange = (count: number) => {
    setStripCount(count);
    // Set default layout based on strip count
    if (count === 2) setLayout("1x2");
    if (count === 4) setLayout("1x4");
    if (count === 6) setLayout("1x6");
  };

  const handlePhotoCapture = (imageData: string) => {
    if (photos.length < stripCount) {
      setPhotos([...photos, { image: imageData, filter }]);
    }
  };

  const handleReset = () => {
    setPhotos([]);
    setStickers([]);
    setTextOverlays([]);
  };

  const handleStickerSelect = (sticker: Sticker) => {
    const newSticker: PlacedSticker = {
      id: `${sticker.id}-${Date.now()}`,
      emoji: sticker.emoji,
      x: 50,
      y: 50,
    };
    setStickers([...stickers, newSticker]);
  };

  const handleStickerUpdate = (updatedStickers: PlacedSticker[]) => {
    setStickers(updatedStickers);
  };

  const handleTextAdd = (text: TextOverlay) => {
    const newText: PlacedText = {
      ...text,
      x: 50,
      y: 50,
    };
    setTextOverlays([...textOverlays, newText]);
  };

  const handleTextUpdate = (updatedTexts: PlacedText[]) => {
    setTextOverlays(updatedTexts);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">
            📸 PhotoBooth Studio
          </h1>
          <p className="text-lg text-muted-foreground">
            Create amazing photo strips with filters and custom templates
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <StripSelector selectedStrips={stripCount} onSelect={handleStripCountChange} />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <LayoutSelector selectedLayout={layout} onSelect={setLayout} stripCount={stripCount} />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold text-foreground mb-4">Layout Style</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="spacing-slider" className="text-sm font-medium">
                    Photo Spacing: {photoSpacing}px
                  </Label>
                  <Slider
                    id="spacing-slider"
                    min={4}
                    max={48}
                    step={4}
                    value={[photoSpacing]}
                    onValueChange={(value) => setPhotoSpacing(value[0])}
                    className="w-full"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="card-style" className="text-sm font-medium">
                    Card Style (Rounded & Shadow)
                  </Label>
                  <Switch
                    id="card-style"
                    checked={cardStyleEnabled}
                    onCheckedChange={setCardStyleEnabled}
                  />
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <FilterSelector selectedFilter={filter} onSelect={setFilter} />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <TemplateSelector selectedTemplate={template} onSelect={setTemplate} />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <BackgroundSelector
                backgroundColor={backgroundColor}
                backgroundImage={backgroundImage}
                onColorChange={setBackgroundColor}
                onImageChange={setBackgroundImage}
              />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <StickerSelector onStickerSelect={handleStickerSelect} />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <TextOverlaySelector onTextAdd={handleTextAdd} />
            </div>

            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-foreground mb-4">Capture Photos</h2>
              <CameraCapture
                onCapture={handlePhotoCapture}
                totalPhotos={stripCount}
                currentPhotoCount={photos.length}
              />
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl shadow-lg">
            <PhotoStrip
              photos={photos}
              filter={filter}
              template={template}
              stripCount={stripCount}
              layout={layout}
              stickers={stickers}
              onStickersUpdate={handleStickerUpdate}
              textOverlays={textOverlays}
              onTextUpdate={handleTextUpdate}
              onReset={handleReset}
              backgroundColor={backgroundColor}
              backgroundImage={backgroundImage}
              photoSpacing={photoSpacing}
              cardStyleEnabled={cardStyleEnabled}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
