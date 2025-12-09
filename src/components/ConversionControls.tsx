import { motion } from 'framer-motion';
import { Palette, Sliders, ImageIcon } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ProcessingSettings } from '@/hooks/useImageProcessor';

interface ConversionControlsProps {
  settings: ProcessingSettings;
  onSettingsChange: (settings: Partial<ProcessingSettings>) => void;
  disabled: boolean;
}

const formats = [
  { value: 'png', label: 'PNG', description: 'Lossless, supports transparency' },
  { value: 'jpeg', label: 'JPG', description: 'Smaller size, no transparency' },
  { value: 'webp', label: 'WebP', description: 'Modern format, great compression' },
  { value: 'gif', label: 'GIF', description: 'Supports animation' },
  { value: 'bmp', label: 'BMP', description: 'Uncompressed, large size' },
];

export function ConversionControls({
  settings,
  onSettingsChange,
  disabled,
}: ConversionControlsProps) {
  const showQualitySlider = ['jpeg', 'webp'].includes(settings.targetFormat);
  const showBackgroundColor = ['jpeg', 'bmp'].includes(settings.targetFormat);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-6"
    >
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-6">
        <ImageIcon className="w-5 h-5 text-primary" />
        Format Conversion
      </h2>

      <div className="space-y-6">
        {/* Format Selection */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Output Format</Label>
          <Select
            value={settings.targetFormat}
            onValueChange={(value) => onSettingsChange({ targetFormat: value })}
            disabled={disabled}
          >
            <SelectTrigger className="bg-background border-border">
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border z-50">
              {formats.map((format) => (
                <SelectItem key={format.value} value={format.value}>
                  <div className="flex flex-col">
                    <span className="font-medium">{format.label}</span>
                    <span className="text-xs text-muted-foreground">{format.description}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Quality Control */}
        {showQualitySlider && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Sliders className="w-4 h-4 text-primary" />
                Quality
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={1}
                  max={100}
                  value={settings.quality}
                  onChange={(e) =>
                    onSettingsChange({ quality: Math.min(100, Math.max(1, Number(e.target.value))) })
                  }
                  className="w-16 h-8 text-center bg-background border-border"
                  disabled={disabled}
                />
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            </div>
            <Slider
              value={[settings.quality]}
              onValueChange={([value]) => onSettingsChange({ quality: value })}
              min={1}
              max={100}
              step={1}
              disabled={disabled}
              className="py-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Smaller file</span>
              <span>Better quality</span>
            </div>
          </motion.div>
        )}

        {/* Background Color */}
        {showBackgroundColor && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2"
          >
            <Label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Palette className="w-4 h-4 text-primary" />
              Background Color
            </Label>
            <p className="text-xs text-muted-foreground mb-2">
              Used for transparent images
            </p>
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="color"
                  value={settings.backgroundColor}
                  onChange={(e) => onSettingsChange({ backgroundColor: e.target.value })}
                  className="w-12 h-10 rounded-lg cursor-pointer border-2 border-border"
                  disabled={disabled}
                />
              </div>
              <Input
                type="text"
                value={settings.backgroundColor}
                onChange={(e) => onSettingsChange({ backgroundColor: e.target.value })}
                className="flex-1 bg-background border-border font-mono"
                disabled={disabled}
              />
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
