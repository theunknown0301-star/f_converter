import { motion } from 'framer-motion';
import { ImageIcon, Zap } from 'lucide-react';
import { ModeToggle } from './mode-toggle';

export function Header() {
  return (
    <header className="w-full py-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
              <ImageIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Zap className="w-2.5 h-2.5 text-accent-foreground" />
            </motion.div>
          </motion.div>

          <div>
            <h1 className="text-xl font-bold gradient-text">Image Converter</h1>
            <p className="text-xs text-muted-foreground">Resize & Convert Pro</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>100% Client-side</span>
          </div>
          <ModeToggle />
        </div>
      </motion.div>
    </header>
  );
}
