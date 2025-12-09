import { useState, useCallback } from 'react';

export interface ImageInfo {
  file: File;
  name: string;
  size: number;
  format: string;
  width: number;
  height: number;
  dataUrl: string;
}

export interface ProcessingSettings {
  targetFormat: string;
  quality: number;
  resizeMode: 'custom' | 'percentage' | 'preset';
  width: number;
  height: number;
  percentage: number;
  maintainAspectRatio: boolean;
  resizeMethod: 'fast' | 'quality' | 'high';
  backgroundColor: string;
}

export interface ProcessedImage {
  dataUrl: string;
  blob: Blob;
  width: number;
  height: number;
  size: number;
  format: string;
}

const defaultSettings: ProcessingSettings = {
  targetFormat: 'png',
  quality: 90,
  resizeMode: 'custom',
  width: 0,
  height: 0,
  percentage: 100,
  maintainAspectRatio: true,
  resizeMethod: 'quality',
  backgroundColor: '#ffffff',
};

export function useImageProcessor() {
  const [originalImage, setOriginalImage] = useState<ImageInfo | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [settings, setSettings] = useState<ProcessingSettings>(defaultSettings);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadImage = useCallback(async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (file.size > 10 * 1024 * 1024) {
        setError('File size exceeds 10MB limit');
        reject(new Error('File size exceeds 10MB limit'));
        return;
      }

      const validFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/bmp', 'image/svg+xml'];
      if (!validFormats.includes(file.type)) {
        setError('Unsupported file format');
        reject(new Error('Unsupported file format'));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const img = new Image();
        img.onload = () => {
          const format = file.type.split('/')[1].toUpperCase();
          setOriginalImage({
            file,
            name: file.name,
            size: file.size,
            format,
            width: img.width,
            height: img.height,
            dataUrl,
          });
          setSettings((prev) => ({
            ...prev,
            width: img.width,
            height: img.height,
          }));
          setError(null);
          setProcessedImage(null);
          resolve();
        };
        img.onerror = () => {
          setError('Failed to load image');
          reject(new Error('Failed to load image'));
        };
        img.src = dataUrl;
      };
      reader.onerror = () => {
        setError('Failed to read file');
        reject(new Error('Failed to read file'));
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const updateSettings = useCallback((newSettings: Partial<ProcessingSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      
      // Handle aspect ratio calculation
      if (updated.maintainAspectRatio && originalImage) {
        const aspectRatio = originalImage.width / originalImage.height;
        
        if (newSettings.width !== undefined && newSettings.width !== prev.width) {
          updated.height = Math.round(newSettings.width / aspectRatio);
        } else if (newSettings.height !== undefined && newSettings.height !== prev.height) {
          updated.width = Math.round(newSettings.height * aspectRatio);
        }
      }
      
      return updated;
    });
  }, [originalImage]);

  const processImage = useCallback(async (): Promise<void> => {
    if (!originalImage) {
      setError('No image loaded');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = originalImage.dataUrl;
      });

      let targetWidth: number;
      let targetHeight: number;

      if (settings.resizeMode === 'percentage') {
        targetWidth = Math.round(originalImage.width * (settings.percentage / 100));
        targetHeight = Math.round(originalImage.height * (settings.percentage / 100));
      } else {
        targetWidth = settings.width || originalImage.width;
        targetHeight = settings.height || originalImage.height;
      }

      // Clamp dimensions
      targetWidth = Math.max(50, Math.min(5000, targetWidth));
      targetHeight = Math.max(50, Math.min(5000, targetHeight));

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        throw new Error('Failed to get canvas context');
      }

      // Set image smoothing based on resize method
      switch (settings.resizeMethod) {
        case 'fast':
          ctx.imageSmoothingEnabled = false;
          break;
        case 'quality':
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'medium';
          break;
        case 'high':
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          break;
      }

      // Fill background for formats that don't support transparency
      if (settings.targetFormat === 'jpeg' || settings.targetFormat === 'bmp') {
        ctx.fillStyle = settings.backgroundColor;
        ctx.fillRect(0, 0, targetWidth, targetHeight);
      }

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const mimeType = `image/${settings.targetFormat === 'jpg' ? 'jpeg' : settings.targetFormat}`;
      const quality = settings.quality / 100;

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error('Failed to create blob'));
          },
          mimeType,
          quality
        );
      });

      const dataUrl = canvas.toDataURL(mimeType, quality);

      setProcessedImage({
        dataUrl,
        blob,
        width: targetWidth,
        height: targetHeight,
        size: blob.size,
        format: settings.targetFormat.toUpperCase(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Processing failed');
    } finally {
      setIsProcessing(false);
    }
  }, [originalImage, settings]);

  const downloadImage = useCallback(() => {
    if (!processedImage || !originalImage) return;

    const link = document.createElement('a');
    const baseName = originalImage.name.replace(/\.[^/.]+$/, '');
    link.download = `${baseName}_converted.${settings.targetFormat}`;
    link.href = processedImage.dataUrl;
    link.click();
  }, [processedImage, originalImage, settings.targetFormat]);

  const reset = useCallback(() => {
    setOriginalImage(null);
    setProcessedImage(null);
    setSettings(defaultSettings);
    setError(null);
  }, []);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return {
    originalImage,
    processedImage,
    settings,
    isProcessing,
    error,
    loadImage,
    updateSettings,
    processImage,
    downloadImage,
    reset,
    formatFileSize,
  };
}
