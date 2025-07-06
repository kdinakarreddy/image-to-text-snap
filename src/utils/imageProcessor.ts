
export class ImageProcessor {
  static preprocessImage(canvas: HTMLCanvasElement, options: {
    grayscale?: boolean;
    denoise?: boolean;
    threshold?: boolean;
    contrast?: number;
  } = {}): HTMLCanvasElement {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Apply grayscale
    if (options.grayscale !== false) {
      for (let i = 0; i < data.length; i += 4) {
        const gray = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
        data[i] = gray;     // Red
        data[i + 1] = gray; // Green  
        data[i + 2] = gray; // Blue
      }
    }
    
    // Apply contrast enhancement
    const contrast = options.contrast || 1.2;
    const factor = (259 * (contrast * 255 + 255)) / (255 * (259 - contrast * 255));
    
    for (let i = 0; i < data.length; i += 4) {
      data[i] = Math.min(255, Math.max(0, factor * (data[i] - 128) + 128));
      data[i + 1] = Math.min(255, Math.max(0, factor * (data[i + 1] - 128) + 128));
      data[i + 2] = Math.min(255, Math.max(0, factor * (data[i + 2] - 128) + 128));
    }
    
    // Apply threshold for better text recognition
    if (options.threshold !== false) {
      const threshold = 128;
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        const value = avg > threshold ? 255 : 0;
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }
  
  static cropImageToRegion(
    originalCanvas: HTMLCanvasElement, 
    region: { x: number; y: number; width: number; height: number }
  ): HTMLCanvasElement {
    const croppedCanvas = document.createElement('canvas');
    croppedCanvas.width = region.width;
    croppedCanvas.height = region.height;
    
    const ctx = croppedCanvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');
    
    ctx.drawImage(
      originalCanvas,
      region.x, region.y, region.width, region.height,
      0, 0, region.width, region.height
    );
    
    return croppedCanvas;
  }
}
