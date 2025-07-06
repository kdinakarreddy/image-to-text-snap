
import React from 'react';
import { Copy, Download, FileText, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface TextExtractionProps {
  extractedText: string;
  isProcessing: boolean;
  progress: number;
}

const TextExtraction: React.FC<TextExtractionProps> = ({ 
  extractedText, 
  isProcessing, 
  progress 
}) => {
  const { toast } = useToast();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(extractedText);
      toast({
        title: "Text copied!",
        description: "The extracted text has been copied to your clipboard.",
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Unable to copy text to clipboard.",
        variant: "destructive",
      });
    }
  };

  const downloadAsText = () => {
    const blob = new Blob([extractedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `textsnap-extract-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Download started",
      description: "Your text file is being downloaded.",
    });
  };

  if (isProcessing) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8 border">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-blue-100 rounded-full">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Extracting Text...
            </h3>
            <p className="text-gray-600 mb-6">
              Our OCR engine is analyzing your image
            </p>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-500">
              {Math.round(progress)}% complete
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!extractedText) return null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-900">
                Extracted Text
              </h3>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={copyToClipboard}
                size="sm"
                variant="outline"
                className="flex items-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copy
              </Button>
              <Button
                onClick={downloadAsText}
                size="sm"
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <Textarea
            value={extractedText}
            readOnly
            className="min-h-[300px] resize-none border-0 p-0 focus-visible:ring-0 text-gray-800"
            placeholder="Extracted text will appear here..."
          />
          {extractedText && (
            <div className="mt-4 text-sm text-gray-500">
              <p>{extractedText.length} characters • {extractedText.split(/\s+/).length} words</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TextExtraction;
