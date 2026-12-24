'use client';

import type { ReactNode } from 'react';
import { emitVariant } from './variant-sync';

/** Liên kết cuộn tới form và báo cho form biết quy cách vừa chọn. */
export default function VariantLink({
  href,
  variantId,
  className,
  children,
}: {
  href: string;
  variantId?: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} onClick={() => variantId && emitVariant(variantId)}>
      {children}
    </a>
  );
}
