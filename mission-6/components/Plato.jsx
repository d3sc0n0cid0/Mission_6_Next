import Link from 'next/link';

export default function Plato() {
  return (
    <Link href="/menu/kirby-burger" className="inline-block group">
      <img
        src="/images/burger.png"
        alt="Kirby Burger"
        className="rounded-lg transition-transform duration-200 group-hover:scale-105"
      />
    </Link>
  );
}