"use client";

import dynamic from 'next/dynamic';

const RequestQuoteModal = dynamic(() => import('@/components/request-quote-modal'), { ssr: false });

export default function RequestQuoteModalLazy() {
  return <RequestQuoteModal />;
}
