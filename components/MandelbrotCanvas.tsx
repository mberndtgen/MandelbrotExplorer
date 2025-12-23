
import React, { useEffect, useRef, useState } from 'react';
import p5 from 'p5';
import { Bounds } from '../types';

interface MandelbrotCanvasProps {
  bounds: Bounds;
  iterations: number;
  onZoomIn: (newBounds: Bounds) => void;
}

export const MandelbrotCanvas: React.FC<MandelbrotCanvasProps> = ({ bounds, iterations, onZoomIn }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Instance = useRef<p5 | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Use a ref to sync bounds and iterations to the p5 sketch without re-initializing p5
  const currentBoundsRef = useRef(bounds);
  const currentIterRef = useRef(iterations);

  useEffect(() => {
    currentBoundsRef.current = bounds;
    currentIterRef.current = iterations;
    if (p5Instance.current) {
        // Trigger a redraw in p5 when props change
        (p5Instance.current as any).triggerRedraw();
    }
  }, [bounds, iterations]);

  useEffect(() => {
    if (!containerRef.current) return;

    const sketch = (p: p5) => {
      let isDrawingRect = false;
      let startX = 0;
      let startY = 0;
      let currentX = 0;
      let currentY = 0;
      let needsRedraw = true;
      let mandelbrotBuffer: p5.Graphics;

      (p as any).triggerRedraw = () => {
        needsRedraw = true;
      };

      p.setup = () => {
        const container = containerRef.current!;
        p.createCanvas(container.clientWidth, container.clientHeight);
        mandelbrotBuffer = p.createGraphics(p.width, p.height);
        mandelbrotBuffer.pixelDensity(1);
        p.pixelDensity(1);
        p.noSmooth();
        setIsLoading(false);
      };

      p.windowResized = () => {
        const container = containerRef.current!;
        p.resizeCanvas(container.clientWidth, container.clientHeight);
        mandelbrotBuffer = p.createGraphics(p.width, p.height);
        mandelbrotBuffer.pixelDensity(1);
        needsRedraw = true;
      };

      const calculateMandelbrot = () => {
        mandelbrotBuffer.loadPixels();
        const { minR, maxR, minI, maxI } = currentBoundsRef.current;
        const maxIter = currentIterRef.current;

        const w = mandelbrotBuffer.width;
        const h = mandelbrotBuffer.height;

        for (let x = 0; x < w; x++) {
          for (let y = 0; y < h; y++) {
            // Map pixel coordinates to the complex plane
            let a = p.map(x, 0, w, minR, maxR);
            let b = p.map(y, 0, h, minI, maxI);

            let ca = a;
            let cb = b;
            let n = 0;

            while (n < maxIter) {
              let aa = a * a;
              let bb = b * b;
              let twoab = 2.0 * a * b;
              a = aa - bb + ca;
              b = twoab + cb;
              if (aa + bb > 4.0) break;
              n++;
            }

            // Coloring logic
            const pixIndex = (x + y * w) * 4;
            if (n === maxIter) {
              mandelbrotBuffer.pixels[pixIndex] = 0;
              mandelbrotBuffer.pixels[pixIndex + 1] = 0;
              mandelbrotBuffer.pixels[pixIndex + 2] = 0;
              mandelbrotBuffer.pixels[pixIndex + 3] = 255;
            } else {
              const color = colorFromIter(n, maxIter);
              mandelbrotBuffer.pixels[pixIndex] = color[0];
              mandelbrotBuffer.pixels[pixIndex + 1] = color[1];
              mandelbrotBuffer.pixels[pixIndex + 2] = color[2];
              mandelbrotBuffer.pixels[pixIndex + 3] = 255;
            }
          }
        }
        mandelbrotBuffer.updatePixels();
        needsRedraw = false;
      };

      const colorFromIter = (n: number, max: number): [number, number, number] => {
        if (n === max) return [0, 0, 0];
        const t = n / max;
        const r = Math.floor(9 * (1 - t) * t * t * t * 255);
        const g = Math.floor(15 * (1 - t) * (1 - t) * t * t * 255);
        const b = Math.floor(8.5 * (1 - t) * (1 - t) * (1 - t) * t * 255);
        return [r, g, b];
      };

      p.draw = () => {
        if (needsRedraw) {
          calculateMandelbrot();
        }

        // Always draw the pre-calculated Mandelbrot buffer
        p.image(mandelbrotBuffer, 0, 0);

        // Overlay the selection frame if dragging
        if (isDrawingRect) {
          p.push();
          const w = currentX - startX;
          const h = (w * p.height) / p.width;
          
          // Outer dark stroke for visibility on light areas
          p.noFill();
          p.stroke(0, 0, 0, 180);
          p.strokeWeight(3);
          p.rect(startX, startY, w, h);
          
          // Inner light stroke for visibility on dark areas
          p.stroke(255, 255, 255, 255);
          p.strokeWeight(1);
          p.rect(startX, startY, w, h);
          
          // Sharp corner accents to make it look like a viewfinder
          const markerSize = Math.min(15, Math.abs(w) * 0.3);
          if (Math.abs(w) > 5) {
            p.strokeWeight(2.5);
            const sw = Math.sign(w);
            const sh = Math.sign(h);
            
            // Corner Top-Left (relative to start)
            p.line(startX, startY, startX + sw * markerSize, startY);
            p.line(startX, startY, startX, startY + sh * markerSize);
            
            // Corner Bottom-Right
            p.line(startX + w, startY + h, startX + w - sw * markerSize, startY + h);
            p.line(startX + w, startY + h, startX + w, startY + h - sh * markerSize);
          }
          
          p.pop();
        }
      };

      p.mousePressed = () => {
        if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;
        isDrawingRect = true;
        startX = p.mouseX;
        startY = p.mouseY;
        currentX = p.mouseX;
        currentY = p.mouseY;
      };

      p.mouseDragged = () => {
        if (!isDrawingRect) return;
        currentX = p.mouseX;
        currentY = p.mouseY;
      };

      p.mouseReleased = () => {
        if (!isDrawingRect) return;
        isDrawingRect = false;

        const w = currentX - startX;
        if (Math.abs(w) < 5) return; 

        const h = (w * p.height) / p.width;
        
        const { minR, maxR, minI, maxI } = currentBoundsRef.current;
        
        const newMinR = p.map(Math.min(startX, startX + w), 0, p.width, minR, maxR);
        const newMaxR = p.map(Math.max(startX, startX + w), 0, p.width, minR, maxR);
        const newMinI = p.map(Math.min(startY, startY + h), 0, p.height, minI, maxI);
        const newMaxI = p.map(Math.max(startY, startY + h), 0, p.height, minI, maxI);

        onZoomIn({
          minR: newMinR,
          maxR: newMaxR,
          minI: newMinI,
          maxI: newMaxI
        });
      };
    };

    try {
      p5Instance.current = new p5(sketch, containerRef.current);
    } catch (e) {
      console.error("p5 failed to initialize:", e);
    }

    return () => {
      p5Instance.current?.remove();
    };
  }, [onZoomIn]);

  return (
    <div ref={containerRef} className="w-full h-full cursor-crosshair bg-black select-none">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-blue-400 font-medium animate-pulse">Initializing Fractals...</p>
          </div>
        </div>
      )}
    </div>
  );
};
