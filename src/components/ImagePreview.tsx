
import React from 'react';
import { X } from 'lucide-react';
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
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden border">
        <div className="absolute top-4 right-4 z-10">
          <Button
            onClick={onRemove}
            size="sm"
            variant="destructive"
            className="rounded-full w-8 h-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Image Preview</h3>
          <div className="relative">
            <img
              src={imageUrl}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded-lg shadow-sm"
            />
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <p><strong>File:</strong> {imageFile.name}</p>
            <p><strong>Size:</strong> {(imageFile.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
