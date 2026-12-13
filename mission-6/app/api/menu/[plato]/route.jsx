import { NextResponse } from 'next/server';


if (!globalThis._menuKirby) {
  globalThis._menuKirby = [
    {
      slug: 'summer-kirby-burger',
      nombre: 'Summer Kirby Burger & Lemon Cream Pasta',
      descripcion:
        'The familiar Kirby burger is ready for summer too! A stylish, juicy burger topped off with sunglasses, served with refreshing lemon and rich gorgonzola pasta. This is a dish that lets you enjoy summer in Dream Land.',
      precio: 18.5,
      imagen: '/assets/img/Kirby_Cafe_Summer_Kirby_hamburger_&_Lemon_cream_pasta.jpg',
      alt: 'burger Kirby',
    },
    {
      slug: 'waddle-dee-hamburger',
      nombre: 'Waddle Dee Hamburger & Meat Sauce Pasta with steamed vegetables',
      descripcion:
        "The hardworking Waddle Dees have finally appeared as a Kirby Café burger! This is a healthy dish that's easy on the stomach, made with soy meat and avocado.",
      precio: 17.5,
      imagen: '/assets/img/Kirby_Cafe_Waddle_Dee_Hamburger_and_Meat_Sauce_Pasta_with_steamed_vegetables_2021.jpg'
,
      alt: 'burger Wadeldee',
    },
    {
      slug: 'popstar-curry',
      nombre: 'Popstar Curry Tailored with Plenty of Seafood',
      descripcion:
        'This squid-ink seafood curry is perfect for summer. Turmeric rice and rice flour are used to portray Popstar with two "rings".',
      precio: 16.0,
      imagen: '/assets/img/Kirby_Cafe_Popstar_Curry_Tailored_with_Plenty_of_Seafood.jpg',
      alt: 'curry',
    },
    {
      slug: 'whispy-woods-feast',
      nombre: "Whispy Woods' Energetic Feast Plate",
      descripcion:
        'This plate is a hearty feast. (Creamy spinach pasta, chicken teriyaki with apple ginger sauce, pilaf, potato salad, and a petit dessert.)',
      precio: 22.0,
      imagen: '/assets/img/Kirby_Cafe_Whispy_Woods_Feast_plate.jpg',
      alt: 'feast',
    },
  ];
}

export async function GET(request, { params }) {
  const { plato } = await params;
  const encontrado = globalThis._menuKirby.find((item) => item.slug === plato);

  if (!encontrado) {
    return NextResponse.json({ error: 'Plato no encontrado' }, { status: 404 });
  }

  return NextResponse.json(encontrado);
}