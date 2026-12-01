'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import CloudinaryImage from '@/components/ui/CloudinaryImage';
import { ChevronLeft, ChevronRight, X, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyImage {
  url: string;
  isMain?: boolean;
}

interface PropertyGalleryProps {
  title: string;
  images: PropertyImage[];
  mainImageFallback: string;
}

/** Fotos no carrossel do celular antes do cartão "ver todas" */
const MOBILE_STRIP = 8;

export function PropertyGallery({ title, images, mainImageFallback }: PropertyGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [stripIndex, setStripIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; t: number } | null>(null);

  useEffect(() => setMounted(true), []);

  const allImages = images && images.length > 0 ? images : [{ url: mainImageFallback }];
  const mainImg = allImages.find((img) => img.isMain) || allImages[0];
  const mainIdx = allImages.indexOf(mainImg);
  const totalCount = allImages.length;

  const openAt = (idx: number) => {
    setAnimate(true);
    setCurrentIndex(idx);
    setIsOpen(true);
  };

  const step = useCallback((delta: number, withMotion: boolean) => {
    setAnimate(withMotion);
    setCurrentIndex((idx) => (idx + delta + totalCount) % totalCount);
  }, [totalCount]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') setIsOpen(false);
      if (e.key === 'ArrowRight') step(1, false);
      if (e.key === 'ArrowLeft') step(-1, false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, step]);

  /* Arrastar: a foto acompanha o dedo 1:1; solta por distância ou velocidade */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current || totalCount < 2) return;
    drag.current = { x: e.clientX, t: performance.now() };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (track.current) track.current.style.transition = 'none';
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (drag.current && track.current) track.current.style.transform = `translateX(${e.clientX - drag.current.x}px)`;
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    const dx = e.clientX - start.x;
    const velocity = Math.abs(dx) / (performance.now() - start.t);
    const passed = Math.abs(dx) > e.currentTarget.clientWidth * 0.3 || (velocity > 0.11 && Math.abs(dx) > 20);
    if (track.current) {
      track.current.style.transition = '';
      track.current.style.transform = '';
    }
    if (e.type === 'pointerup' && passed) step(dx < 0 ? 1 : -1, true);
  };

  /* ── VISUALIZADOR ─────────────────────────────────────────── */
  const pill = 'btn btn-glass';
  const modal = isOpen ? (
    <div role="dialog" aria-modal="true" aria-label={`Fotos: ${title}`} className="animate-fade-in fixed inset-0 z-[99999] flex flex-col bg-[#04121b] text-white">
      <div className="flex shrink-0 items-center justify-between px-5 py-3">
        <span className="text-sm tabular-nums text-white/80">{currentIndex + 1} de {totalCount}</span>
        <button type="button" onClick={() => setIsOpen(false)} className={pill} autoFocus>
          <X size={18} aria-hidden="true" /> Fechar
        </button>
      </div>

      <div
        className="relative flex-1 touch-pan-y select-none overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div ref={track} className="absolute inset-0 transition-transform duration-[280ms] ease-drawer">
          <div key={currentIndex} className={cn('absolute inset-0', animate && 'animate-fade-in')}>
            <CloudinaryImage
              size="full"
              src={allImages[currentIndex].url}
              alt={`${title} - Foto ${currentIndex + 1}`}
              fill
              draggable={false}
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
        </div>
      </div>

      {totalCount > 1 && (
        <div className="shrink-0 px-5 pt-4 pb-[calc(20px+env(safe-area-inset-bottom))]">
          <div className="flex justify-center gap-3">
            <button type="button" onClick={(e) => step(-1, e.detail > 0)} className={pill}>
              <ChevronLeft size={18} aria-hidden="true" /> Anterior
            </button>
            <button type="button" onClick={(e) => step(1, e.detail > 0)} className={pill}>
              Próxima <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="mx-auto mt-4 hidden max-w-full gap-2 overflow-x-auto md:flex md:w-fit">
            {allImages.map((img, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Foto ${i + 1}`}
                aria-current={i === currentIndex}
                onClick={() => setCurrentIndex(i)}
                className={cn(
                  'relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity duration-150',
                  i === currentIndex ? 'border-latao-claro opacity-100' : 'border-transparent opacity-45 hover:opacity-100',
                )}
              >
                <CloudinaryImage size="thumbnail" src={img.url} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  ) : null;

  /* ── GRADE ────────────────────────────────────────────────── */
  const small = allImages.filter((_, i) => i !== mainIdx).slice(0, 4);
  const columns = small.length === 0 ? 'grid-cols-1' : small.length <= 2 ? 'grid-cols-[2fr_1fr]' : 'grid-cols-[2fr_1fr_1fr]';
  const photo = 'object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] move-safe';

  const tile = (img: PropertyImage, idx: number, className: string, showAll: boolean) => (
    <button
      key={idx}
      type="button"
      onClick={() => openAt(idx)}
      aria-label={`Abrir foto ${idx + 1}`}
      className={cn('group relative min-h-0 overflow-hidden', className)}
    >
      <CloudinaryImage
        size={idx === mainIdx ? 'full' : 'list'}
        src={img.url}
        alt={`${title} - Foto ${idx + 1}`}
        fill
        sizes={idx === mainIdx ? '(max-width: 1320px) 60vw, 700px' : '25vw'}
        className={photo}
        priority={idx === mainIdx}
      />
      {showAll && (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-primary/65 text-sm font-semibold text-white">
          <Camera size={20} aria-hidden="true" />
          Ver as {totalCount} fotos
        </span>
      )}
    </button>
  );

  return (
    <>
      <div className="w-full select-none">
        {/* Computador */}
        <div className={cn('hidden h-[clamp(360px,62vh,620px)] gap-2 overflow-hidden rounded-2xl bg-linha md:grid', columns, small.length > 1 && 'grid-rows-2')}>
          {tile(mainImg, mainIdx, small.length > 1 ? 'row-span-2' : '', false)}
          {small.map((img, i) =>
            tile(
              img,
              allImages.indexOf(img),
              // com 3 fotos pequenas, a última ocupa as duas colunas
              small.length === 3 && i === 2 ? 'col-span-2' : '',
              i === small.length - 1 && totalCount > small.length + 1,
            ),
          )}
        </div>

        {/* Celular: carrossel de ponta a ponta */}
        <div className="-mx-[clamp(20px,5vw,64px)] md:hidden">
          <div
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onScroll={(e) => setStripIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          >
            {allImages.slice(0, MOBILE_STRIP).map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => openAt(i)}
                aria-label={`Abrir foto ${i + 1}`}
                className="relative aspect-[4/3] w-full shrink-0 snap-center overflow-hidden bg-linha"
              >
                <CloudinaryImage
                  size="list"
                  src={img.url}
                  alt={`${title} - Foto ${i + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between px-[clamp(20px,5vw,64px)] py-1">
            <button type="button" onClick={() => openAt(0)} className="link-sublinhado my-2 text-sm">
              Ver as {totalCount} fotos
            </button>
            <span className="text-[13px] tabular-nums text-texto">
              {Math.min(stripIndex + 1, totalCount)} de {totalCount}
            </span>
          </div>
        </div>
      </div>

      {/* Lightbox Portal */}
      {mounted && modal && createPortal(modal, document.body)}

    </>
  );
}
