import * as THREE from 'three';

import type { Season, TigerVariant } from '../../game/types';

// Procedural Bengal (orange-black) OR Royal White (white-black) tiger fur texture
export function createTigerFurTexture(variant: TigerVariant = 'bengal'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (variant === 'white') {
    grad.addColorStop(0, '#cfd8e3');
    grad.addColorStop(0.42, '#eef3f8');
    grad.addColorStop(0.8, '#f8fafc');
    grad.addColorStop(1, '#ffffff');
  } else {
    grad.addColorStop(0, '#c76114');
    grad.addColorStop(0.45, '#e87f24');
    grad.addColorStop(0.8, '#f09c3e');
    grad.addColorStop(1, '#f4e6d0');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle fur grain noise
  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle =
      variant === 'white'
        ? Math.random() > 0.5
          ? 'rgba(255,255,255,0.16)'
          : 'rgba(120,135,155,0.10)'
        : Math.random() > 0.5
        ? 'rgba(255,220,170,0.08)'
        : 'rgba(60,25,5,0.08)';
    ctx.fillRect(x, y, 2, 6);
  }

  // Natural jagged dark stripes
  ctx.fillStyle = variant === 'white' ? '#1c2128' : '#19130f';
  const stripePositions = [28, 72, 118, 162, 208, 255, 298, 344, 392, 440, 484];
  stripePositions.forEach((bx, idx) => {
    ctx.beginPath();
    const w = 10 + (idx % 3) * 4;
    ctx.moveTo(bx - w * 0.5, 0);
    for (let y = 0; y <= 410; y += 34) {
      const jitter = Math.sin(y * 0.05 + idx * 1.7) * 9;
      ctx.lineTo(bx + jitter + w * 0.45, y);
    }
    ctx.lineTo(bx, 430);
    for (let y = 410; y >= 0; y -= 34) {
      const jitter = Math.sin(y * 0.05 + idx * 1.7) * 9;
      ctx.lineTo(bx + jitter - w * 0.55, y);
    }
    ctx.closePath();
    ctx.fill();

    // Small fork stripe
    if (idx % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(bx + 12, 110);
      ctx.quadraticCurveTo(bx + 26, 160, bx + 18, 230);
      ctx.quadraticCurveTo(bx + 14, 175, bx + 12, 110);
      ctx.fill();
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Seasonal forest floor dappled texture
export function createForestGroundTexture(season: Season = 'summer'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const palette =
    season === 'spring'
      ? { base: '#284a2a', a: 'rgba(74, 145, 72, 0.36)', b: 'rgba(24, 52, 28, 0.34)', c: 'rgba(130, 180, 90, 0.25)' }
      : season === 'autumn'
      ? { base: '#3d3420', a: 'rgba(148, 86, 36, 0.38)', b: 'rgba(92, 52, 22, 0.35)', c: 'rgba(186, 126, 46, 0.28)' }
      : season === 'rainy'
      ? { base: '#1a2d28', a: 'rgba(34, 66, 60, 0.4)', b: 'rgba(14, 26, 26, 0.45)', c: 'rgba(66, 102, 108, 0.22)' }
      : { base: '#253f24', a: 'rgba(58, 104, 48, 0.36)', b: 'rgba(22, 42, 24, 0.38)', c: 'rgba(98, 92, 42, 0.22)' };

  ctx.fillStyle = palette.base;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 6 + Math.random() * 24;
    ctx.fillStyle =
      Math.random() > 0.55 ? palette.a : Math.random() > 0.3 ? palette.b : palette.c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle =
      season === 'autumn'
        ? Math.random() > 0.5
          ? 'rgba(220, 130, 50, 0.24)'
          : 'rgba(140, 48, 28, 0.2)'
        : season === 'spring'
        ? Math.random() > 0.5
          ? 'rgba(140, 210, 110, 0.25)'
          : 'rgba(244, 143, 177, 0.16)'
        : Math.random() > 0.5
        ? 'rgba(92, 132, 68, 0.22)'
        : 'rgba(15, 25, 16, 0.22)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Chennai Zoo vintage arched sign canvas texture
export function createSignTexture(text: string, bg: string, fg: string, border: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 112);

  ctx.fillStyle = fg;
  ctx.font = 'bold 54px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Highway asphalt road texture
export function createRoadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#252930';
  ctx.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(Math.random() * 256, Math.random() * 512, 3, 3);
  }

  // Edge solid yellow/white lines
  ctx.fillStyle = 'rgba(235, 220, 175, 0.78)';
  ctx.fillRect(10, 0, 5, 512);
  ctx.fillRect(241, 0, 5, 512);

  // Dashed center line
  ctx.fillStyle = 'rgba(250, 204, 21, 0.85)';
  for (let y = 16; y < 512; y += 72) {
    ctx.fillRect(124, y, 8, 38);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
