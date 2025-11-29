import { 
  Coins, 
  ShoppingCart, 
  Truck, 
  Palette, 
  Users, 
  RefreshCw 
} from "lucide-react";

interface FeatureItemProps {
  icon: typeof Coins;
  title: string;
  description: string;
}

function FeatureItem({ icon: Icon, title, description }: FeatureItemProps) {
  return (
    <div className="flex gap-4 p-6 rounded-xl hover:bg-muted/50 transition-colors group">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  const features = [
    {
      icon: Coins,
      title: "Tienda Multi Moneda",
      description: "Tus clientes pueden ver tu tienda con los precios en CUP, USD o MLC. Flexibilidad total.",
    },
    {
      icon: ShoppingCart,
      title: "Formulario PRO de Productos",
      description: "Crea productos avanzados con talla, color y variantes. Gestiona todo tipo de productos.",
    },
    {
      icon: Truck,
      title: "Precios de Mensajería",
      description: "Configura precios de entrega de forma flexible por región, municipio o zona.",
    },
    {
      icon: Palette,
      title: "Personalización Total",
      description: "Ponle a tu tienda tu color corporativo, logotipo, enlaces a redes sociales y más.",
    },
    {
      icon: Users,
      title: "Crece con Gestores",
      description: "Activa comisiones por venta y deja que los gestores vendan por ti. Más alcance, más ventas.",
    },
    {
      icon: RefreshCw,
      title: "Tasas Automáticas",
      description: "Olvídate de actualizar tasas de cambio manualmente, el sistema lo hace automáticamente.",
    },
  ];

  return (
    <section id="caracteristicas" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            ¡Mira lo que CubaChop puede hacer por Tu Negocio!
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Te proporcionamos todas las herramientas que necesitas para triunfar en el comercio electrónico cubano.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <FeatureItem key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
