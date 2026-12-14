
import React from 'react';
import ProductMenu from '@/components/ProductMenu';
import GrillPackages from '@/components/GrillPackages';
import SeasonCalendar from '@/components/SeasonCalendar';
import ShoppingCartComponent from '@/components/ShoppingCart';
import AdminPanel from '@/components/AdminPanel';
import PetFood from '@/components/PetFood';
import Tortilleria from '@/components/Tortilleria';
import GutWell from '@/components/GutWell';
import CraftBeers from '@/components/CraftBeers';
import RepeatOrderPrompt from '@/components/RepeatOrderPrompt';
import SmartOrder from '@/components/SmartOrder';
import mandaditoLogo from '@/assets/mandadito-logo.png';
import mandaditoIsotipo from '@/assets/mandadito-isotipo.png';
import { Clock, Phone, Package, Apple, Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        {/* Header */}
        <header className="bg-white shadow-md sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center min-w-0">
                <h1 className="flex items-center min-w-0 m-0 p-0">
                  <img
                    src={mandaditoLogo}
                    alt="mandadito"
                    className="h-10 w-auto max-w-[190px] object-contain object-left md:h-14 md:max-w-[285px]"
                  />
                  <span className="sr-only">mandadito</span>
                </h1>
              </div>
              
              <div className="hidden lg:flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>Entregas de Lunes a Viernes y Fines de Semana Parrilladas de 12:00 a 18:00</span>
                </div>
                <Link
                  to="/fitness"
                  className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 font-bold text-primary transition hover:bg-primary/20"
                >
                  <Dumbbell size={16} />
                  <span>Plan Fitness</span>
                </Link>
              </div>
              
              {/* Mobile contact info */}
              <div className="lg:hidden flex items-center gap-3 text-xs text-gray-600">
                <Link
                  to="/fitness"
                  aria-label="Plan Fitness"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary"
                >
                  <Dumbbell size={16} />
                </Link>
                <div className="flex items-center">
                  <Phone size={14} />
                  <span className="ml-1">55 6425 9421</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-10 md:py-14">
          <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
            <img
              src={mandaditoIsotipo}
              alt=""
              aria-hidden="true"
              className="mx-auto mb-4 h-20 w-20 rounded-full bg-white/95 object-contain p-2 shadow-lg md:h-24 md:w-24"
            />
            <h2 className="text-3xl md:text-5xl font-extrabold mb-3 leading-tight animate-fade-in-up">
              🥬 ¡Frescura Premium <span className="text-yellow-300">a Tu Mesa!</span>
            </h2>
            <p className="text-base md:text-lg mb-8 opacity-90 animate-fade-in" style={{ animationDelay: '0.15s' }}>
              Pide en minutos, recibe en tu puerta.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={() => scrollToSection('productos-frescos')}
                className="flex items-center justify-center gap-2 bg-yellow-400 text-orange-700 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Apple size={22} />
                Ver Productos
              </button>
              <button
                onClick={() => scrollToSection('paquetes-parrilleros')}
                className="flex items-center justify-center gap-2 bg-white/90 text-orange-600 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Package size={22} />
                Paquetes Parrilleros
              </button>
            </div>
          </div>
        </section>

        {/* Banner Plan Fitness */}
        <section className="mx-auto max-w-6xl px-4 md:px-6 pt-6">
          <Link
            to="/fitness"
            className="group flex flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:shadow-md sm:flex-row sm:gap-5 sm:px-7"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <Dumbbell size={22} />
            </span>
            <span className="flex-1 text-center sm:text-left">
              <span className="block text-base font-bold md:text-lg">💪 Arma tu plan de alimentación</span>
              <span className="block text-sm text-gray-500">Calcula tus calorías y proteínas según cómo entrenas, y pide tu despensa de la semana.</span>
            </span>
            <span className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-105">
              Calcular mi plan
            </span>
          </Link>
        </section>

        {/* Main Content */}
        <main className="py-6 md:py-12">
          {/* Smart Order (voz y foto) */}
          <section className="mb-8">
            <SmartOrder />
          </section>

          {/* Season Calendar */}
          <section className="mb-8">
            <SeasonCalendar />
          </section>


          {/* Product Menu */}
          <section id="productos-frescos">
            <ProductMenu />
          </section>
        </main>

        {/* Tortillería */}
        <section id="tortilleria" className="py-6 md:py-12 bg-gradient-to-br from-yellow-50 to-orange-50">
          <Tortilleria />
        </section>

        {/* Cervezas artesanales */}
        <section id="cervezas" className="py-6 md:py-12">
          <CraftBeers />
        </section>

        {/* GutWell */}
        <section id="gutwell" className="py-6 md:py-12">
          <GutWell />
        </section>

        {/* Grill Packages Section */}
        <section id="paquetes-parrilleros" className="py-6 md:py-12 bg-gradient-to-br from-orange-25 to-red-25">
          <GrillPackages />
        </section>

        {/* Pet Food Section */}
        <section id="alimento-mascotas" className="py-6 md:py-12">
          <PetFood />
        </section>



        {/* Footer */}
        <footer className="bg-gray-800 text-white py-6 md:py-8">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center md:text-left">
              <div>
                <h3 className="text-lg font-semibold mb-3">Contacto</h3>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-center justify-center md:justify-start gap-2">
                    <Phone size={16} />
                    +52 55 6425 9421
                  </p>
                  <p>WhatsApp disponible</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">Horarios</h3>
                <div className="text-gray-300">
                  <p>Envíos Lunes a Viernes</p>
                  <p>10:00 AM - 14:00 PM</p>
                  <p>Solicitar con 1 día de anticipación</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">Sobre Nosotros</h3>
                <p className="text-gray-300">
                  Alimento de excelente calidad y los mejores ingredientes frescos.
                </p>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-6 md:mt-8 pt-4 md:pt-6 text-center text-gray-400">
              <p>&copy; 2025 Mi Super. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>

        {/* Components */}
        <ShoppingCartComponent />
        <AdminPanel />
        <RepeatOrderPrompt />

      </div>
    </>
  );
};

export default Index;
