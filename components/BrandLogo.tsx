import React from 'react';
import { SHARED_BRAND_LOGO } from '@/data/companyAssets';

/**
 * Logo thương hiệu dùng chung (local, không hotlink traduoc.vn).
 *  - variant 'color': nền sáng · 'white': nền tối.
 *  - mark: chỉ biểu tượng (header gọn); mặc định logo đầy đủ.
 */
export default function BrandLogo({
  variant = 'color',
  mark = false,
  className = '',
  alt = 'Trà Dược Việt Nam',
}: {
  variant?: 'color' | 'white';
  mark?: boolean;
  className?: string;
  alt?: string;
}) {
  const src = mark
    ? variant === 'white'
      ? SHARED_BRAND_LOGO.markWhite
      : SHARED_BRAND_LOGO.markColor
    : variant === 'white'
      ? SHARED_BRAND_LOGO.white
      : SHARED_BRAND_LOGO.color;
  return <img src={src} alt={alt} className={`w-auto object-contain ${className}`} />;
}
