
import { useState, useCallback } from 'react';
import Tesseract from 'tesseract.js';

export const useOCR = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [extractedText, setExtractedText] = useState('');

  const extractText = useCallback(async (imageFile: File) => {
    setIsProcessing(true);
    setProgress(0);
    setExtractedText('');

    try {
      console.log('Starting OCR process for:', imageFile.name);
      
      const result = await Tesseract.recognize(imageFile, 'eng', {
        logger: (m) => {
          console.log(m);
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        }
      });

      console.log('OCR completed. Extracted text:', result.data.text);
      setExtractedText(result.data.text.trim());
    } catch (error) {
      console.error('OCR Error:', error);
      setExtractedText('Error: Failed to extract text from image. Please try again.');
    } finally {
      setIsProcessing(false);
      setProgress(100);
    }
  }, []);

  return {
    extractText,
    isProcessing,
    progress,
    extractedText,
    setExtractedText
  };
};
