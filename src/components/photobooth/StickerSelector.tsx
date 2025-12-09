import { Button } from "@/components/ui/button";

export interface Sticker {
  id: string;
  emoji: string;
  name: string;
}

interface StickerSelectorProps {
  onStickerSelect: (sticker: Sticker) => void;
}

const availableStickers: Sticker[] = [
  // Classic stickers
  { id: "heart", emoji: "❤️", name: "Heart" },
  { id: "star", emoji: "⭐", name: "Star" },
  { id: "sparkles", emoji: "✨", name: "Sparkles" },
  { id: "fire", emoji: "🔥", name: "Fire" },
  { id: "rainbow", emoji: "🌈", name: "Rainbow" },
  
  // Faces
  { id: "sunglasses", emoji: "😎", name: "Cool" },
  { id: "smile", emoji: "😊", name: "Smile" },
  { id: "laugh", emoji: "😂", name: "Laugh" },
  { id: "kiss", emoji: "😘", name: "Kiss" },
  
  // Bows & Accessories
  { id: "bow", emoji: "🎀", name: "Bow" },
  { id: "ribbon", emoji: "🎗️", name: "Ribbon" },
  { id: "crown", emoji: "👑", name: "Crown" },
  { id: "glasses", emoji: "👓", name: "Glasses" },
  
  // Bubbles & Circles
  { id: "bubble1", emoji: "💭", name: "Thought Bubble" },
  { id: "bubble2", emoji: "💬", name: "Speech Bubble" },
  { id: "soap-bubble", emoji: "🫧", name: "Bubbles" },
  { id: "balloon", emoji: "🎈", name: "Balloon" },
  
  // Fish & Sea creatures
  { id: "fish", emoji: "🐟", name: "Fish" },
  { id: "tropical-fish", emoji: "🐠", name: "Tropical Fish" },
  { id: "blowfish", emoji: "🐡", name: "Blowfish" },
  { id: "dolphin", emoji: "🐬", name: "Dolphin" },
  { id: "whale", emoji: "🐳", name: "Whale" },
  { id: "octopus", emoji: "🐙", name: "Octopus" },
  
  // Cute items
  { id: "flower", emoji: "🌸", name: "Flower" },
  { id: "sunflower", emoji: "🌻", name: "Sunflower" },
  { id: "cherry", emoji: "🍒", name: "Cherry" },
  { id: "strawberry", emoji: "🍓", name: "Strawberry" },
  { id: "cake", emoji: "🍰", name: "Cake" },
  { id: "cupcake", emoji: "🧁", name: "Cupcake" },
  { id: "ice-cream", emoji: "🍦", name: "Ice Cream" },
  { id: "doughnut", emoji: "🍩", name: "Doughnut" },
  
  // Doodles & Symbols
  { id: "music", emoji: "🎵", name: "Music Note" },
  { id: "peace", emoji: "✌️", name: "Peace" },
  { id: "check", emoji: "✅", name: "Check" },
  { id: "zigzag", emoji: "⚡", name: "Lightning" },
  { id: "swirl", emoji: "🌀", name: "Swirl" },
  { id: "cloud", emoji: "☁️", name: "Cloud" },
  { id: "sun", emoji: "☀️", name: "Sun" },
  { id: "moon", emoji: "🌙", name: "Moon" },
  
  // Party & Fun
  { id: "party", emoji: "🎉", name: "Party" },
  { id: "confetti", emoji: "🎊", name: "Confetti" },
  { id: "camera", emoji: "📷", name: "Camera" },
];

export const StickerSelector = ({ onStickerSelect }: StickerSelectorProps) => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Add Stickers</h2>
      <p className="text-sm text-muted-foreground">Click a sticker to add it to your photo strip</p>
      <div className="grid grid-cols-6 gap-2 max-h-[400px] overflow-y-auto pr-2">
        {availableStickers.map((sticker) => (
          <Button
            key={sticker.id}
            variant="outline"
            className="h-14 text-2xl hover:scale-110 transition-transform"
            onClick={() => onStickerSelect(sticker)}
            title={sticker.name}
          >
            {sticker.emoji}
          </Button>
        ))}
      </div>
    </div>
  );
};
