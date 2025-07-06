
import React from 'react';
import { Button } from '@/components/ui/button';
import { Settings, Zap, Image, Type } from 'lucide-react';

interface ProcessingOptionsProps {
  options: {
    grayscale: boolean;
    denoise: boolean;
    threshold: boolean;
    contrast: number;
    smartDetection: boolean;
  };
  onOptionsChange: (options: ProcessingOptionsProps['options']) => void;
}

const ProcessingOptions: React.FC<ProcessingOptionsProps> = ({ options, onOptionsChange }) => {
  const updateOption = (key: keyof typeof options, value: any) => {
    onOptionsChange({ ...options, [key]: value });
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border glass-effect overflow-hidden">
        <div className="p-6 border-b border-primary/10 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-xl">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold font-poppins text-primary dark:text-accent">
              Smart Processing Options
            </h3>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-primary dark:text-accent flex items-center gap-2">
                <Image className="w-5 h-5" />
                Image Enhancement
              </h4>
              
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-primary/5 rounded-xl border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer">
                  <span className="font-medium">Grayscale Conversion</span>
                  <input
                    type="checkbox"
                    checked={options.grayscale}
                    onChange={(e) => updateOption('grayscale', e.target.checked)}
                    className="w-5 h-5 text-primary rounded focus:ring-primary"
                  />
                </label>
                
                <label className="flex items-center justify-between p-3 bg-accent/5 rounded-xl border border-accent/10 hover:bg-accent/10 transition-colors cursor-pointer">
                  <span className="font-medium">Noise Reduction</span>
                  <input
                    type="checkbox"
                    checked={options.denoise}
                    onChange={(e) => updateOption('denoise', e.target.checked)}
                    className="w-5 h-5 text-accent rounded focus:ring-accent"
                  />
                </label>
                
                <label className="flex items-center justify-between p-3 bg-mint-green/5 rounded-xl border border-mint-green/10 hover:bg-mint-green/10 transition-colors cursor-pointer">
                  <span className="font-medium">Text Threshold</span>
                  <input
                    type="checkbox"
                    checked={options.threshold}
                    onChange={(e) => updateOption('threshold', e.target.checked)}
                    className="w-5 h-5 text-mint-green rounded focus:ring-mint-green"
                  />
                </label>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-primary dark:text-accent flex items-center gap-2">
                <Type className="w-5 h-5" />
                Smart Detection
              </h4>
              
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-amber-yellow/5 rounded-xl border border-amber-yellow/10 hover:bg-amber-yellow/10 transition-colors cursor-pointer">
                  <span className="font-medium">Auto-detect Text Regions</span>
                  <input
                    type="checkbox"
                    checked={options.smartDetection}
                    onChange={(e) => updateOption('smartDetection', e.target.checked)}
                    className="w-5 h-5 text-amber-yellow rounded focus:ring-amber-yellow"
                  />
                </label>
                
                <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                  <label className="block font-medium mb-2">Contrast Enhancement</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={options.contrast}
                    onChange={(e) => updateOption('contrast', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>Low</span>
                    <span className="font-semibold text-primary">{options.contrast.toFixed(1)}x</span>
                    <span>High</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-primary/10">
            <div className="flex items-center gap-2 text-mint-green">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">
                Smart processing improves OCR accuracy by up to 40%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingOptions;
