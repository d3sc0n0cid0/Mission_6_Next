import { notFound } from 'next/navigation.js';
import FormularioVotacion from './FormularioVotacion.jsx';

export default async function VotarPlato() {

  const baseUrl =
    process.env.NODE_ENV === 'production'
      ? 'https://mission-6-next.vercel.app'
      : 'http://localhost:3000';

  const res = await fetch(`${baseUrl}/api/votaciones`, {
    cache: 'no-store',
  });

  if(res.status===404){
    return notFound();
  }
  if (!res.ok) {
    throw new Error('Error al cargar las votaciones');
  }

  const candidatos = await res.json();

  return (
    <div className='bg-stripePink bg-cream/10 dark:bg-dream-bg/30 bg-blend-overlay min-h-screen 
            bg-size-[100%_100%] bg-center bg-no-repeat p-6 md:p-12 p-6 bg-stripePink'>
        {/*Formulario cliente pasándole los candidatos */}
        <section className="relative">
          <FormularioVotacion candidatos={candidatos} />
        </section>

        {/*Ranking con los votos actuales */}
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
    </div>
  );
}