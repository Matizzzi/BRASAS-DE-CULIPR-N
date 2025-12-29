import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo / Nombre */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-serif font-bold text-white">
            BRASAS <span className="text-yellow-500">DE CULIPRÁN</span>
          </h3>
          <p className="text-gray-500 text-sm mt-2">© 2025 Todos los derechos reservados.</p>
        </div>

        {/* Redes Sociales */}
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
            <Facebook size={24} />
          </a>
        </div>

      </div>
    </footer>
  );
}