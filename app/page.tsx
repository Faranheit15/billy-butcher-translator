'use client';

import { TranslatorForm } from '@/components/translator-form';
import { BackgroundGradient } from '@/components/ui/background-gradient';
import { Badge } from '@/components/ui/badge';
import { ModeToggle } from '@/components/mode-toggle';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] -z-10" />
      
      <div className="absolute top-4 right-4 z-50">
        <ModeToggle />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center space-y-12 relative z-10">
        <motion.div 
          className="text-center space-y-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Badge variant="outline" className="px-4 py-1 text-xs sm:text-sm border-primary/20 bg-primary/5 text-primary backdrop-blur-md">
              The Boys Character Translator
            </Badge>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
            Billy <span className="text-primary italic relative">
              Butcher
              <motion.span 
                className="absolute -bottom-2 left-0 w-full h-2 bg-primary/20 -z-10"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span> <br className="sm:hidden" /> Translator
          </h1>
          
          <p className="text-muted-foreground text-base sm:text-xl max-w-[600px] mx-auto font-medium">
            Turn your polite, boring English into something a bit more... <span className="text-foreground underline decoration-primary decoration-2 underline-offset-4">diabolical</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="w-full max-w-2xl"
        >
          <BackgroundGradient containerClassName="w-full" className="rounded-3xl p-1 bg-card/80 backdrop-blur-xl border border-white/10 dark:border-white/5 shadow-2xl">
            <div className="bg-card/50 rounded-[22px] p-4 sm:p-8">
              <TranslatorForm />
            </div>
          </BackgroundGradient>
        </motion.div>

        <motion.footer 
          className="text-muted-foreground text-xs sm:text-sm pt-8 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="flex gap-4">
            <span className="hover:text-primary transition-colors cursor-help">GitHub</span>
            <span className="hover:text-primary transition-colors cursor-help">API Docs</span>
            <span className="hover:text-primary transition-colors cursor-help">Support</span>
          </div>
          <p className="opacity-60">© {new Date().getFullYear()} Diabolical Translators Inc. (Don&apos;t be a cunt.)</p>
        </motion.footer>
      </div>
    </main>
  );
}
