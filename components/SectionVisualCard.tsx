'use client';

import React from 'react';

interface SectionVisualCardProps {
  imageUrl?: string;
  alt: string;
  badgeText?: string;
}

export default function SectionVisualCard({ imageUrl, alt, badgeText }: SectionVisualCardProps) {
  if (!imageUrl) return null;
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#15251a]/10 bg-[#eef5e2]">
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 hover:scale-105"
      />
      {badgeText && (
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#2c6e2a] shadow-sm">
          {badgeText}
        </span>
      )}
    </div>
  );
}
