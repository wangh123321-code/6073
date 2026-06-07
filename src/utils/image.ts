import type { StickerInstance } from '@/types';

export interface FilterOption {
  id: string;
  name: string;
  description: string;
}

export const FILTERS: FilterOption[] = [
  { id: 'none', name: '原图', description: '保持图片原貌' },
  { id: 'cat_milk', name: '奶猫白', description: '明亮柔和，奶fufu的色调' },
  { id: 'cat_pink', name: '粉爪爪', description: '粉嫩温暖，充满少女心' },
  { id: 'cat_sunset', name: '夕阳猫', description: '温暖橙调，日落时分的慵懒' },
  { id: 'cat_night', name: '夜猫子', description: '深邃冷调，神秘优雅' },
  { id: 'cat_vintage', name: '复古喵', description: '怀旧胶片感，文艺范十足' },
  { id: 'cat_mint', name: '薄荷猫', description: '清新薄荷绿，夏日清凉' },
  { id: 'cat_honey', name: '蜂蜜猫', description: '暖黄蜂蜜色，甜蜜温馨' },
  { id: 'cat_lavender', name: '薰衣草猫', description: '梦幻紫色，浪漫优雅' },
  { id: 'cat_forest', name: '森林猫', description: '自然翠绿，生机勃勃' },
  { id: 'cat_candy', name: '糖果猫', description: '高饱和糖果色，活泼可爱' },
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

type FilterFunction = (data: Uint8ClampedArray, width: number, height: number) => void;

const catMilkFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.min(255, r * 1.08 + 15);
    g = Math.min(255, g * 1.06 + 12);
    b = Math.min(255, b * 1.05 + 18);

    const avg = (r + g + b) / 3;
    r = r * 0.85 + avg * 0.15;
    g = g * 0.85 + avg * 0.15;
    b = b * 0.85 + avg * 0.15;

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catPinkFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.min(255, r * 1.15 + 20);
    g = Math.min(255, g * 0.95 + 10);
    b = Math.min(255, b * 1.05 + 15);

    r = Math.min(255, r + (255 - r) * 0.15);
    b = Math.min(255, b + (255 - b) * 0.1);

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catSunsetFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.min(255, r * 1.25 + 10);
    g = Math.min(255, g * 1.05 - 10);
    b = Math.max(0, b * 0.75 - 20);

    r = Math.min(255, r + 30);
    g = Math.min(255, g + 15);

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catNightFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    const avg = (r + g + b) / 3;
    const threshold = 80;

    if (avg > threshold) {
      const factor = (avg - threshold) / (255 - threshold);
      r = Math.max(0, r - factor * 40);
      g = Math.max(0, g - factor * 30);
      b = Math.min(255, b + factor * 30);
    } else {
      r = Math.max(0, r * 0.8 - 10);
      g = Math.max(0, g * 0.85 - 5);
      b = Math.max(0, b * 0.95);
    }

    const contrast = 1.2;
    r = Math.min(255, Math.max(0, (r - 128) * contrast + 128));
    g = Math.min(255, Math.max(0, (g - 128) * contrast + 128));
    b = Math.min(255, Math.max(0, (b - 128) * contrast + 128));

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catVintageFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    const tr = 0.393 * r + 0.769 * g + 0.189 * b;
    const tg = 0.349 * r + 0.686 * g + 0.168 * b;
    const tb = 0.272 * r + 0.534 * g + 0.131 * b;

    r = Math.min(255, tr * 0.9 + 20);
    g = Math.min(255, tg * 0.9 + 15);
    b = Math.min(255, tb * 0.9 + 10);

    const contrast = 1.1;
    r = Math.min(255, Math.max(0, (r - 128) * contrast + 128));
    g = Math.min(255, Math.max(0, (g - 128) * contrast + 128));
    b = Math.min(255, Math.max(0, (b - 128) * contrast + 128));

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catMintFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.max(0, r * 0.9 - 10);
    g = Math.min(255, g * 1.15 + 20);
    b = Math.min(255, b * 1.1 + 25);

    const cyanMix = Math.min(r, g, b) * 0.2;
    r = Math.max(0, r - cyanMix);
    g = Math.min(255, g + cyanMix * 0.5);
    b = Math.min(255, b + cyanMix * 0.8);

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catHoneyFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.min(255, r * 1.2 + 15);
    g = Math.min(255, g * 1.05 + 10);
    b = Math.max(0, b * 0.8 - 15);

    const avg = (r + g + b) / 3;
    if (avg > 200) {
      const factor = (avg - 200) / 55;
      r = Math.min(255, r + factor * 20);
      g = Math.min(255, g + factor * 10);
    }

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catLavenderFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.min(255, r * 1.05 + 25);
    g = Math.max(0, g * 0.95 + 5);
    b = Math.min(255, b * 1.15 + 35);

    const blueMix = Math.min(r, g, b) * 0.15;
    r = Math.min(255, r + blueMix * 0.8);
    b = Math.min(255, b + blueMix);

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catForestFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = Math.max(0, r * 0.85 - 5);
    g = Math.min(255, g * 1.2 + 15);
    b = Math.max(0, b * 0.85 + 5);

    const greenMix = Math.min(r, g, b) * 0.25;
    r = Math.max(0, r - greenMix * 0.5);
    g = Math.min(255, g + greenMix);
    b = Math.max(0, b - greenMix * 0.3);

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const catCandyFilter: FilterFunction = (data) => {
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const saturationBoost = 1.3;

    if (max !== min) {
      const factor = (saturationBoost - 1) * ((max - (r + g + b) / 3) / (max - min));
      r = Math.min(255, Math.max(0, r + (r - (r + g + b) / 3) * factor));
      g = Math.min(255, Math.max(0, g + (g - (r + g + b) / 3) * factor));
      b = Math.min(255, Math.max(0, b + (b - (r + g + b) / 3) * factor));
    }

    r = Math.min(255, r * 1.1);
    g = Math.min(255, g * 1.1);
    b = Math.min(255, b * 1.1);

    const contrast = 1.15;
    r = Math.min(255, Math.max(0, (r - 128) * contrast + 128));
    g = Math.min(255, Math.max(0, (g - 128) * contrast + 128));
    b = Math.min(255, Math.max(0, (b - 128) * contrast + 128));

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
};

const filterMap: Record<string, FilterFunction | null> = {
  none: null,
  cat_milk: catMilkFilter,
  cat_pink: catPinkFilter,
  cat_sunset: catSunsetFilter,
  cat_night: catNightFilter,
  cat_vintage: catVintageFilter,
  cat_mint: catMintFilter,
  cat_honey: catHoneyFilter,
  cat_lavender: catLavenderFilter,
  cat_forest: catForestFilter,
  cat_candy: catCandyFilter,
};

export async function applyFilter(
  imageSrc: string,
  filterId: string,
  quality: number = 0.92
): Promise<string> {
  const startTime = performance.now();
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (!ctx) throw new Error('Canvas not supported');

  canvas.width = img.width;
  canvas.height = img.height;

  ctx.drawImage(img, 0, 0);

  const filterFn = filterMap[filterId];
  if (filterFn) {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    filterFn(imageData.data, canvas.width, canvas.height);
    ctx.putImageData(imageData, 0, 0);
  }

  const result = canvas.toDataURL('image/jpeg', quality);
  const endTime = performance.now();
  console.log(`Filter ${filterId} applied in ${(endTime - startTime).toFixed(2)}ms for ${img.width}x${img.height} image`);

  return result;
}

export function applyFilterToCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  filterId: string
): void {
  const filterFn = filterMap[filterId];
  if (filterFn) {
    const imageData = ctx.getImageData(0, 0, width, height);
    filterFn(imageData.data, width, height);
    ctx.putImageData(imageData, 0, 0);
  }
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

  return canvas.toDataURL('image/jpeg', 0.92);
}

