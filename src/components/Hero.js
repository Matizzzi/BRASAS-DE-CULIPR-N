"use client"; // Importante para las animaciones
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      
      {/* 1. IMAGEN DE FONDO */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" 
          alt="Parrilla Brasas"
          className="w-full h-full object-cover"
        />
        {/* Capa oscura para que se lea el texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#1a1a1a]"></div>
      </div>

      {/* 2. CONTENIDO PRINCIPAL */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        
        {/* Texto pequeño arriba */}
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 block"
        >
          Experiencia Premium en Carnes
        </motion.span>

        {/* Título Gigante */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight"
        >
          El verdadero sabor <br />
          de <span className="text-yellow-500 italic">Culiprán</span>
        </motion.h1>

        {/* Descripción */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
        >
          Cortes seleccionados, fuego lento y un ambiente rústico inolvidable. 
          Ven a disfrutar de la mejor parrilla de la zona.
        </motion.p>

        {/* Botones */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <a 
            href="#menu"
            className="bg-yellow-600 text-black font-bold py-4 px-8 rounded-full hover:bg-yellow-500 transition-all transform hover:scale-105 flex items-center gap-2"
          >
            Ver Menú
            <ChevronRight size={20} />
          </a>
          
          <a 
            href="https://wa.me/56926893827" 
            target="_blank"
            className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-black transition-all"
          >
            Reservar Mesa
          </a>
        </motion.div>
      </div>

    </section>
  );
}