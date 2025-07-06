
import React, { useEffect, useRef, useState } from 'react';
import { Canvas as FabricCanvas, Rect, FabricImage } from 'fabric';
import { Button } from '@/components/ui/button';
import { Crop, RotateCcw, Zap } from 'lucide-react';

interface RegionSelectorProps {
  imageFile: File;
  onRegionSelect: (region: { x: number; y: number; width: number; height: number } | null) => void;
  selectedRegion: { x: number; y: number; width: number; height: number } | null;
}

const RegionSelector: React.FC<RegionSelectorProps> = ({ 
  imageFile, 
  onRegionSelect, 
  selectedRegion 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');

  useEffect(() => {
    const url = URL.createObjectURL(imageFile);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  useEffect(() => {
    if (!canvasRef.current || !imageUrl) return;

    const img = new Image();
    img.onload = async () => {
      const canvas = new FabricCanvas(canvasRef.current!, {
        width: Math.min(600, img.width),
        height: Math.min(400, img.height * (Math.min(600, img.width) / img.width)),
        selection: false,
      });

      // Create and add background image using Fabric.js v6 API
      const fabricImg = await FabricImage.fromURL(imageUrl);
      fabricImg.set({
        scaleX: canvas.width! / img.width,
        scaleY: canvas.height! / img.height,
        selectable: false,
        evented: false,
      });
      
      canvas.add(fabricImg);
      canvas.sendObjectToBack(fabricImg);
      setFabricCanvas(canvas);
    };
    img.src = imageUrl;

    return () => {
      fabricCanvas?.dispose();
    };
  }, [imageUrl]);

  const startSelection = () => {
    if (!fabricCanvas) return;
    
    setIsSelecting(true);
    fabricCanvas.selection = true;
    
    let isDrawing = false;
    let selectionRect: Rect | null = null;
    let startX = 0;
    let startY = 0;

    const onMouseDown = async (e: any) => {
      isDrawing = true;
      const pointer = fabricCanvas.getPointer(e.e);
      startX = pointer.x;
      startY = pointer.y;
      
      // Clear existing selection rectangles
      const objects = fabricCanvas.getObjects();
      objects.forEach(obj => {
        if (obj instanceof Rect && obj !== fabricCanvas.getObjects()[0]) {
          fabricCanvas.remove(obj);
        }
      });
      
      selectionRect = new Rect({
        left: startX,
        top: startY,
        width: 0,
        height: 0,
        fill: 'rgba(79, 70, 229, 0.2)',
        stroke: '#4F46E5',
        strokeWidth: 3,
        strokeDashArray: [5, 5],
        selectable: false,
        evented: false,
      });
      
      fabricCanvas.add(selectionRect);
    };

    const onMouseMove = (e: any) => {
      if (!isDrawing || !selectionRect) return;
      
      const pointer = fabricCanvas.getPointer(e.e);
      const width = Math.abs(pointer.x - startX);
      const height = Math.abs(pointer.y - startY);
      
      selectionRect.set({
        left: Math.min(startX, pointer.x),
        top: Math.min(startY, pointer.y),
        width,
        height,
      });
      
      fabricCanvas.renderAll();
    };

    const onMouseUp = () => {
      if (!isDrawing || !selectionRect) return;
      
      isDrawing = false;
      const rect = selectionRect.getBoundingRect();
      
      if (rect.width > 10 && rect.height > 10) {
        onRegionSelect({
          x: Math.round(rect.left),
          y: Math.round(rect.top),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
      
      setIsSelecting(false);
      fabricCanvas.off('mouse:down', onMouseDown);
      fabricCanvas.off('mouse:move', onMouseMove);
      fabricCanvas.off('mouse:up', onMouseUp);
    };

    fabricCanvas.on('mouse:down', onMouseDown);
    fabricCanvas.on('mouse:move', onMouseMove);
    fabricCanvas.on('mouse:up', onMouseUp);
  };

  const clearSelection = async () => {
    if (!fabricCanvas) return;
    
    // Clear all objects
    fabricCanvas.clear();
    
    // Re-add background image
    const fabricImg = await FabricImage.fromURL(imageUrl);
    fabricImg.set({
      scaleX: fabricCanvas.width! / fabricImg.width!,
      scaleY: fabricCanvas.height! / fabricImg.height!,
      selectable: false,
      evented: false,
    });
    
    fabricCanvas.add(fabricImg);
    fabricCanvas.sendObjectToBack(fabricImg);
    fabricCanvas.renderAll();
    
    onRegionSelect(null);
    setIsSelecting(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border glass-effect overflow-hidden">
        <div className="p-6 border-b border-primary/10 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-xl">
                <Crop className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold font-poppins text-primary dark:text-accent">
                Select Text Region
              </h3>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={startSelection}
                disabled={isSelecting}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Zap className="w-4 h-4" />
                {isSelecting ? 'Selecting...' : 'Select Area'}
              </Button>
              <Button
                onClick={clearSelection}
                variant="outline"
                className="flex items-center gap-2 px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300"
              >
                <RotateCcw className="w-4 h-4" />
                Clear
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-4 border border-primary/10">
            <canvas ref={canvasRef} className="max-w-full border border-gray-300 rounded-lg" />
          </div>
          
          {selectedRegion && (
            <div className="mt-4 p-4 bg-mint-green/10 rounded-xl border border-mint-green/20">
              <p className="text-mint-green font-semibold text-center">
                ✨ Selected region: {selectedRegion.width} × {selectedRegion.height} pixels
              </p>
            </div>
          )}
          
          {isSelecting && (
            <div className="mt-4 p-4 bg-accent/10 rounded-xl border border-accent/20">
              <p className="text-accent font-medium text-center">
                🎯 Draw a rectangle around the text you want to extract
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegionSelector;
