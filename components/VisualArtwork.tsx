'use client';

import React from 'react';
import { Camera, Upload } from 'lucide-react';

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
      <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border border-[#d6b86a] bg-[#eef5e2] text-center shadow-sm sm:h-16 sm:w-16">
        <span className="font-serif text-sm font-bold leading-none text-[#2c6e2a]">ISO</span>
        <span className="mt-0.5 text-[7.5px] font-bold tracking-wider text-[#3f8c33]">
          22000:2018
        </span>
      </div>
    </div>
  );
}

interface RealPhotoSlotProps {
  src?: string;
  alt: string;
  label: string;
  aspectClass?: string;
  onUpload?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploadText?: string;
}

export function RealPhotoSlot({
  src,
  alt,
  label,
  aspectClass = 'aspect-[4/3]',
  onUpload,
  uploadText = 'Tải ảnh thật',
}: RealPhotoSlotProps) {
  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#eef5e2]`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#eef5e2] via-[#fbfaf3] to-[#e3eed2] p-4 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2c6e2a] shadow-sm">
            <Camera className="h-4 w-4" />
          </div>
          <span className="text-[11px] font-semibold text-[#15251a]">{label}</span>
          <span className="text-[10px] text-[#4b5b4d]">Chờ gắn link traduoc.vn hoặc tải ảnh</span>
        </div>
      )}

      {onUpload && (
        <label className="absolute bottom-2.5 left-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#2c6e2a] shadow-sm backdrop-blur transition hover:bg-[#3f8c33] hover:text-white">
          <Upload className="h-3 w-3" />
          <span>{uploadText}</span>
          <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
        </label>
      )}
    </div>
  );
}
