import React from 'react';

/**
 * Ảnh ngắt chương (lookbook): full-bleed, không chữ, không khung.
 * Không có ảnh → không render gì (không để ô trống).
 */
export default function ChapterImage({
  src,
  alt = '',
  caption,
  tone = 'light',
}: {
  src?: string;
  alt?: string;
  caption?: string;
  tone?: 'light' | 'dark';
}) {
  if (!src) return null;
  return (
    <figure className="w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[16/9]">
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      </div>
      {caption && (
        <figcaption
          className={`px-4 pt-3 text-center text-[11px] uppercase tracking-[0.18em] ${
            tone === 'dark' ? 'text-[#e8d59b]' : 'text-[#b08d3c]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
