import Link from "next/link";
import { Flame, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-yellow-600/20 p-2 rounded-full group-hover:bg-yellow-600/40 transition-colors">
              <Flame className="text-yellow-500 w-6 h-6" />
            </div>
            <span className="text-xl font-serif font-bold text-white tracking-wider">
              BRASAS <span className="text-yellow-500">DE CULIPRÁN</span>
            </span>
          </Link>

          {/* ENLACES (Versión Escritorio) */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#menu">Nuestro Menú</NavLink>
            <NavLink href="#ubicacion">Ubicación</NavLink>
            
            {/* Botón de acción */}
            <a 
              href="https://wa.me/56926893827" 
              target="_blank"
              className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105"
            >
              Reservar
            </a>
          </div>

          {/* Menú Móvil (Icono) */}
          <button className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </div>
    </nav>
  );
}

// Componente pequeño para los links (para no repetir código)
function NavLink({ href, children }) {
  return (
    <Link 
      href={href} 
      className="text-gray-300 hover:text-yellow-500 font-medium transition-colors text-sm uppercase tracking-widest"
    >
      {children}
    </Link>
  );
}