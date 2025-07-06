import React, { useState } from 'react';
import Header from '@/components/Header';
import ImageUpload from '@/components/ImageUpload';
import ImagePreview from '@/components/ImagePreview';
import TextExtraction from '@/components/TextExtraction';
import ThemeToggle from '@/components/ThemeToggle';
import { useOCR } from '@/hooks/useOCR';
import { ThemeProvider } from '@/hooks/useTheme';

const IndexContent = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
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
    await extractText(file);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setExtractedText('');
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
              <TextExtraction 
                extractedText={extractedText} 
                isProcessing={isProcessing} 
                progress={progress} 
              />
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
