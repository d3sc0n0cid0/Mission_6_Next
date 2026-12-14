import { notFound } from 'next/navigation.js';
import FormularioVotacion from './FormularioVotacion.jsx';

export default async function VotarPlato() {
  // 1. Llamamos al endpoint correcto: /api/votaciones
  const res = await fetch('http://localhost:3000/api/votaciones', {
    cache: 'no-store',
  });
  if(res.status===404){
    return notFound();
  }
  if (!res.ok) {
    throw new Error('Error al cargar las votaciones');
  }

  // 2. Guardamos el array en la variable "candidatos"
  const candidatos = await res.json();

  return (
    <div>
      <header className="animate-float-in relative bg-header-kirby bg-cover bg-center bg-no-repeat min-h-[500px] flex flex-col items-center justify-center text-center p-10 shadow">
        <div className="absolute inset-0 bg-cream/75 dark:bg-dream-bg/80"></div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold text-pink dark:text-star">
            Bienvenido a la página de votaciones
          </h1>
          <p className="text-cocoa dark:text-dream-text p-10">
            ¡Observa qué platos podrían llegar a las mesas de nuestro local y vota por los que más te gusten!
          </p>
        </div>
      </header>

      <main className="bg-stripePink bg-cream/10 dark:bg-dream-bg/30 bg-blend-overlay min-h-screen bg-size-[100%_100%] bg-center bg-no-repeat p-6 md:p-12 space-y-12">
        {/* 3. Pintamos el formulario cliente pasándole los candidatos */}
        <section className="relative">
          <FormularioVotacion candidatos={candidatos} />
        </section>

        {/* 4. Ranking con los votos actuales */}
        <section className="relative max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-center p-10 font-display dark:text-cream">
            ★ Vota Ahora ★
          </h2>
          <div className="text-1xl dark:text-cream text-center">
            <ul className="bg-cream dark:bg-cocoa text-lg dark:text-cream rounded-xl p-4 space-y-3">
              {candidatos.map((plato) => (
                <li
                  key={plato.id}
                  className="p-3 border border-pink/30 rounded-lg flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    {plato.imagen && (
                      <img
                        src={plato.imagen}
                        alt={plato.nombre}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                    )}
                    <span>{plato.nombre}</span>
                  </div>
                  <span className="font-bold text-pink dark:text-star">
                    {plato.votos} {plato.votos === 1 ? 'voto' : 'votos'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}