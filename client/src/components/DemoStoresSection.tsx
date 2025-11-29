import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Store, ShoppingBag, UtensilsCrossed } from "lucide-react";

interface DemoStoreCardProps {
  title: string;
  description: string;
  icon: typeof Store;
  gradient: string;
  demoUrl: string;
}

function DemoStoreCard({ title, description, icon: Icon, gradient, demoUrl }: DemoStoreCardProps) {
  const handleClick = () => {
    window.open(demoUrl, "_blank");
  };

  return (
    <Card className="overflow-hidden border-0 shadow-xl hover-elevate group">
      <div className={`h-48 ${gradient} flex items-center justify-center`}>
        <Icon className="w-20 h-20 text-white/80" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{description}</p>
        <Button 
          variant="outline" 
          className="w-full group/btn"
          onClick={handleClick}
          data-testid={`button-demo-${title.toLowerCase().replace(/\s/g, '-')}`}
        >
          Ver Tienda Demo
          <ExternalLink className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}

export default function DemoStoresSection() {
  const demoStores = [
    {
      title: "Demo General",
      description: "Una tienda versátil para cualquier tipo de producto físico o digital. Perfecta para ver todas las funcionalidades.",
      icon: Store,
      gradient: "bg-gradient-to-br from-primary to-orange-600",
      demoUrl: "https://demo.biznecubano.com/",
    },
    {
      title: "Mercadito",
      description: "Ideal para mercados, bodegas y la venta de víveres y productos del hogar. Diseño optimizado para inventarios grandes.",
      icon: ShoppingBag,
      gradient: "bg-gradient-to-br from-secondary to-teal-600",
      demoUrl: "https://mercadito-demo.biznecubano.com/",
    },
    {
      title: "Comida a Domicilio",
      description: "Perfecta para restaurantes, pizzerías, dulcerías y cualquier negocio de comida. Con gestión de pedidos en tiempo real.",
      icon: UtensilsCrossed,
      gradient: "bg-gradient-to-br from-rose-500 to-pink-600",
      demoUrl: "https://pizzeria-demo.biznecubano.com/",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Explora Nuestras Tiendas Demo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre de primera mano cómo se verá tu tienda. Cada demo está diseñado para mostrarte el potencial de CubaChop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {demoStores.map((store, index) => (
            <DemoStoreCard
              key={index}
              title={store.title}
              description={store.description}
              icon={store.icon}
              gradient={store.gradient}
              demoUrl={store.demoUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
