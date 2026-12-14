'use client';

import Link from 'next/link';

export default function Error({ error, reset }) {
  return (
    <div className="p-8 text-center space-y-4">
      <h2 className="text-2xl font-bold text-pink dark:text-star">
        ¡Oh no! Algo ha salido mal en Dream Land
      </h2>
      <p className="text-cocoa dark:text-cream">
        {error?.message || 'Ha ocurrido un error inesperado al cargar los datos.'}
      </p>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => reset()}
          className="bg-pink text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="border border-pink text-pink dark:text-star font-bold py-2 px-4 rounded-lg hover:bg-pink/10 transition"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}