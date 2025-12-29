"use client";
import MenuItemCard from "./MenuItemCard";

// --- DATOS DE EJEMPLO (Aquí editarás tus platos) ---
const platosDestacados = [
  {
    id: 1,
    title: "Tomahawk Premium",
    price: "45.990",
    description: "Corte imponente de 1.2kg con hueso largo, madurado 30 días y sellado a fuego vivo. Ideal para compartir.",
    // Usé una imagen de stock parecida a la tuya
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Entraña Fina",
    price: "22.990",
    description: "El corte más jugoso. Marinada en sal de mar y hierbas locales, cocida a punto jugoso perfecto.",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Tabla de la Casa",
    price: "32.500",
    description: "Mix de longanizas artesanales, prietas, trozos de lomo liso y papas rústicas al romero.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop"
  }
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-[#1a1a1a] relative">
        {/* Un pequeño destello de luz de fondo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-40 bg-yellow-600/10 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Título de la Sección */}
        <div className="text-center mb-16">
          <span className="text-yellow-500 font-bold tracking-[0.2em] uppercase block mb-2">
            Selección del Parrillero
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
            Nuestros Cortes <span className="italic text-yellow-600">Estrella</span>
          </h2>
        </div>

        {/* Grilla de Platos (Responsive: 1 col en móvil, 3 en PC) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platosDestacados.map((plato, index) => (
            <MenuItemCard 
              key={plato.id}
              title={plato.title}
              price={plato.price}
              description={plato.description}
              image={plato.image}
              // Esto hace que aparezcan en escalera (uno tras otro)
              delay={index * 0.2} 
            />
          ))}
        </div>

        {/* Botón para ver menú completo (opcional) */}
        <div className="text-center mt-16">
             <a href="https://wa.me/56926893827?text=Hola,%20quiero%20ver%20la%20carta%20completa" target="_blank" className="inline-block border-b-2 border-yellow-500 text-yellow-500 pb-1 font-bold hover:text-white hover:border-white transition-colors uppercase tracking-wider text-sm">
                 Consultar Carta Completa en WhatsApp
             </a>
        </div>

      </div>
    </section>
  );
}