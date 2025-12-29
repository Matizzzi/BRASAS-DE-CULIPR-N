"use client";
import { motion } from "framer-motion";
import { PlusCircle } from "lucide-react";

export default function MenuItemCard({ title, price, description, image, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: delay }}
      className="group bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 hover:border-yellow-600/50 transition-all duration-500 relative"
    >
      {/* 1. Imagen con efecto Zoom */}
      <div className="h-64 overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
      </div>

      {/* 2. Información del Plato */}
      <div className="p-6 relative">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-serif font-bold text-white group-hover:text-yellow-500 transition-colors">
            {title}
          </h3>
          <span className="text-yellow-500 font-bold text-xl ml-4">
            ${price}
          </span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {description}
        </p>

        {/* Botón decorativo de "Antojo" */}
        <div className="flex items-center text-yellow-600 text-sm font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
          <PlusCircle size={18} className="mr-2" />
          Lo quiero
        </div>
      </div>
    </motion.div>
  );
}