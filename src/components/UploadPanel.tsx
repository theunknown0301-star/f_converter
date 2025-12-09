import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Image as ImageIcon, FileImage, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ImageInfo } from '@/hooks/useImageProcessor';

interface UploadPanelProps {
  onUpload: (file: File) => Promise<void>;
  imageInfo: ImageInfo | null;
  formatFileSize: (bytes: number) => string;
  onReset: () => void;
}

export function UploadPanel({ onUpload, imageInfo, formatFileSize, onReset }: UploadPanelProps) {
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        await onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/gif': ['.gif'],
      'image/webp': ['.webp'],
      'image/bmp': ['.bmp'],
      'image/svg+xml': ['.svg'],
    },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  });

  return (
    <div className="glass rounded-xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <FileImage className="w-5 h-5 text-primary" />
          Upload Image
        </h2>
        {imageInfo && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-muted-foreground hover:text-destructive"
          >
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!imageInfo ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1"
          >
            <div
              {...getRootProps()}
              className={`
                h-full min-h-[280px] rounded-xl cursor-pointer
                flex flex-col items-center justify-center
                upload-zone transition-all duration-300
                ${isDragActive ? 'upload-zone-active' : ''}
              `}
            >
              <input {...getInputProps()} />
              <motion.div
                animate={isDragActive ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mb-4">
                  <Upload className="w-10 h-10 text-primary-foreground" />
                </div>
              </motion.div>
              <p className="text-foreground font-medium mb-1">
                {isDragActive ? 'Drop your image here' : 'Drag & drop an image'}
              </p>
              <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {['JPG', 'PNG', 'GIF', 'WebP', 'BMP', 'SVG'].map((format) => (
                  <span
                    key={format}
                    className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md"
                  >
                    {format}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Max file size: 10MB</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 flex flex-col"
          >
            <div className="relative flex-1 min-h-[200px] bg-secondary/50 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={imageInfo.dataUrl}
                alt="Original"
                className="max-w-full max-h-[250px] object-contain rounded-lg"
              />
              <div className="absolute top-2 left-2 px-2 py-1 bg-foreground/80 text-background text-xs font-medium rounded">
                Original
              </div>
            </div>

            <div className="mt-4 p-4 bg-secondary/50 rounded-xl">
              <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-primary" />
                Image Details
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium text-foreground truncate">{imageInfo.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Format:</span>
                  <p className="font-medium text-foreground">{imageInfo.format}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Dimensions:</span>
                  <p className="font-medium text-foreground">
                    {imageInfo.width} × {imageInfo.height}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Size:</span>
                  <p className="font-medium text-foreground">{formatFileSize(imageInfo.size)}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
