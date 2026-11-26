import React from 'react';
import NavLink from './NavLink';
import ResenasGoogle from './ResenasGoogle';

const Footer = () => {
  return (
    <footer className="bg-black pt-20 pb-10 px-8 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Columna 1: Logo y Eslogan */}
          <div className="col-span-1">
            <img
              src="https://pub-d8c6085cffe8432ebd5f07c4c318d78c.r2.dev/logo-moray-restaurante-competo.svg"
              className="h-16 md:h-20 w-auto mb-4"
              alt="Logo Moray"
            />
            <p className="text-zinc-500 text-sm leading-relaxed">
              Redefiniendo la cocina peruana desde Antofagasta, Chile.
            </p>
          </div>

          {/* Columna 2: Enlaces */}
          <div className="col-span-1">
            <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em] mb-6">
              Explorar
            </h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><NavLink href="#">Carta</NavLink></li>
              <li><NavLink href="#platos">Platos</NavLink></li>
              <li><NavLink href="#contacto">Ubicación</NavLink></li>
            </ul>
          </div>

          {/* Columnas 3 y 4: Reseñas de Google */}
          <div className="col-span-1 md:col-span-2">
            <ResenasGoogle />
          </div>

        </div>

        {/* Línea Final */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
            © 2026 MORAY RESTAURANTE. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <div className="flex gap-8 text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
            <NavLink
              href="https://www.bartolomesogo.com/acerca/"
              className="hover:text-orange-500 transition-colors"
              external
            >
              Diseñado por Bartolome Sogo
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;