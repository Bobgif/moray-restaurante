import React, { useEffect, useState } from 'react';

const ResenasGoogle = () => {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);

  const URL_JSON_R2 = 'https://pub-0c0bb9b4b10745d09e76563041a1892b.r2.dev/resenas/moray.json';

  useEffect(() => {
    const cargarResenas = async () => {
      try {
        const respuesta = await fetch(URL_JSON_R2);
        if (!respuesta.ok) throw new Error('Error al obtener reseñas');
        const json = await respuesta.json();
        setDatos(json);
      } catch (error) {
        console.error('Error cargando reseñas desde R2:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarResenas();
  }, []);

  // Reserva la altura exacta del bloque mientras carga para evitar saltos de scroll
  if (cargando) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-4 w-32 bg-zinc-800 rounded"></div>
          <div className="h-6 w-16 bg-zinc-800 rounded-full"></div>
        </div>
        <div className="space-y-3">
          <div className="h-24 bg-zinc-900/60 border border-zinc-800/80 rounded-xl"></div>
          <div className="h-24 bg-zinc-900/60 border border-zinc-800/80 rounded-xl"></div>
        </div>
      </div>
    );
  }

  if (!datos || !datos.resenas || datos.resenas.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Cabecera compacta con puntaje */}
      <div className="flex items-center justify-between">
        <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em]">
          Reseñas Google
        </h4>
        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-full">
          <span className="text-white font-black text-xs">
            {Number(datos.calificacionPromedio).toFixed(1)}
          </span>
          <span className="text-orange-500 text-xs">★</span>
          <span className="text-zinc-500 text-[10px]">({datos.totalResenas})</span>
        </div>
      </div>

      {/* Lista vertical de 2 reseñas compactas */}
      <div className="space-y-3">
        {datos.resenas.slice(0, 2).map((resena, index) => (
          <div
            key={index}
            className="bg-zinc-900/60 border border-zinc-800/80 p-3.5 rounded-xl hover:border-orange-500/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                {resena.foto ? (
                  <img
                    src={resena.foto}
                    alt={resena.autor}
                    className="w-6 h-6 rounded-full object-cover bg-zinc-800"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-500 font-bold flex items-center justify-center text-[10px]">
                    {resena.autor.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="text-white font-semibold text-xs truncate max-w-[140px]">
                  {resena.autor}
                </span>
              </div>
              <span className="text-orange-500 text-[11px]">
                {'★'.repeat(resena.calificacion)}
              </span>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2">
              "{resena.comentario}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResenasGoogle;