import { motion, AnimatePresence } from 'framer-motion';
import { Download, Loader2, ArrowRight, CheckCircle2, Image as ImageIcon, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ImageInfo, ProcessedImage } from '@/hooks/useImageProcessor';

interface OutputPanelProps {
  originalImage: ImageInfo | null;
  processedImage: ProcessedImage | null;
  isProcessing: boolean;
  error: string | null;
  onProcess: () => void;
  onDownload: () => void;
  formatFileSize: (bytes: number) => string;
}

export function OutputPanel({
  originalImage,
  processedImage,
  isProcessing,
  error,
  onProcess,
  onDownload,
  formatFileSize,
}: OutputPanelProps) {
  const canProcess = originalImage && !isProcessing;
  const canDownload = processedImage && !isProcessing;

  const sizeDiff = processedImage && originalImage
    ? ((processedImage.size - originalImage.size) / originalImage.size) * 100
    : 0;

  return (
    <div className="glass rounded-xl p-6 h-full flex flex-col">
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
        <ImageIcon className="w-5 h-5 text-primary" />
        Output Preview
      </h2>

      <div className="flex-1 flex flex-col">
        {/* Preview Area */}
        <div className="relative flex-1 min-h-[200px] bg-secondary/50 rounded-xl overflow-hidden flex items-center justify-center mb-4">
          <AnimatePresence mode="wait">
            {isProcessing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-full gradient-bg animate-pulse" />
                  <Loader2 className="w-8 h-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-foreground animate-spin" />
                </div>
                <p className="text-sm text-muted-foreground">Processing image...</p>
              </motion.div>
            ) : processedImage ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full h-full flex items-center justify-center p-4"
              >
                <img
                  src={processedImage.dataUrl}
                  alt="Processed"
                  className="max-w-full max-h-[250px] object-contain rounded-lg shadow-lg"
                />
                <div className="absolute top-2 left-2 px-2 py-1 bg-success text-success-foreground text-xs font-medium rounded flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Processed
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3 text-muted-foreground"
              >
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <ArrowRight className="w-8 h-8" />
                </div>
                <p className="text-sm text-center">
                  {originalImage
                    ? 'Click "Convert" to process'
                    : 'Upload an image to get started'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Error Display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg"
            >
              <p className="text-sm text-destructive">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Output Info */}
        {processedImage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-secondary/50 rounded-xl mb-4"
          >
            <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" />
              Output Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Format:</span>
                <p className="font-medium text-foreground">{processedImage.format}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Dimensions:</span>
                <p className="font-medium text-foreground">
                  {processedImage.width} × {processedImage.height}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">File Size:</span>
                <p className="font-medium text-foreground">{formatFileSize(processedImage.size)}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Change:</span>
                <p
                  className={`font-medium ${
                    sizeDiff < 0 ? 'text-success' : sizeDiff > 0 ? 'text-warning' : 'text-foreground'
                  }`}
                >
                  {sizeDiff > 0 ? '+' : ''}
                  {sizeDiff.toFixed(1)}%
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 mt-auto">
          <Button
            onClick={onProcess}
            disabled={!canProcess}
            className="w-full gradient-bg text-primary-foreground hover:opacity-90 transition-all h-12 text-base font-semibold"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <ArrowRight className="w-5 h-5 mr-2" />
                Convert Image
              </>
            )}
          </Button>

          <Button
            onClick={onDownload}
            disabled={!canDownload}
            variant="secondary"
            className="w-full h-12 text-base font-semibold"
          >
            <Download className="w-5 h-5 mr-2" />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}
