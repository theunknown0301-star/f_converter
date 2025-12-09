import { motion } from 'framer-motion';
import { Maximize2, Lock, Unlock, Zap, Sparkles, Star } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ProcessingSettings, ImageInfo } from '@/hooks/useImageProcessor';

interface ResizeControlsProps {
  settings: ProcessingSettings;
  originalImage: ImageInfo | null;
  onSettingsChange: (settings: Partial<ProcessingSettings>) => void;
  disabled: boolean;
}

const presets = [
  { label: 'Small (640×480)', width: 640, height: 480 },
  { label: 'Medium (1024×768)', width: 1024, height: 768 },
  { label: 'Large (1920×1080)', width: 1920, height: 1080 },
  { label: 'OG Image (1200×630)', width: 1200, height: 630 },
  { label: 'Instagram (1080×1080)', width: 1080, height: 1080 },
];

const percentages = [25, 50, 75, 100, 150, 200];

export function ResizeControls({
  settings,
  originalImage,
  onSettingsChange,
  disabled,
}: ResizeControlsProps) {
  const handlePresetClick = (width: number, height: number) => {
    onSettingsChange({
      resizeMode: 'preset',
      width,
      height,
      maintainAspectRatio: false,
    });
  };

  const handlePercentageClick = (percentage: number) => {
    if (originalImage) {
      onSettingsChange({
        resizeMode: 'percentage',
        percentage,
        width: Math.round(originalImage.width * (percentage / 100)),
        height: Math.round(originalImage.height * (percentage / 100)),
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass rounded-xl p-6"
    >
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-6">
        <Maximize2 className="w-5 h-5 text-primary" />
        Resize Options
      </h2>

      <div className="space-y-6">
        {/* Resize Mode Selector */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Resize Mode</Label>
          <Select
            value={settings.resizeMode}
            onValueChange={(value: 'custom' | 'percentage' | 'preset') =>
              onSettingsChange({ resizeMode: value })
            }
            disabled={disabled}
          >
            <SelectTrigger className="bg-background border-border">
              <SelectValue placeholder="Select mode" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border z-50">
              <SelectItem value="custom">Custom Dimensions</SelectItem>
              <SelectItem value="percentage">Percentage Scale</SelectItem>
              <SelectItem value="preset">Preset Sizes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Custom Dimensions */}
        {settings.resizeMode === 'custom' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Width (px)</Label>
                <Input
                  type="number"
                  min={50}
                  max={5000}
                  value={settings.width}
                  onChange={(e) => onSettingsChange({ width: Number(e.target.value) })}
                  className="bg-background border-border"
                  disabled={disabled}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Height (px)</Label>
                <Input
                  type="number"
                  min={50}
                  max={5000}
                  value={settings.height}
                  onChange={(e) => onSettingsChange({ height: Number(e.target.value) })}
                  className="bg-background border-border"
                  disabled={disabled}
                />
              </div>
            </div>

            {/* Aspect Ratio Toggle */}
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-2">
                {settings.maintainAspectRatio ? (
                  <Lock className="w-4 h-4 text-primary" />
                ) : (
                  <Unlock className="w-4 h-4 text-muted-foreground" />
                )}
                <Label className="text-sm text-foreground cursor-pointer">
                  Lock aspect ratio
                </Label>
              </div>
              <Switch
                checked={settings.maintainAspectRatio}
                onCheckedChange={(checked) => onSettingsChange({ maintainAspectRatio: checked })}
                disabled={disabled}
              />
            </div>
          </motion.div>
        )}

        {/* Percentage Scale */}
        {settings.resizeMode === 'percentage' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <div className="grid grid-cols-3 gap-2">
              {percentages.map((p) => (
                <Button
                  key={p}
                  variant={settings.percentage === p ? 'default' : 'secondary'}
                  size="sm"
                  onClick={() => handlePercentageClick(p)}
                  disabled={disabled}
                  className="transition-all"
                >
                  {p}%
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                max={500}
                value={settings.percentage}
                onChange={(e) => handlePercentageClick(Number(e.target.value))}
                className="bg-background border-border"
                disabled={disabled}
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </motion.div>
        )}

        {/* Preset Sizes */}
        {settings.resizeMode === 'preset' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2"
          >
            {presets.map((preset) => (
              <Button
                key={preset.label}
                variant={
                  settings.width === preset.width && settings.height === preset.height
                    ? 'default'
                    : 'secondary'
                }
                size="sm"
                onClick={() => handlePresetClick(preset.width, preset.height)}
                disabled={disabled}
                className="w-full justify-start transition-all"
              >
                {preset.label}
              </Button>
            ))}
          </motion.div>
        )}

        {/* Resize Method */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Quality Method</Label>
          <Select
            value={settings.resizeMethod}
            onValueChange={(value: 'fast' | 'quality' | 'high') =>
              onSettingsChange({ resizeMethod: value })
            }
            disabled={disabled}
          >
            <SelectTrigger className="bg-background border-border">
              <SelectValue placeholder="Select method" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border z-50">
              <SelectItem value="fast">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>Fast</span>
                </div>
              </SelectItem>
              <SelectItem value="quality">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Quality</span>
                </div>
              </SelectItem>
              <SelectItem value="high">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  <span>High Quality</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </motion.div>
  );
}
