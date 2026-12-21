'use client';

import React from 'react';

export function SpinningIsoSeal() {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
      <svg
        viewBox="0 0 140 140"
        className="animate-spin-slow absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id="sealPath"
            d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
          />
        </defs>
        <text fill="#2c6e2a" fontSize="9.2" fontWeight="700" letterSpacing="2.2">
          <textPath href="#sealPath">
            TRÀ SẠCH CHO NGƯỜI SÀNH • ISO 22000:2018 • VIETGAP •
          </textPath>
        </text>
      </svg>
      <div className="flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full border border-[#d6b86a] bg-[#eef5e2] text-center shadow-sm sm:h-[76px] sm:w-[76px]">
        <span className="font-serif text-sm font-bold leading-none text-[#2c6e2a]">ISO</span>
        <span className="mt-0.5 text-[11px] font-bold tracking-tight text-[#3f8c33]">
          22000:2018
        </span>
      </div>
    </div>
  );
}

interface RealPhotoSlotProps {
  src?: string;
  alt: string;
  label?: string;
  aspectClass?: string;
}

/** Khung ảnh thật: không có ảnh khớp slot thì ẩn hẳn (không ô trống, không nút upload). */
export function RealPhotoSlot({ src, alt, aspectClass = 'aspect-[4/3]' }: RealPhotoSlotProps) {
  if (!src) return null;
  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#eef5e2]`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}
