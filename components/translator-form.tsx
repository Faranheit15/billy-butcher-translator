'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, AlertCircle, Sparkles, Zap } from 'lucide-react';
import { translateText, type Intensity } from '@/lib/api';
import { OutputCard } from './output-card';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export function TranslatorForm() {
  const [input, setInput] = useState('');
  const [intensity, setIntensity] = useState<Intensity>('mild');
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setError(null);
    
    const result = await translateText(input, intensity);
    
    if (result.error) {
      setError(result.error);
    } else if (result.output) {
      setOutput(result.output);
    }
    
    setLoading(false);
  };

  const progress = (input.length / 1000) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <motion.div 
            className="space-y-1"
            initial={{ x: -10 }}
            animate={{ x: 0 }}
          >
            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Zap className={cn("h-4 w-4 transition-colors", intensity === 'savage' ? "text-orange-500" : "text-primary")} />
              Boring English
            </label>
            <p className="text-xs text-muted-foreground/60">Enter your polite nonsense here</p>
          </motion.div>
          
          <Tabs 
            defaultValue="mild" 
            onValueChange={(v) => setIntensity(v as Intensity)}
            className="w-full sm:w-auto"
          >
            <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1">
              <TabsTrigger value="mild" className="data-active:bg-background data-active:shadow-sm transition-all duration-300">
                Mild
              </TabsTrigger>
              <TabsTrigger value="savage" className="data-active:bg-orange-500/10 data-active:text-orange-600 data-active:shadow-sm transition-all duration-300">
                Savage
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className="relative group">
          <Textarea
            placeholder="Type something polite..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[140px] sm:min-h-[160px] text-base sm:text-lg resize-none bg-background/50 backdrop-blur-sm border-muted-foreground/20 focus-visible:ring-primary focus-visible:border-primary transition-all duration-300"
            maxLength={1000}
          />
          <div className="absolute bottom-0 left-0 h-[2px] bg-muted w-full overflow-hidden rounded-full">
            <motion.div 
              className={cn("h-full transition-colors duration-500", progress > 90 ? "bg-destructive" : "bg-primary")}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 50 }}
            />
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 order-2 sm:order-1">
             <span className={cn("text-xs font-mono transition-colors", progress > 90 ? "text-destructive font-bold" : "text-muted-foreground")}>
              {input.length}
            </span>
            <span className="text-[10px] text-muted-foreground/40 uppercase tracking-tighter">/ 1000</span>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto order-1 sm:order-2"
          >
            <Button 
              onClick={handleTranslate} 
              disabled={loading || !input.trim()}
              className={cn(
                "w-full sm:px-10 h-12 font-black uppercase tracking-tighter transition-all duration-500 group relative overflow-hidden",
                intensity === 'savage' ? "bg-orange-600 hover:bg-orange-700" : "bg-primary"
              )}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span className="animate-pulse">Processing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                  Translate Like Butcher
                </div>
              )}
              
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/10 to-transparent" />
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="pt-4"
          >
            <Alert variant="destructive" className="border-destructive/50 bg-destructive/5 backdrop-blur-md">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="font-bold">Bloody Hell!</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <OutputCard 
        output={output} 
        loading={loading} 
        onRegenerate={handleTranslate} 
      />
    </div>
  );
}
