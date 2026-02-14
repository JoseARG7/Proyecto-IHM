import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToInventory = () => {
    const element = document.getElementById('inventory');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1620086464194-5127366b51ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcwODI4NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cocina de lujo con topes de granito"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-stone-900/80"></div>
      </div>

      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl mb-6">
          Bienvenido a <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">New Top C.A.</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Topes de Granito y Mármol de la Más Alta Calidad. Transforma tus espacios con elegancia y durabilidad.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            onClick={scrollToInventory}
            className="bg-gradient-to-r from-[#234f42] to-[#2d6a58] hover:from-[#1a3c33] hover:to-[#234f42]"
          >
            Explorar Materiales
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            Solicitar Cotización
          </Button>
        </div>
      </div>

      <button
        onClick={scrollToInventory}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-white" />
      </button>
    </section>
  );
}