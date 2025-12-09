import { Shield, Zap, Image as ImageIcon } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full py-8 px-4 mt-8">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Privacy First</h3>
                <p className="text-sm text-muted-foreground">
                  All processing happens in your browser. No images are uploaded to any server.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Lightning Fast</h3>
                <p className="text-sm text-muted-foreground">
                  Optimized processing using modern browser APIs for instant results.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                <ImageIcon className="w-5 h-5 text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Multiple Formats</h3>
                <p className="text-sm text-muted-foreground">
                  Support for JPG, PNG, GIF, WebP, BMP, and SVG formats.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()} Image Converter Pro. All processing is done locally.
        </p>
      </div>
    </footer>
  );
}
