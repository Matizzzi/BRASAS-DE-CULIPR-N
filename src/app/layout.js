import "./globals.css";
import Navbar from "@/components/Navbar"; // <--- 1. Importamos el Navbar

export const metadata = {
  title: "Brasas de Culiprán | Carnes Premium",
  description: "El mejor restaurante de carnes en Culiprán.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="antialiased bg-[#1a1a1a] text-white">
        <Navbar /> {/* <--- 2. Lo ponemos aquí arriba */}
        {children}
      </body>
    </html>
  );
}