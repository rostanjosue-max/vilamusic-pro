import React from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Header / Nav */}
      <nav className="flex justify-between items-center p-6 border-b border-gray-100">
        <div className="text-2xl font-bold tracking-tighter text-red-500">VilaMusic</div>
        <div className="space-x-6 text-sm font-medium">
          <button className="hover:text-red-500 transition">Locales</button>
          <button className="hover:text-red-500 transition">Artistas</button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Música en vivo, <br />
          <span className="text-red-500">sin complicaciones.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          La plataforma de match donde la seguridad es lo primero. 
          Reserva artistas verificados y libera el pago con un código QR al finalizar el show.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition shadow-lg">
            Registrar mi Local
          </button>
          <button className="bg-red-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-600 transition shadow-lg">
            Soy Artista
          </button>
        </div>

        {/* Subnicho Viajeros */}
        <div className="mt-20 p-8 bg-gray-50 rounded-3xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-2">¿Eres músico en ruta? 🎸</h2>
          <p className="text-gray-500">
            Dale frescura a los locales con propuestas diferentes. VilaMusic conecta a músicos viajeros 
            con establecimientos que buscan renovar su cartelera.
          </p>
        </div>
      </main>

      {/* Footer Simple */}
      <footer className="py-10 text-center text-gray-400 text-sm">
        © 2026 VilaMusic. Seguridad y match para la escena musical.
      </footer>
    </div>
  );
}