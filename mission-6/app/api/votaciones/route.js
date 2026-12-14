import { NextResponse } from 'next/server';

if (!globalThis._votacionesKirby) {
  globalThis._votacionesKirby = [
    {
      id: '1',
      nombre: 'Kirbys Cool Pancake Sandwich',
      imagen: '/assets/img/Kirbys_Cool_Pancake_Sandwich_image.jpg',
      votos: 5,
    },
    {
      id: '2',
      nombre: 'Kirby Cafe Mouthful Mode Crystal Car Mouth Cake',
      imagen: '/assets/img/Kirby_Cafe_Mouthful_Mode_Crystal_Car_Mouth_Cake.jpg',
      votos: 5,
    },
    {
      id: '3',
      nombre: 'Kirby Cafe Kirbys hot gratin bowl',
      imagen: '/assets/img/Kirby_Cafe_Kirbys_hot_gratin_bowl.jpg',
      votos: 3,
    },
  ];
}

// GET /api/votaciones -> Devuelve los platos candidatos y sus votos
export async function GET() {
  return NextResponse.json(globalThis._votacionesKirby);
}

// POST /api/votaciones -> Suma +1 voto al plato elegido
export async function POST(request) {
  const body = await request.json();

  if (!body.votacion) {
    return NextResponse.json(
      { error: 'Debes seleccionar un plato para votar' },
      { status: 400 }
    );
  }

  const platoElegido = globalThis._votacionesKirby.find(
    (p) => p.id === String(body.votacion)
  );

  if (!platoElegido) {
    return NextResponse.json(
      { error: 'El plato seleccionado no existe' },
      { status: 404 }
    );
  }

  platoElegido.votos += 1;

  return NextResponse.json(platoElegido, { status: 200 });
}