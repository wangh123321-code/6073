export interface FilterOption {
  id: string;
  name: string;
  filter: string;
}

export const FILTERS: FilterOption[] = [
  { id: 'none', name: '原图', filter: 'none' },
  { id: 'warm', name: '暖调', filter: 'sepia(0.2) saturate(1.2) brightness(1.05)' },
  { id: 'cool', name: '冷调', filter: 'hue-rotate(20deg) saturate(0.9) brightness(1.05)' },
  { id: 'vintage', name: '复古', filter: 'sepia(0.4) contrast(1.1) brightness(0.95)' },
  { id: 'grayscale', name: '黑白', filter: 'grayscale(1) contrast(1.1)' },
  { id: 'soft', name: '柔和', filter: 'brightness(1.1) contrast(0.9) saturate(0.8)' },
  { id: 'vivid', name: '鲜艳', filter: 'saturate(1.4) contrast(1.1) brightness(1.05)' },
  { id: 'sunset', name: '落日', filter: 'sepia(0.3) hue-rotate(-10deg) saturate(1.3)' },
  { id: 'forest', name: '森林', filter: 'hue-rotate(80deg) saturate(1.1) brightness(1.05)' },
  { id: 'candy', name: '糖果', filter: 'saturate(1.5) brightness(1.1) contrast(0.95)' },
];

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function applyFilter(
  imageSrc: string,
  filter: string
): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) throw new Error('Canvas not supported');
  
  canvas.width = img.width;
  canvas.height = img.height;
  
  ctx.filter = filter === 'none' ? 'none' : filter;
  ctx.drawImage(img, 0, 0);
  
  return canvas.toDataURL('image/jpeg', 0.9);
}

export async function cropImage(
  imageSrc: string,
  cropArea: CropArea,
  targetSize: { width: number; height: number } = { width: 800, height: 800 }
): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) throw new Error('Canvas not supported');
  
  canvas.width = targetSize.width;
  canvas.height = targetSize.height;
  
  ctx.drawImage(
    img,
    cropArea.x,
    cropArea.y,
    cropArea.width,
    cropArea.height,
    0,
    0,
    targetSize.width,
    targetSize.height
  );
  
  return canvas.toDataURL('image/jpeg', 0.9);
}

export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
