
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Camera, Upload, Clipboard, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  isProcessing: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, isProcessing }) => {
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    disabled: isProcessing
  });

  const handlePaste = useCallback(async (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          onImageSelect(file);
          break;
        }
      }
    }
  }, [onImageSelect]);

  React.useEffect(() => {
    const handleGlobalPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            onImageSelect(file);
            break;
          }
        }
      }
    };

    document.addEventListener('paste', handleGlobalPaste);
    return () => document.removeEventListener('paste', handleGlobalPaste);
  }, [onImageSelect]);

  return (
    <div className="w-full max-w-3xl mx-auto animate-bounce-in">
      <div
        {...getRootProps()}
        className={`
          relative border-3 border-dashed rounded-3xl p-16 text-center cursor-pointer
          transition-all duration-500 ease-in-out transform
          ${isDragActive || dragActive 
            ? 'border-accent bg-gradient-to-br from-accent/10 to-primary/10 scale-105 shadow-2xl animate-glow' 
            : 'border-primary/30 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 hover:border-primary/50 hover:shadow-xl hover:scale-102'
          }
          ${isProcessing ? 'cursor-not-allowed opacity-60' : ''}
          glass-effect
        `}
        onPaste={handlePaste}
        tabIndex={0}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-8">
          <div className="flex justify-center">
            <div className="relative">
              <div className="p-6 bg-gradient-to-br from-primary to-accent rounded-full shadow-2xl">
                <Camera className="w-16 h-16 text-white" />
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-8 h-8 text-amber-yellow animate-pulse" />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-3xl font-bold font-poppins text-primary dark:text-accent mb-4">
              {isDragActive ? 'Drop your image here!' : 'Upload an Image'}
            </h3>
            <p className="text-xl text-muted-foreground mb-6">
              Drag & drop, click to browse, or paste from clipboard
            </p>
            <p className="text-base text-muted-foreground">
              Supports JPG, PNG, WEBP files • Max 10MB
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              type="button" 
              className="flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              disabled={isProcessing}
            >
              <Upload className="w-5 h-5" />
              Choose File
            </Button>
            
            <div className="flex items-center gap-2 text-lg text-muted-foreground">
              <span className="hidden sm:block">or</span>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 bg-accent/10 rounded-2xl border border-accent/20">
              <Clipboard className="w-5 h-5 text-accent" />
              <span className="text-accent font-medium">Press Ctrl+V to paste</span>
            </div>
          </div>
        </div>

        {isDragActive && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-primary dark:text-accent animate-bounce">
              Drop image here! ✨
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;
