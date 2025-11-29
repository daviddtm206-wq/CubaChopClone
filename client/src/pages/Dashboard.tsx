import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  Store, 
  Package, 
  Plus, 
  Trash2, 
  Edit, 
  LogOut,
  Loader2,
  ExternalLink,
  ShoppingBag
} from "lucide-react";
import { Link, useLocation } from "wouter";
import type { Store as StoreType, Product } from "@shared/schema";

type SafeStore = Omit<StoreType, "password">;

export default function Dashboard() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [store, setStore] = useState<SafeStore | null>(null);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
  });

  useEffect(() => {
    const storedStore = localStorage.getItem("currentStore");
    if (storedStore) {
      setStore(JSON.parse(storedStore));
    } else {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/stores", store?.id, "products"],
    enabled: !!store?.id,
  });

  const createProductMutation = useMutation({
    mutationFn: async (product: typeof productForm) => {
      return apiRequest("POST", `/api/stores/${store?.id}/products`, {
        ...product,
        price: parseInt(product.price) * 100,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stores", store?.id, "products"] });
      setIsAddProductOpen(false);
      resetProductForm();
      toast({
        title: "Producto creado",
        description: "El producto se ha agregado a tu tienda",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo crear el producto",
        variant: "destructive",
      });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, ...product }: { id: string } & typeof productForm) => {
      return apiRequest("PATCH", `/api/products/${id}`, {
        ...product,
        price: parseInt(product.price) * 100,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stores", store?.id, "products"] });
      setEditingProduct(null);
      resetProductForm();
      toast({
        title: "Producto actualizado",
        description: "Los cambios se han guardado",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo actualizar el producto",
        variant: "destructive",
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stores", store?.id, "products"] });
      toast({
        title: "Producto eliminado",
        description: "El producto ha sido eliminado de tu tienda",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo eliminar el producto",
        variant: "destructive",
      });
    },
  });

  const resetProductForm = () => {
    setProductForm({
      name: "",
      description: "",
      price: "",
      category: "",
      imageUrl: "",
    });
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct.id, ...productForm });
    } else {
      createProductMutation.mutate(productForm);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description || "",
      price: String(product.price / 100),
      category: product.category || "",
      imageUrl: product.imageUrl || "",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("currentStore");
    setLocation("/");
  };

  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Store className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">{store.name}</h1>
              <p className="text-xs text-muted-foreground">Panel de control</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Link href={`/tienda/${store.slug}`}>
              <Button variant="outline" size="sm" data-testid="button-view-store">
                <ExternalLink className="w-4 h-4 mr-2" />
                Ver tienda
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
              <Package className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-product-count">{products.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Estado</CardTitle>
              <ShoppingBag className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600" data-testid="text-store-status">Activa</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">URL de tu tienda</CardTitle>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground truncate" data-testid="text-store-url">
                /tienda/{store.slug}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap">
            <div>
              <CardTitle>Mis Productos</CardTitle>
              <CardDescription>Gestiona los productos de tu tienda</CardDescription>
            </div>
            <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => { resetProductForm(); setEditingProduct(null); }} data-testid="button-add-product">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Producto
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Agregar Nuevo Producto</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleProductSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="productName">Nombre del producto</Label>
                    <Input
                      id="productName"
                      placeholder="Ej: Camiseta deportiva"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      required
                      data-testid="input-product-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="productDescription">Descripción</Label>
                    <Textarea
                      id="productDescription"
                      placeholder="Describe tu producto..."
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      data-testid="input-product-description"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="productPrice">Precio (CUP)</Label>
                      <Input
                        id="productPrice"
                        type="number"
                        placeholder="0"
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        required
                        data-testid="input-product-price"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="productCategory">Categoría</Label>
                      <Input
                        id="productCategory"
                        placeholder="Ej: Ropa"
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        data-testid="input-product-category"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="productImage">URL de imagen</Label>
                    <Input
                      id="productImage"
                      type="url"
                      placeholder="https://ejemplo.com/imagen.jpg"
                      value={productForm.imageUrl}
                      onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                      data-testid="input-product-image"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={createProductMutation.isPending}
                    data-testid="button-submit-product"
                  >
                    {createProductMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creando...
                      </>
                    ) : (
                      "Agregar Producto"
                    )}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            {productsLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium text-foreground mb-2">Sin productos</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Agrega tu primer producto para empezar a vender
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <Card key={product.id} data-testid={`card-product-${product.id}`}>
                    <CardContent className="p-4">
                      {product.imageUrl && (
                        <div className="aspect-square rounded-md overflow-hidden mb-3 bg-muted">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <h4 className="font-medium text-foreground truncate" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {product.description}
                      </p>
                      <p className="font-semibold text-primary" data-testid={`text-product-price-${product.id}`}>
                        ${(product.price / 100).toLocaleString()} CUP
                      </p>
                      <div className="flex gap-2 mt-3">
                        <Dialog open={editingProduct?.id === product.id} onOpenChange={(open) => !open && setEditingProduct(null)}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => handleEditProduct(product)}
                              data-testid={`button-edit-product-${product.id}`}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Editar Producto</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleProductSubmit} className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="editProductName">Nombre del producto</Label>
                                <Input
                                  id="editProductName"
                                  value={productForm.name}
                                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="editProductDescription">Descripción</Label>
                                <Textarea
                                  id="editProductDescription"
                                  value={productForm.description}
                                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="editProductPrice">Precio (CUP)</Label>
                                  <Input
                                    id="editProductPrice"
                                    type="number"
                                    value={productForm.price}
                                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                                    required
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="editProductCategory">Categoría</Label>
                                  <Input
                                    id="editProductCategory"
                                    value={productForm.category}
                                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="editProductImage">URL de imagen</Label>
                                <Input
                                  id="editProductImage"
                                  type="url"
                                  value={productForm.imageUrl}
                                  onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                                />
                              </div>
                              <Button 
                                type="submit" 
                                className="w-full" 
                                disabled={updateProductMutation.isPending}
                              >
                                {updateProductMutation.isPending ? (
                                  <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Guardando...
                                  </>
                                ) : (
                                  "Guardar Cambios"
                                )}
                              </Button>
                            </form>
                          </DialogContent>
                        </Dialog>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => deleteProductMutation.mutate(product.id)}
                          disabled={deleteProductMutation.isPending}
                          data-testid={`button-delete-product-${product.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
