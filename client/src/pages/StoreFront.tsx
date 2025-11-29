import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Store, 
  Phone, 
  Mail, 
  ShoppingBag,
  Loader2,
  ArrowLeft,
  MessageCircle
} from "lucide-react";
import { Link, useParams } from "wouter";
import type { Store as StoreType, Product } from "@shared/schema";

type SafeStore = Omit<StoreType, "password">;

export default function StoreFront() {
  const { slug } = useParams<{ slug: string }>();

  const { data: store, isLoading: storeLoading, error: storeError } = useQuery<SafeStore>({
    queryKey: ["/api/stores/slug", slug],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/stores", store?.id, "products"],
    enabled: !!store?.id,
  });

  const handleWhatsAppContact = (product?: Product) => {
    if (!store) return;
    
    let message = `Hola, me interesa tu tienda ${store.name}`;
    if (product) {
      message = `Hola, me interesa el producto "${product.name}" por $${(product.price / 100).toLocaleString()} CUP de tu tienda ${store.name}`;
    }
    
    const phoneNumber = store.phone.replace(/\D/g, "");
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (storeLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (storeError || !store) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <Store className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Tienda no encontrada</h2>
            <p className="text-muted-foreground mb-4">
              Esta tienda no existe o ha sido desactivada
            </p>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al inicio
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
            {store.logoUrl ? (
              <img src={store.logoUrl} alt={store.name} className="w-full h-full object-cover rounded-full" />
            ) : (
              <Store className="w-10 h-10" />
            )}
          </div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-store-name">{store.name}</h1>
          {store.description && (
            <p className="text-primary-foreground/80 max-w-lg mx-auto">{store.description}</p>
          )}
          <div className="flex items-center justify-center gap-4 mt-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span className="text-sm">{store.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{store.email}</span>
            </div>
          </div>
          <Button 
            variant="secondary" 
            className="mt-6"
            onClick={() => handleWhatsAppContact()}
            data-testid="button-contact-store"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Contactar por WhatsApp
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <h2 className="text-2xl font-bold text-foreground">Productos</h2>
          <Badge variant="secondary" data-testid="text-products-count">
            {products.length} {products.length === 1 ? "producto" : "productos"}
          </Badge>
        </div>

        {productsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Sin productos disponibles</h3>
            <p className="text-muted-foreground">
              Esta tienda aún no ha agregado productos
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden" data-testid={`card-storefront-product-${product.id}`}>
                {product.imageUrl && (
                  <div className="aspect-square bg-muted">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardContent className="p-4">
                  {product.category && (
                    <Badge variant="outline" className="mb-2">{product.category}</Badge>
                  )}
                  <h3 className="font-semibold text-foreground mb-1" data-testid={`text-storefront-product-name-${product.id}`}>
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {product.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-lg font-bold text-primary" data-testid={`text-storefront-product-price-${product.id}`}>
                      ${(product.price / 100).toLocaleString()} CUP
                    </span>
                    <Button 
                      size="sm" 
                      onClick={() => handleWhatsAppContact(product)}
                      data-testid={`button-buy-product-${product.id}`}
                    >
                      <MessageCircle className="w-4 h-4 mr-1" />
                      Comprar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t py-6 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Tienda creada con{" "}
            <Link href="/" className="text-primary hover:underline">
              CubaChop
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
