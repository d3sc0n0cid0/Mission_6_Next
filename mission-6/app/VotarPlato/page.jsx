//Imagenes:
import burgerImg from '../../public/assets/img/Kirby_Cafe_Summer_Kirby_hamburger_&_Lemon_cream_pasta.jpg'
import burgerImg2 from '../../public/assets/img/Kirby_Cafe_Waddle_Dee_Hamburger_and_Meat_Sauce_Pasta_with_steamed_vegetables_2021.jpg'
import curry from '../../public/assets/img/Kirby_Cafe_Popstar_Curry_Tailored_with_Plenty_of_Seafood.jpg'
import feast from '../../public/assets/img/Kirby_Cafe_Whispy_Woods_Feast_plate.jpg'

import FormularioVotacion from './FormularioVotacion.jsx'

export default function VotarPlato() {
  return (
    <div>
      <header 
        className="animate-float-in relative bg-header-kirby bg-cover bg-center bg-no-repeat min-h-[500px] flex flex-col items-center justify-center text-center p-10 shadow">
        {/*Capa semitransparente para que se vea el texto */}
        <div className="absolute inset-0 bg-cream/75 dark:bg-dream-bg/80"></div>
        {/* Contenido por encima de la capa*/}
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold text-pink dark:text-star">
            Bienvenido a la página de votaciones
          </h1>
          <p className="text-cocoa dark:text-dream-text p-10">
            ¡Observa que platos podrían llegar a las mesas de nuestro local y vota por los que más te gusten!
          </p>
        </div>
      </header>
{/*///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////*/}
      <main className="bg-stripePink bg-cream/10 dark:bg-dream-bg/30 bg-blend-overlay min-h-screen 
            bg-size-[100%_100%] bg-center bg-no-repeat p-6 md:p-12">        

        <section className="relative">
            <h2 className="text-3xl font-bold text-center p-10 font-display dark:text-cream ">
                ★ Vota Ahora ★
            </h2>
            <div className='bg-cream dark:bg-cocoa text-1xl dark:text-cream text-center'>
                <FormularioVotacion/>
            </div>
        </section>
      </main>
    </div>
  )
}