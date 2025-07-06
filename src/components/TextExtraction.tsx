
import React from 'react';
import { Copy, Download, FileText, Loader2, Sparkles } from 'lucide-react';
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
        title: "Text copied! ✨",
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
      title: "Download started! 🎉",  
      description: "Your text file is being downloaded.",
    });
  };

  if (isProcessing) {
    return (
      <div className="w-full max-w-3xl mx-auto animate-fade-in">
        <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl p-12 border glass-effect">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="p-6 bg-gradient-to-br from-primary to-accent rounded-full">
                  <Loader2 className="w-12 h-12 text-white animate-spin" />
                </div>
                <div className="absolute -top-2 -right-2">
                  <Sparkles className="w-6 h-6 text-amber-yellow animate-pulse" />
                </div>
              </div>
            </div>
            <h3 className="text-3xl font-bold font-poppins text-primary dark:text-accent mb-4">
              Extracting Text...
            </h3>
            <p className="text-xl text-muted-foreground mb-8">
              Our advanced OCR engine is analyzing your image
            </p>
            
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-6 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-primary to-accent h-4 rounded-full transition-all duration-500 ease-out shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-lg font-semibold text-primary dark:text-accent">
              {Math.round(progress)}% complete
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!extractedText) return null;

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border overflow-hidden glass-effect">
        <div className="p-8 border-b border-primary/10 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-2xl">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-poppins text-primary dark:text-accent">
                Extracted Text
              </h3>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={copyToClipboard}
                size="lg"
                variant="outline"
                className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white border-0 px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Copy className="w-4 h-4" />
                Copy
              </Button>
              <Button
                onClick={downloadAsText}
                size="lg"
                className="flex items-center gap-2 bg-mint-green hover:bg-mint-green/90 text-white px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border border-primary/10">
            <Textarea
              value={extractedText}
              readOnly
              className="min-h-[400px] resize-none border-0 p-0 focus-visible:ring-0 text-gray-800 dark:text-gray-200 bg-transparent text-lg leading-relaxed"
              placeholder="Extracted text will appear here..."
            />
          </div>
          {extractedText && (
            <div className="mt-6 flex justify-between items-center text-muted-foreground">
              <p className="text-lg">
                <span className="font-semibold text-primary">{extractedText.length}</span> characters • 
                <span className="font-semibold text-accent ml-2">{extractedText.split(/\s+/).length}</span> words
              </p>
              <div className="flex items-center gap-2 text-mint-green">
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">Ready to use!</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TextExtraction;
