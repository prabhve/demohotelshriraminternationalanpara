'use client';

import React from 'react';
import {
  EnquiryForm,
  EnquiryFormProps,
  PrefilledBookingDraft,
} from './EnquiryForm';

export type { PrefilledBookingDraft };

export const WhatsAppBookingSection: React.FC<EnquiryFormProps> = (props) => {
  return <EnquiryForm {...props} />;
};
