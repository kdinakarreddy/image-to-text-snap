
import React from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImagePreviewProps {
  imageFile: File;
  onRemove: () => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ imageFile, onRemove }) => {
  const [imageUrl, setImageUrl] = React.useState<string>('');

  React.useEffect(() => {
    const url = URL.createObjectURL(imageFile);
    setImageUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [imageFile]);

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl overflow-hidden border glass-effect">
        <div className="absolute top-6 right-6 z-10">
          <Button
            onClick={onRemove}
            size="sm"
            variant="destructive"
            className="rounded-full w-12 h-12 p-0 bg-destructive hover:bg-destructive/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-2xl">
              <ImageIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-poppins text-primary dark:text-accent">
              Image Preview
            </h3>
          </div>
          
          <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-4 border border-primary/10">
            <img
              src={imageUrl}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded-xl shadow-lg"
            />
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-4 text-muted-foreground">
            <div className="bg-primary/5 rounded-xl p-4">
              <p className="text-sm font-medium text-primary dark:text-accent mb-1">File Name</p>
              <p className="font-semibold truncate">{imageFile.name}</p>
            </div>
            <div className="bg-accent/5 rounded-xl p-4">
              <p className="text-sm font-medium text-accent mb-1">File Size</p>
              <p className="font-semibold">{(imageFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
