"use client";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="ubicacion" className="py-24 bg-neutral-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* 1. TEXTO E INFORMACIÓN */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <span className="text-yellow-500 font-bold tracking-widest uppercase mb-2 block">
              Visítanos
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Un refugio rústico en <span className="text-yellow-600">Culiprán</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Escápate del ruido de la ciudad y ven a disfrutar de la tranquilidad del campo. 
              Estamos ubicados en el corazón de la zona rural, donde el tiempo pasa más lento 
              y las brasas siempre están encendidas.
            </p>

            {/* Datos de contacto con iconos */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-neutral-800 p-3 rounded-lg text-yellow-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Dirección</h4>
                  <p className="text-gray-400">Ruta G-60, Km 17, Culiprán</p>
                  <a 
                    href="https://maps.google.com/?q=Brasas+de+Culipran" 
                    target="_blank"
                    className="text-yellow-500 text-sm font-bold mt-1 inline-block hover:underline"
                  >
                    Ver en Google Maps &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-neutral-800 p-3 rounded-lg text-yellow-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Horarios</h4>
                  <p className="text-gray-400">Miércoles a Domingo</p>
                  <p className="text-gray-500 text-sm">12:30 PM - 23:00 PM</p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* 2. IMAGEN / MAPA VISUAL */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 relative"
          >
            {/* Marco decorativo */}
            <div className="absolute -inset-4 border-2 border-yellow-600/30 rounded-2xl z-0 transform translate-x-4 translate-y-4"></div>
            
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl h-[500px] group">
              {/* Foto del local (Placeholder rústico) */}
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
                alt="Ambiente Brasas"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Botón flotante sobre la foto */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                <a 
                  href="https://waze.com/ul?q=Brasas%20de%20Culipran" 
                  target="_blank"
                  className="w-full bg-white text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-500 transition-colors"
                >
                  <MapPin size={18} />
                  Ir con Waze
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}