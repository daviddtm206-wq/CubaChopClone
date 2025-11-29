import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Store, Users, Share2, ArrowRight } from "lucide-react";

interface OpportunityCardProps {
  icon: typeof Store;
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
  gradient: string;
}

function OpportunityCard({ icon: Icon, title, description, buttonText, onClick, gradient }: OpportunityCardProps) {
  return (
    <Card className="p-8 hover-elevate group relative overflow-visible border-0 bg-card">
      <div className={`w-16 h-16 rounded-2xl ${gradient} flex items-center justify-center mb-6 shadow-lg`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      <Button onClick={onClick} className="group/btn" data-testid={`button-opportunity-${title.toLowerCase().replace(/\s/g, '-')}`}>
        {buttonText}
        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
      </Button>
    </Card>
  );
}

export default function OpportunitiesSection() {
  const [, setLocation] = useLocation();

  const opportunities = [
    {
      icon: Store,
      title: "Crea Tu Tienda Online",
      description: "Lleva tu negocio al siguiente nivel con una tienda online potente, profesional y fácil de gestionar.",
      buttonText: "Registrarme",
      gradient: "bg-gradient-to-br from-primary to-orange-600",
      action: () => setLocation("/register"),
    },
    {
      icon: Users,
      title: "Regístrate como Gestor",
      description: "Gana dinero generándole ventas a nuestras Tiendas Online. Comisiones atractivas por cada venta.",
      buttonText: "Ser Gestor",
      gradient: "bg-gradient-to-br from-secondary to-teal-600",
      action: () => setLocation("/register"),
    },
    {
      icon: Share2,
      title: "Programa de Afiliados",
      description: "Gana dinero por cada cliente de Tiendas Online que nos traigas. Ingresos pasivos garantizados.",
      buttonText: "Ser Afiliado",
      gradient: "bg-gradient-to-br from-violet-500 to-purple-600",
      action: () => setLocation("/register"),
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Una Plataforma, Múltiples Oportunidades
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ya seas dueño de un negocio, gestor de ventas o experto en marketing, en CubaChop hay un lugar para ti.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {opportunities.map((opportunity, index) => (
            <OpportunityCard
              key={index}
              icon={opportunity.icon}
              title={opportunity.title}
              description={opportunity.description}
              buttonText={opportunity.buttonText}
              gradient={opportunity.gradient}
              onClick={opportunity.action}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