export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export interface RenderStickersOptions {
  stickers: StickerInstance[];
  stickerMap: Map<string, HTMLImageElement | string>;
  canvasWidth: number;
  canvasHeight: number;
  scale?: number;
}

export function renderStickers(
  ctx: CanvasRenderingContext2D,
  options: RenderStickersOptions
): void {
  const { stickers, stickerMap, canvasWidth, canvasHeight, scale = 1 } = options;

  const sortedStickers = [...stickers].sort((a, b) => a.zIndex - b.zIndex);

  for (const sticker of sortedStickers) {
    const stickerSrc = stickerMap.get(sticker.stickerId);
    if (!stickerSrc) continue;

    const { x, y, scale: stickerScale, rotation } = sticker.transform;

    ctx.save();

    const centerX = x * canvasWidth * scale;
    const centerY = y * canvasHeight * scale;

    ctx.translate(centerX, centerY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(stickerScale * scale, stickerScale * scale);

    const baseSize = Math.min(canvasWidth, canvasHeight) * 0.2 * scale;

    if (typeof stickerSrc === 'string') {
      const svgImg = new Image();
      svgImg.src = stickerSrc;
      ctx.drawImage(svgImg, -baseSize / 2, -baseSize / 2, baseSize, baseSize);
    } else {
      ctx.drawImage(stickerSrc, -baseSize / 2, -baseSize / 2, baseSize, baseSize);
    }

    ctx.restore();
  }
}

export interface ExportImageOptions {
  imageSrc: string;
  filterId: string;
  rotation: number;
  flipX: boolean;
  flipY: boolean;
  stickers: StickerInstance[];
  stickerMap: Map<string, HTMLImageElement | string>;
  crop?: CropArea;
  quality?: number;
}

export async function exportEditedImage(
  options: ExportImageOptions
): Promise<string> {
  const {
    imageSrc,
    filterId,
    rotation,
    flipX,
    flipY,
    stickers,
    stickerMap,
    crop,
    quality = 0.92,
  } = options;

  const startTime = performance.now();
  const img = await loadImage(imageSrc);

  let outputWidth = crop ? crop.width : img.width;
  let outputHeight = crop ? crop.height : img.height;

  if (rotation === 90 || rotation === 270) {
    [outputWidth, outputHeight] = [outputHeight, outputWidth];
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (!ctx) throw new Error('Canvas not supported');

  canvas.width = outputWidth;
  canvas.height = outputHeight;

  ctx.save();
  ctx.translate(outputWidth / 2, outputHeight / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

  const sx = crop ? crop.x : 0;
  const sy = crop ? crop.y : 0;
  const sw = crop ? crop.width : img.width;
  const sh = crop ? crop.height : img.height;

  const drawWidth = rotation === 90 || rotation === 270 ? outputHeight : outputWidth;
  const drawHeight = rotation === 90 || rotation === 270 ? outputWidth : outputHeight;

  ctx.drawImage(img, sx, sy, sw, sh, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
  ctx.restore();

  applyFilterToCanvas(ctx, outputWidth, outputHeight, filterId);

  renderStickers(ctx, {
    stickers,
    stickerMap,
    canvasWidth: outputWidth,
    canvasHeight: outputHeight,
    scale: 1,
  });

  const result = canvas.toDataURL('image/jpeg', quality);
  const endTime = performance.now();
  console.log(`Image exported in ${(endTime - startTime).toFixed(2)}ms (${outputWidth}x${outputHeight})`);

  return result;
}

export function generateStickerPreview(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  imageSrc: string,
  filterId: string,
  stickers: StickerInstance[],
  stickerMap: Map<string, HTMLImageElement | string>
): void {
  ctx.clearRect(0, 0, width, height);

  const img = new Image();
  img.src = imageSrc;

  if (img.complete && img.naturalWidth > 0) {
    const scale = Math.min(width / img.width, height / img.height);
    const drawWidth = img.width * scale;
    const drawHeight = img.height * scale;
    const offsetX = (width - drawWidth) / 2;
    const offsetY = (height - drawHeight) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    applyFilterToCanvas(ctx, width, height, filterId);
    renderStickers(ctx, { stickers, stickerMap, canvasWidth: width, canvasHeight: height, scale });
  }
}
