'use client';

import ZiyoratgohDetail from './ZiyoratgohDetail';

export default function ZiyoratgohPage({ params }: { params: { id: string } }) {
  return <ZiyoratgohDetail params={params} />;
}