import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBackground from "@assets/generated_images/cuban_marketplace_hero_background.png";

interface HeroSectionProps {
  onStartClick?: () => void;
  onContactClick?: () => void;
}

export default function HeroSection({ onStartClick, onContactClick }: HeroSectionProps) {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 lg:px-8 text-center py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-white/90">La plataforma #1 para emprendedores cubanos</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
          Tu Tienda Online en{" "}
          <span className="bg-gradient-to-r from-primary via-orange-400 to-secondary bg-clip-text text-transparent">
            Cuba
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Gestiona productos, pedidos y haz crecer tu negocio con la plataforma de comercio electrónico 
          más potente para el mercado cubano. Potenciada por una enorme red de gestores de venta.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/pricing" data-testid="link-hero-pricing">
            <Button
              size="lg"
              className="text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/30"
              data-testid="button-hero-start"
            >
              Quiero Empezar
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            className="text-lg px-8 py-6 rounded-full bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            onClick={onContactClick}
            data-testid="button-hero-contact"
          >
            Hablar con un Experto
          </Button>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-white/60">
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-testid="stat-stores">150+</div>
            <div className="text-sm">Tiendas Activas</div>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-testid="stat-products">5,000+</div>
            <div className="text-sm">Productos</div>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-testid="stat-orders">10,000+</div>
            <div className="text-sm">Pedidos</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
