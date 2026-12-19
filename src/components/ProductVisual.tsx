import React, { useState } from 'react';
import { Product } from '../data/products';
import { Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductVisualProps {
  product: Product;
  className?: string;
  showBlueprintToggle?: boolean;
  aspect?: '16:9' | '4:3' | '1:1' | 'auto';
  onImageClick?: () => void;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = '',
  aspect = '4:3',
  onImageClick,
}) => {
  const images = product.images && product.images.length > 0
    ? product.images
    : [product.heroImage].filter(Boolean) as string[];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const { localizeProduct } = useLanguage();
  const loc = localizeProduct(product);

  const aspectClass =
    aspect === '16:9'
      ? 'aspect-[16/9]'
      : aspect === '4:3'
      ? 'aspect-[4/3]'
      : aspect === '1:1'
      ? 'aspect-square'
      : '';

  const useWhiteContain = product.model === 'X-21' || product.model === '9808' || product.model === '9806' || product.model === '9809';

  const objectPositionClass =
    product.model === 'TA-9801'
      ? 'object-[50%_88%]'
      : product.model === 'TA-9111'
      ? 'object-[0%_50%]'
      : 'object-center';

  const activeImage = images[currentIndex] || product.heroImage;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className={`relative overflow-hidden group bg-white ${aspectClass} ${className}`}>
      {activeImage && !imageError ? (
        <div
          key={activeImage}
          className="w-full h-full relative cursor-pointer bg-white overflow-hidden flex items-center justify-center"
          onClick={onImageClick}
        >
          <img
            src={activeImage}
            alt={loc.name}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${objectPositionClass} ${
              useWhiteContain ? 'object-contain bg-white' : 'object-cover'
            }`}
          />
          {!useWhiteContain && (
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}
        </div>
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 relative cursor-pointer select-none"
          onClick={onImageClick}
        >
          <div className="absolute inset-0 bg-[#F5F4F0]" />
          <span className="relative z-10 text-stone-500 font-semibold">{product.model}</span>
        </div>
      )}

      {/* Image Slider Navigation Arrows (shown on hover if multiple images/sets) */}
      {images.length > 1 && (
        <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <button
            type="button"
            onClick={handlePrev}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-md cursor-pointer pointer-events-auto transition-transform hover:scale-105"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-md cursor-pointer pointer-events-auto transition-transform hover:scale-105"
            aria-label="Next image"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Image Indicator Dots for sets with multiple photos */}
      {images.length > 1 && (
        <div className="absolute bottom-2.5 start-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {images.map((_, idx: number) => (
            <span
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentIndex ? 'bg-white w-3 shadow-xs' : 'bg-white/60'
              }`}
            />
          ))}
        </div>
      )}

      {/* Quick click zoom hint */}
      {onImageClick && (
        <button
          type="button"
          onClick={onImageClick}
          className="absolute bottom-3 end-3 z-20 p-2 bg-white/90 hover:bg-white text-stone-800 rounded-full shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          aria-label="Zoom image"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
