'use client'
import Link from 'next/link';
import BotonTema from './BotonTema';
import { usePathname } from 'next/navigation';

export default function Nav() {

  const pathName = usePathname();

  return (
        <nav className="flex flex-wrap items-center justify-between p-4 border-b-2 border-cocoa/20 bg-pink shadow dark:bg-pink-dark dark:text-cream dark:border-cocoa">
        <span className="text-xl font-bold"> ★ Kirby caffe ★</span>
            <ul className="flex gap-6 flex-wrap">
                <li>
                    <Link href="/"
                        className={`hover:text-cream italic dark:hover:text-star ${
                            pathName === '/' ? 'border-b-2 border-black font-bold dark:border-white' : ''
                    }`} >
                        Página Principal
                    </Link>
                </li>
                <li>
                <Link href="/VotarPlato"
                    className={`hover:text-cream italic dark:hover:text-star ${
                        pathName === '/VotarPlato' ? 'border-b-2 border-black font-bold dark:border-white' : ''
                    }`} >
                    Votar Plato
                </Link>
                </li>
                <li>
                    <p>Teléfono: 699 XX XX XX</p>
                </li>
                <BotonTema/>
            </ul>
        </nav>
  );
}