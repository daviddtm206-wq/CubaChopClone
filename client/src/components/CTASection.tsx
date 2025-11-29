import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket } from "lucide-react";

interface CTASectionProps {
  onStartClick?: () => void;
}

export default function CTASection({ onStartClick }: CTASectionProps) {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
          <Rocket className="w-10 h-10 text-primary" />
        </div>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          ¡Impulsa tu negocio hoy!
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Únete a cientos de emprendedores cubanos que ya están vendiendo online con CubaChop. 
          Crea tu tienda en minutos y empieza a recibir pedidos.
        </p>

        <Button 
          size="lg" 
          className="text-lg px-10 py-7 rounded-full shadow-lg shadow-primary/30"
          onClick={onStartClick}
          data-testid="button-cta-start"
        >
          Crear Tienda Online
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </section>
  );
}
