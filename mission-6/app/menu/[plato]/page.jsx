// app/menu/[plato]/page.jsx
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetallePlatoPage({ params }) {
  const { plato } = await params;

  const res = await fetch(`http://localhost:3000/api/menu/${plato}`, {
    cache: 'no-store',
  });

  // Si el plato no existe, sale el not-found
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
      <div className="bg-cream/75 dark:bg-dream-bg/80 p-5 rounded-lg hover:scale-102 border-star hover:border-2">
        <h3 className="font-bold text-left p-2 text-pink dark:text-pink-dark">
          {datosPlato.nombre}
        </h3>
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 " >
          <p className=" text-cocoa dark:text-cream " >
            {datosPlato.descripcion}
          </p>
          <img 
            className="w-full h-auto rounded-lg object-cover" 
            src={datosPlato.imagen}
            alt={datosPlato.alt}
          />
          <p className="text-xl font-semibold my-2 text-center">{datosPlato.precio} €</p>
        </div>
      </div>
    </main>
  );
}