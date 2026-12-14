// app/menu/[plato]/not-found.jsx
import Link from 'next/link';

export default function PlatoNoEncontrado() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold mb-2">¡Kirby se ha comido esta página!</h2>
      <Link href="/" className="underline font-bold">
        Volver al inicio
      </Link>
    </div>
  );
}