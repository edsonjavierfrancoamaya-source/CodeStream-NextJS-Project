'use client';

import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
      <h2 className="text-2xl font-bold text-primary">Algo salió mal</h2>
      <p className="text-foreground/80">Ocurrió un error inesperado. Por favor, intenta de nuevo.</p>
      <Button onClick={reset}>Intentar de nuevo</Button>
    </div>
  );
}
