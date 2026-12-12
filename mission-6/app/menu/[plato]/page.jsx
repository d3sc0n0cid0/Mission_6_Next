// app/menu/[plato]/page.jsx
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetallePlatoPage({ params }) {
  const { plato } = await params;

  const res = await fetch(`http://localhost:3000/api/menu/${plato}`, {
    cache: 'no-store',
  });

  // Si el plato no existe, salta tu archivo app/menu/[plato]/not-found.jsx
  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Error al cargar el plato');
  }

  const datosPlato = await res.json();

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <Link href="/" className="underline mb-4 inline-block">
        ← Volver al inicio
      </Link>
      <img
        src={datosPlato.imagen}
        alt={datosPlato.alt}
        className="w-full h-auto rounded-lg mb-4"
      />
      <h1 className="text-3xl font-bold text-pink">{datosPlato.nombre}</h1>
      <p className="text-xl font-semibold my-2">{datosPlato.precio} €</p>
      <p className="text-cocoa dark:text-cream">{datosPlato.descripcion}</p>
    </main>
  );
}