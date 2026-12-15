'use client';

import React from 'react';
import { Camera } from 'lucide-react';

interface SectionVisualCardProps {
  imageUrl?: string;
  alt: string;
  badgeText?: string;
}

export default function SectionVisualCard({ imageUrl, alt, badgeText }: SectionVisualCardProps) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#15251a]/10 bg-[#eef5e2]">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={alt}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#eef5e2] to-[#fbfaf3] p-4 text-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2c6e2a] shadow-sm">
            <Camera className="h-4 w-4" />
          </div>
          <p className="text-xs font-semibold text-[#15251a]">{alt}</p>
          <p className="text-[10px] text-[#4b5b4d]">Gắn URL ảnh traduoc.vn trong file data</p>
        </div>
      )}
      {badgeText && (
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#2c6e2a] shadow-sm">
          {badgeText}
        </span>
      )}
    </div>
  );
}
