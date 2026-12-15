'use client';

import React from 'react';
import { LandingPageProps } from '@/types/landing';
import EditorialTemplate from './templates/EditorialTemplate';
import FestiveTemplate from './templates/FestiveTemplate';

export default function LandingTemplate(props: LandingPageProps) {
  if (props.template === 'festive') {
    return <FestiveTemplate {...props} />;
  }
  return <EditorialTemplate {...props} />;
}
