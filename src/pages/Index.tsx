import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { UploadPanel } from '@/components/UploadPanel';
import { ConversionControls } from '@/components/ConversionControls';
import { ResizeControls } from '@/components/ResizeControls';
import { OutputPanel } from '@/components/OutputPanel';
import { useImageProcessor } from '@/hooks/useImageProcessor';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  const {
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
  } = useImageProcessor();

  return (
    <>
      <Helmet>
        <title>Image Converter & Resizer Pro | Free Online Tool</title>
        <meta
          name="description"
          content="Convert and resize images instantly. Support for JPG, PNG, GIF, WebP, BMP formats. 100% free, private, and runs entirely in your browser."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Background decoration */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-accent/5 to-transparent rounded-full blur-3xl" />
        </div>

        <Header />

        <main className="px-4 py-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Panel - Upload */}
              <div className="lg:col-span-1">
                <UploadPanel
                  onUpload={loadImage}
                  imageInfo={originalImage}
                  formatFileSize={formatFileSize}
                  onReset={reset}
                />
              </div>

              {/* Center Panel - Controls */}
              <div className="lg:col-span-1 space-y-6">
                <ConversionControls
                  settings={settings}
                  onSettingsChange={updateSettings}
                  disabled={!originalImage || isProcessing}
                />
                <ResizeControls
                  settings={settings}
                  originalImage={originalImage}
                  onSettingsChange={updateSettings}
                  disabled={!originalImage || isProcessing}
                />
              </div>

              {/* Right Panel - Output */}
              <div className="lg:col-span-1">
                <OutputPanel
                  originalImage={originalImage}
                  processedImage={processedImage}
                  isProcessing={isProcessing}
                  error={error}
                  onProcess={processImage}
                  onDownload={downloadImage}
                  formatFileSize={formatFileSize}
                />
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
