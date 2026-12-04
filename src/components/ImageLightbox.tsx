import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt?: string;
  caption?: string;
  onPrev?: () => void;
  onNext?: () => void;
  counterText?: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  onClose,
  imageSrc,
  imageAlt = 'Fotografía',
  caption,
  onPrev,
  onNext,
  counterText,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-w-5xl max-h-[90vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-12 right-0 left-0 flex items-center justify-between">
          {counterText ? (
            <span className="text-xs font-mono font-bold text-white/80 bg-white/10 px-3 py-1 rounded-full">
              {counterText}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer focus:outline-none"
            aria-label="Cerrar imagen"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="relative flex items-center justify-center">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              className="absolute left-2 sm:-left-14 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 transition-all cursor-pointer z-10"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <img
            src={imageSrc}
            alt={imageAlt}
            className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
            referrerPolicy="no-referrer"
          />

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="absolute right-2 sm:-right-14 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 transition-all cursor-pointer z-10"
              aria-label="Siguiente foto"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {caption && (
          <p className="mt-3 text-center text-xs sm:text-sm text-white/85 font-medium max-w-xl">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
};
