
import React, { useState } from 'react';
import Header from '@/components/Header';
import ImageUpload from '@/components/ImageUpload';
import ImagePreview from '@/components/ImagePreview';
import RegionSelector from '@/components/RegionSelector';
import ProcessingOptions from '@/components/ProcessingOptions';
import TextExtraction from '@/components/TextExtraction';
import ThemeToggle from '@/components/ThemeToggle';
import { useOCR } from '@/hooks/useOCR';
import { ThemeProvider } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { Zap, Settings, Eye } from 'lucide-react';

const IndexContent = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [showRegionSelector, setShowRegionSelector] = useState(false);
  const [showProcessingOptions, setShowProcessingOptions] = useState(false);
  const [processingOptions, setProcessingOptions] = useState({
    grayscale: true,
    denoise: false,
    threshold: true,
    contrast: 1.2,
    smartDetection: false
  });
  
  const {
    extractText,
    isProcessing,
    progress,
    extractedText,
    setExtractedText
  } = useOCR();

  const handleImageSelect = async (file: File) => {
    console.log('Image selected:', file.name, file.type, file.size);
    setSelectedImage(file);
    setExtractedText('');
    setSelectedRegion(null);
    setShowRegionSelector(false);
  };

  const handleStartProcessing = async () => {
    if (!selectedImage) return;
    await extractText(selectedImage, processingOptions, selectedRegion);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setExtractedText('');
    setSelectedRegion(null);
    setShowRegionSelector(false);
    setShowProcessingOptions(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <ThemeToggle />
      
      <div className="container mx-auto px-4 py-12 relative">
        <Header />
        
        <div className="space-y-12">
          {!selectedImage ? (
            <ImageUpload onImageSelect={handleImageSelect} isProcessing={isProcessing} />
          ) : (
            <>
              <ImagePreview imageFile={selectedImage} onRemove={handleRemoveImage} />
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  onClick={() => setShowRegionSelector(!showRegionSelector)}
                  variant="outline"
                  className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white border-0 px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Eye className="w-4 h-4" />
                  {showRegionSelector ? 'Hide' : 'Select'} Region
                </Button>
                
                <Button
                  onClick={() => setShowProcessingOptions(!showProcessingOptions)}
                  variant="outline"
                  className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white border-0 px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Settings className="w-4 h-4" />
                  Processing Options
                </Button>
                
                <Button
                  onClick={handleStartProcessing}
                  disabled={isProcessing}
                  className="flex items-center gap-2 bg-mint-green hover:bg-mint-green/90 text-white px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Zap className="w-5 h-5" />
                  {isProcessing ? 'Processing...' : 'Extract Text'}
                </Button>
              </div>
              
              {showRegionSelector && (
                <RegionSelector 
                  imageFile={selectedImage}
                  onRegionSelect={setSelectedRegion}
                  selectedRegion={selectedRegion}
                />
              )}
              
              {showProcessingOptions && (
                <ProcessingOptions 
                  options={processingOptions}
                  onOptionsChange={setProcessingOptions}
                />
              )}
              
              {(isProcessing || extractedText) && (
                <TextExtraction 
                  extractedText={extractedText} 
                  isProcessing={isProcessing} 
                  progress={progress} 
                />
              )}
            </>
          )}
        </div>

        {extractedText && !isProcessing && (
          <div className="mt-12 text-center animate-fade-in">
            <button 
              onClick={handleRemoveImage} 
              className="text-primary hover:text-accent font-semibold text-xl underline decoration-2 underline-offset-4 hover:underline-offset-8 transition-all duration-300"
            >
              ✨ Process another image
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const Index = () => {
  return (
    <ThemeProvider>
      <IndexContent />
    </ThemeProvider>
  );
};

export default Index;
