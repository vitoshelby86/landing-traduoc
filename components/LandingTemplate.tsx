'use client';

import React from 'react';
import { LandingPageProps } from '@/types/landingLegacy';
import EditorialTemplate from './templates/EditorialTemplate';

export default function LandingTemplate(props: LandingPageProps) {
  return <EditorialTemplate {...props} />;
}
