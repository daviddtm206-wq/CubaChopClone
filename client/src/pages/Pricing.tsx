import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, ArrowLeft, Sparkles, Zap, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  icon: typeof Sparkles;
  features: PlanFeature[];
  popular?: boolean;
  gradient: string;
  buttonText: string;
}

const plans: PricingPlan[] = [
  {
    name: "Básico",
    price: "Gratis",
    period: "",
    description: "Perfecto para comenzar tu negocio online",
    icon: Sparkles,
    gradient: "from-slate-500 to-slate-600",
    buttonText: "Comenzar Gratis",
    features: [
      { text: "Hasta 20 productos", included: true },
      { text: "Tienda personalizable", included: true },
      { text: "Gestión de pedidos básica", included: true },
      { text: "1 moneda disponible", included: true },
      { text: "Soporte por email", included: true },
      { text: "Gestores de venta", included: false },
      { text: "Productos digitales", included: false },
      { text: "Tasas de cambio automáticas", included: false },
    ],
  },
  {
    name: "Profesional",
    price: "$15",
    period: "/mes",
    description: "Para negocios en crecimiento",
    icon: Zap,
    gradient: "from-primary to-orange-600",
    popular: true,
    buttonText: "Elegir Plan",
    features: [
      { text: "Productos ilimitados", included: true },
      { text: "Tienda 100% personalizable", included: true },
      { text: "Gestión avanzada de pedidos", included: true },
      { text: "Multi-moneda (CUP, USD, MLC)", included: true },
      { text: "Soporte prioritario", included: true },
      { text: "Gestores de venta", included: true },
      { text: "Productos digitales", included: true },
      { text: "Tasas de cambio automáticas", included: true },
    ],
  },
  {
    name: "Enterprise",
    price: "$35",
    period: "/mes",
    description: "Para grandes empresas",
    icon: Crown,
    gradient: "from-violet-500 to-purple-600",
    buttonText: "Contactar",
    features: [
      { text: "Todo lo del plan Profesional", included: true },
      { text: "Múltiples administradores", included: true },
      { text: "API personalizada", included: true },
      { text: "Dominio personalizado", included: true },
      { text: "Soporte 24/7 dedicado", included: true },
      { text: "Reportes avanzados", included: true },
      { text: "Integración con sistemas externos", included: true },
      { text: "Configuración personalizada", included: true },
    ],
  },
];

function PricingCard({ plan }: { plan: PricingPlan }) {
  const Icon = plan.icon;
  
  return (
    <Card className={`relative p-8 border-0 shadow-xl ${plan.popular ? 'ring-2 ring-primary scale-105' : ''}`}>
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-semibold rounded-full">
          Más Popular
        </div>
      )}
      
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-6`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
      <p className="text-muted-foreground mb-4">{plan.description}</p>
      
      <div className="mb-6">
        <span className="text-4xl font-bold text-foreground">{plan.price}</span>
        <span className="text-muted-foreground">{plan.period}</span>
      </div>
      
      <ul className="space-y-3 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${feature.included ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
              <Check className="w-3 h-3" />
            </div>
            <span className={feature.included ? 'text-foreground' : 'text-muted-foreground line-through'}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
      
      <Link href="/register" data-testid={`link-plan-${plan.name.toLowerCase()}`}>
        <Button 
          className={`w-full ${plan.popular ? '' : 'variant-outline'}`}
          variant={plan.popular ? 'default' : 'outline'}
          size="lg"
          data-testid={`button-plan-${plan.name.toLowerCase()}`}
        >
          {plan.buttonText}
        </Button>
      </Link>
    </Card>
  );
}

export default function Pricing() {
  const handleNavigation = (section: string) => {
    window.location.href = `/${section}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={handleNavigation} />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Planes y Precios
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Elige el plan perfecto para tu negocio. Todos incluyen acceso a nuestra plataforma de comercio electrónico diseñada para Cuba.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {plans.map((plan, index) => (
              <PricingCard key={index} plan={plan} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              ¿Tienes preguntas sobre nuestros planes?
            </p>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open("https://wa.me/5354494476?text=Quiero saber más sobre los planes de CubaChop", "_blank")}
              data-testid="button-pricing-contact"
            >
              Hablar con un Experto
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
