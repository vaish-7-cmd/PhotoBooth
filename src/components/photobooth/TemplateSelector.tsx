import { Button } from "@/components/ui/button";
import { Layout } from "lucide-react";

export type TemplateType = "classic" | "modern" | "polaroid" | "filmstrip" | "vintage" | "neon" | "minimal" | "retro";

interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onSelect: (template: TemplateType) => void;
}

export const TemplateSelector = ({ selectedTemplate, onSelect }: TemplateSelectorProps) => {
  const templates: { name: string; value: TemplateType }[] = [
    { name: "Classic", value: "classic" },
    { name: "Modern", value: "modern" },
    { name: "Polaroid", value: "polaroid" },
    { name: "Filmstrip", value: "filmstrip" },
    { name: "Vintage", value: "vintage" },
    { name: "Neon", value: "neon" },
    { name: "Minimal", value: "minimal" },
    { name: "Retro", value: "retro" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Layout className="w-6 h-6 text-accent" />
        Choose Template
      </h2>
      <div className="grid grid-cols-4 gap-3">
        {templates.map((template) => (
          <Button
            key={template.value}
            variant={selectedTemplate === template.value ? "default" : "outline"}
            onClick={() => onSelect(template.value)}
            className="transition-all hover:scale-105"
          >
            {template.name}
          </Button>
        ))}
      </div>
    </div>
  );
};
