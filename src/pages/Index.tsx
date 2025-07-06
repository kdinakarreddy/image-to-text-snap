
import React, { useState } from 'react';
import Header from '@/components/Header';
import ImageUpload from '@/components/ImageUpload';
import ImagePreview from '@/components/ImagePreview';
import TextExtraction from '@/components/TextExtraction';
import { useOCR } from '@/hooks/useOCR';

const Index = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const { extractText, isProcessing, progress, extractedText, setExtractedText } = useOCR();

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        <div className="space-y-8">
          {!selectedImage ? (
            <ImageUpload 
              onImageSelect={handleImageSelect} 
              isProcessing={isProcessing}
            />
          ) : (
            <>
              <ImagePreview 
                imageFile={selectedImage} 
                onRemove={handleRemoveImage}
              />
              <TextExtraction
                extractedText={extractedText}
                isProcessing={isProcessing}
                progress={progress}
              />
            </>
          )}
        </div>

        {extractedText && !isProcessing && (
          <div className="mt-8 text-center">
            <button
              onClick={handleRemoveImage}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              Process another image
            </button>
          </div>
        )}
      </div>

      <footer className="mt-16 py-8 text-center text-gray-500 text-sm">
        <p>© 2024 TextSnap - Made with ❤️ for productivity</p>
      </footer>
    </div>
  );
};

export default Index;
