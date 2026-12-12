// app/menu/[plato]/not-found.jsx
import Link from 'next/link';

export default function PlatoNoEncontrado() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold mb-2">¡Kirby se ha comido este plato!</h2>
      <p className="mb-4">El plato que buscas no existe en nuestra carta.</p>
      <Link href="/" className="underline font-bold">
        Volver al inicio
      </Link>
    </div>
  );
}