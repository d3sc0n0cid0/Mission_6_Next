'use client';

import { useEffect } from 'react';

export default function BotonTema(){

  useEffect(() => {
    //Comprueba si el usuario había puesto o no el modo oscuro
      if (localStorage.getItem('tema') === 'dark') {
        document.documentElement.classList.add('dark')
      }
    }, [])
    function toggleTema() {
      const esOscuro = document.documentElement.classList.toggle('dark')
      localStorage.setItem('tema', esOscuro ? 'dark' : 'light')
    }



    return(
        <>
            <li className="hover:text-cream dark:hover:text-star"><button onClick={toggleTema}>Cambiar Tema</button></li>
        </>
    )
}