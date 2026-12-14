'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const esquemaPlato = z.object({
  votacion: z.string({ message: 'Debes elegir un plato' }).min(1, 'Debes elegir un plato'),
});

export default function FormularioVotacion({ candidatos }) {
  const router = useRouter();
  const [mensajeExito, setMensajeExito] = useState('');
  const [errorServidor, setErrorServidor] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquemaPlato),
  });

  async function onSubmit(datos) {
    setMensajeExito('');
    setErrorServidor('');

    try {
      const res = await fetch('/api/votaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });

      const resultado = await res.json();

      if (!res.ok) {
        throw new Error(resultado.error || 'Error al subir tu voto');
      }

      setMensajeExito(`¡Voto registrado para ${resultado.nombre}!`);
      reset();
      router.refresh(); // Actualiza los contadores de votos en la página
    } catch (err) {
      setErrorServidor(err.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl mx-auto bg-cream/80 dark:bg-dream-bg/80 p-6 rounded-xl border-2 border-star space-y-4"
    >
      <h2 className="text-2xl font-bold text-pink dark:text-pink-dark text-center">
        ¡Vota por uno de los platos nuevos!
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {candidatos.map((plato) => (
          <label
            key={plato.id}
            className="cursor-pointer border-2 border-pink/30 has-[:checked]:border-pink has-[:checked]:bg-pink/10 rounded-lg p-3 flex flex-col items-center text-center transition"
          >
            <img
              src={plato.imagen}
              alt={plato.nombre}
              className="w-24 h-24 object-cover rounded-lg mb-2"
            />
            <input
              type="radio"
              value={plato.id}
              {...register('votacion')}
              className="mb-1 accent-pink"
            />
            <span className="font-semibold text-sm text-cocoa dark:text-cream">
              {plato.nombre}
            </span>
          </label>
        ))}
      </div>

      {errors.votacion && (
        <p className="text-red-500 text-sm text-center font-semibold" role="alert">
          {errors.votacion.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-pink text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 disabled:opacity-50 transition"
      >
        {isSubmitting ? 'Enviando...' : 'Enviar voto'}
      </button>

      {mensajeExito && (
        <p className="text-green-600 font-semibold text-center" role="alert">
          {mensajeExito}
        </p>
      )}
      {errorServidor && (
        <p className="text-red-500 font-semibold text-center" role="alert">
          {errorServidor}
        </p>
      )}
    </form>
  );
}