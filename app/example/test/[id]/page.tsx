// app/items/[id]/page.tsx
import { Suspense } from 'react';

export default function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      {/* Static UI renders immediately */}
      <h1>Item Details</h1>

      {/* Dynamic UI streams in once params resolve */}
      <Suspense fallback={<p>Loading details...</p>}>
        <div>
            { params.then(({ id }) => <p>Item ID: {id}</p>) }
        </div>
      </Suspense>
    </div>
  );
}