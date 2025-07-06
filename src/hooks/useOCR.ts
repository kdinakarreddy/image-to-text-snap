
import { useState, useCallback } from 'react';
import Tesseract from 'tesseract.js';
import { ImageProcessor } from '@/utils/imageProcessor';

interface ProcessingOptions {
  grayscale: boolean;
  denoise: boolean;
  threshold: boolean;
  contrast: number;
  smartDetection: boolean;
}

export const useOCR = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [extractedText, setExtractedText] = useState('');

  const extractText = useCallback(async (
    imageFile: File, 
    options: ProcessingOptions = {
      grayscale: true,
      denoise: false,
      threshold: true,
      contrast: 1.2,
      smartDetection: false
    },
    selectedRegion?: { x: number; y: number; width: number; height: number } | null
  ) => {
    setIsProcessing(true);
    setProgress(0);
    setExtractedText('');

    try {
      console.log('Starting enhanced OCR process for:', imageFile.name);
      console.log('Processing options:', options);
      console.log('Selected region:', selectedRegion);
      
      // Create canvas from image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context');
      
      const img = new Image();
      const imageUrl = URL.createObjectURL(imageFile);
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imageUrl;
      });
      
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(imageUrl);
      
      let processedCanvas = canvas;
      
      // Crop to selected region if specified
      if (selectedRegion) {
        console.log('Cropping to selected region...');
        // Scale region coordinates to match original image size
        const scaleX = img.width / Math.min(600, img.width);
        const scaleY = img.height / (img.height * (Math.min(600, img.width) / img.width));
        
        const scaledRegion = {
          x: Math.round(selectedRegion.x * scaleX),
          y: Math.round(selectedRegion.y * scaleY),
          width: Math.round(selectedRegion.width * scaleX),
          height: Math.round(selectedRegion.height * scaleY)
        };
        
        processedCanvas = ImageProcessor.cropImageToRegion(canvas, scaledRegion);
      }
      
      // Apply preprocessing
      console.log('Applying image preprocessing...');
      processedCanvas = ImageProcessor.preprocessImage(processedCanvas, {
        grayscale: options.grayscale,
        denoise: options.denoise,
        threshold: options.threshold,
        contrast: options.contrast
      });
      
      // Convert processed canvas to blob for Tesseract
      const blob = await new Promise<Blob>((resolve, reject) => {
        processedCanvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to create blob'));
        }, 'image/png');
      });
      
      console.log('Running OCR on processed image...');
      
      // Enhanced Tesseract configuration for better accuracy
      const result = await Tesseract.recognize(blob, 'eng', {
        logger: (m) => {
          console.log(m);
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        },
        tessedit_pageseg_mode: options.smartDetection ? Tesseract.PSM.AUTO : Tesseract.PSM.SINGLE_BLOCK,
        tessedit_char_whitelist: options.smartDetection ? undefined : 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,!?;:-()[]{}"\'+/@#$%^&*=_<>/\\|`~',
      });

      console.log('OCR completed. Extracted text:', result.data.text);
      const cleanedText = result.data.text.trim();
      
      if (!cleanedText) {
        setExtractedText('No text detected in the selected region. Try adjusting the selection or processing options.');
      } else {
        setExtractedText(cleanedText);
      }
    } catch (error) {
      console.error('Enhanced OCR Error:', error);
      setExtractedText('Error: Failed to extract text from image. Please try adjusting the processing options or selecting a different region.');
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
