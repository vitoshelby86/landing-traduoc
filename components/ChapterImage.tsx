import React from 'react';

/**
 * Ảnh ngắt chương (lookbook): mobile full-bleed; desktop thu gọn trong khung max-w-5xl, tỉ lệ 21:9, cao tối đa 380px, viền mảnh.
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
    <figure className="w-full md:mx-auto md:max-w-5xl md:px-8 md:py-6">
      <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[21/9] md:max-h-[380px] md:border md:border-[#b08d3c]/40">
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
