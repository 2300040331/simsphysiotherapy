import { lazy, Suspense } from 'react';

const CareerPathways = lazy(() => import('./CareerPathways'));

export function CareerTimeline() {
  return (
    <Suspense fallback={<div aria-busy="true" className="min-h-[75vh] bg-[#FAF9F5]" />}>
      <CareerPathways />
    </Suspense>
  );
}
