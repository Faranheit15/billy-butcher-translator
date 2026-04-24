'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Check, RefreshCw, Quote } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { motion, AnimatePresence } from 'framer-motion';

interface OutputCardProps {
  output: string | null;
  loading: boolean;
  onRegenerate: () => void;
}

export function OutputCard({ output, loading, onRegenerate }: OutputCardProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence mode="wait">
      {(output || loading) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 20 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="relative group/card"
        >
          <Card className="w-full mt-8 overflow-hidden border-primary/20 bg-card/40 backdrop-blur-xl shadow-2xl group-hover/card:border-primary/40 transition-colors duration-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-primary/5 bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-1.5 rounded-lg">
                  <Quote className="h-4 w-4 text-primary fill-primary/20" />
                </div>
                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-primary">
                  The Butcher Verdict
                </CardTitle>
              </div>
              <div className="flex gap-2">
                {output && !loading && (
                  <>
                    <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5 }}>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={onRegenerate}
                        disabled={loading}
                        title="Regenerate"
                        className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary transition-all"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={copyToClipboard}
                        title="Copy to clipboard"
                        className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary transition-all"
                      >
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </motion.div>
                  </>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-8 pb-10 px-6 sm:px-10">
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-5 w-full bg-primary/5" />
                  <Skeleton className="h-5 w-[92%] bg-primary/5" />
                  <Skeleton className="h-5 w-[85%] bg-primary/5" />
                </div>
              ) : (
                <motion.div
                  key={output}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-xl sm:text-2xl leading-relaxed font-medium italic tracking-tight text-foreground/90 selection:bg-primary/30">
                    &quot;{output}&quot;
                  </p>
                </motion.div>
              )}
            </CardContent>
            
            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary/20 to-transparent" />
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
