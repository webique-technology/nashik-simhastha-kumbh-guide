'use client';

import dynamic from 'next/dynamic';

const KalashViewer = dynamic(() => import('./KalashViewer'), {
  ssr: false,
  loading: () => <div className="kalash-viewer" />,
});

export default function KalashViewerLoader() {
  return <KalashViewer />;
}
