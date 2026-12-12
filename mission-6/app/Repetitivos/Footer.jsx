export default function Footer() {
    return(
      <footer className="bg-cocoa">
        <div className="min-h-[100px] text-cream flex items-center gap-6 justify-center text-center p-9 flex-col md:flex-row md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-pink">★ Kirby Café Madrid</p>
            <p className="opacity-85 mt-2">
             Gastronomía temática inspirada en el universo de Dream Land. Platos artesanales y dulces recién horneados.
            </p>
          </div>
          <div>
            <p className="font-semibold text-star uppercase tracking-wider text-xs">Visítanos</p>
            <p className="opacity-85 mt-2">Calle de la Estrella 67, 28004 Madrid</p>
            <p className="opacity-85 mt-1">Lunes a Domingo: 10:00 – 22:00</p>
          </div>
          <div>
            <p className="font-semibold text-star uppercase tracking-wider text-xs">Reservas y Contacto</p>
            <p className="opacity-85 mt-2">Tel: +34 699 00 00 00</p>
            <p className="opacity-85 mt-1">reservas@kirbycafemadrid.es</p>
          </div>
        </div>
      </footer>
    )
}