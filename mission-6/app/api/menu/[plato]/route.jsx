import { NextResponse } from 'next/server';

if (!globalThis._menuKirby) {
  globalThis._menuKirby = [
    {
      slug: 'summer-kirby-burger',
      nombre: 'Summer Kirby Burger & Lemon Cream Pasta',
      descripcion:
        'The familiar Kirby burger is ready for summer too! A stylish, juicy burger topped off with sunglasses, served with refreshing lemon and rich gorgonzola pasta. This is a dish that lets you enjoy summer in Dream Land.',
      precio: 18.5,
      imagen: '/images/burger.png',
      alt: 'burger Kirby',
    },
    {
      slug: 'waddle-dee-hamburger',
      nombre: 'Waddle Dee Hamburger & Meat Sauce Pasta with steamed vegetables',
      descripcion:
        "The hardworking Waddle Dees have finally appeared as a Kirby Café burger! This is a healthy dish that's easy on the stomach, made with soy meat and avocado.",
      precio: 17.5,
      imagen: '/images/burger2.png',
      alt: 'burger Wadeldee',
    },
    {
      slug: 'popstar-curry',
      nombre: 'Popstar Curry Tailored with Plenty of Seafood',
      descripcion:
        'This squid-ink seafood curry is perfect for summer. Turmeric rice and rice flour are used to portray Popstar with two "rings".',
      precio: 16.0,
      imagen: '/images/curry.png',
      alt: 'curry',
    },
    {
      slug: 'whispy-woods-feast',
      nombre: "Whispy Woods' Energetic Feast Plate",
      descripcion:
        'This plate is a hearty feast. (Creamy spinach pasta, chicken teriyaki with apple ginger sauce, pilaf, potato salad, and a petit dessert.)',
      precio: 22.0,
      imagen: '/images/feast.png',
      alt: 'feast',
    },
  ];
}

// GET /api/menu -> Devuelve la lista completa
export async function GET() {
  return NextResponse.json(globalThis._menuKirby);
}
