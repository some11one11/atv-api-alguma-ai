import { useState } from "react";
import Clientes from "./clientes";
import Pedidos from "./pedidos";

export default function App() {
  const [pagina, setPagina] = useState("clientes");

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-800 antialiased flex flex-col relative overflow-x-hidden">
      
   
      <div className="absolute inset-0 bg-[radial-gradient(#e5e5e0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

   
      <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-50 shadow-xs transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-900 rounded-xl flex items-center justify-center text-xl shadow-sm text-amber-50">
              ☕
            </div>
            <div>
              <h1 className="text-lg font-bold text-stone-900 tracking-tight leading-tight">
                Café Aroma
              </h1>
              <p className="text-[10px] text-stone-400 font-semibold tracking-wider uppercase">Painel de Controle</p>
            </div>
          </div>

          <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200/60">
            <button
              onClick={() => setPagina("clientes")}
              className={`px-5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 ${
                pagina === "clientes"
                  ? "bg-white text-stone-900 shadow-xs font-bold"
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              👥 Clientes
            </button>

            <button
              onClick={() => setPagina("pedidos")}
              className={`px-5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 ${
                pagina === "pedidos"
                  ? "bg-white text-stone-900 shadow-xs font-bold"
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              📋 Pedidos
            </button>
          </div>

        </div>
      </nav>

      <main className="flex-grow max-w-6xl w-full mx-auto relative z-10">
        {pagina === "clientes" && <Clientes />}
        {pagina === "pedidos" && <Pedidos />}
      </main>

      <footer className="border-t border-stone-200/60 bg-white/40 backdrop-blur-xs py-6 text-center text-xs text-stone-400 font-medium relative z-10">
        <p>© 2026 Café Aroma • Sistema de Gestão Interna</p>
      </footer>
    </div>
  );
}