import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { insertStoreSchema, insertProductSchema } from "@shared/schema";
import { z } from "zod";

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/stores/register", async (req, res) => {
    try {
      const registerSchema = insertStoreSchema.extend({
        confirmPassword: z.string(),
      }).refine((data) => data.password === data.confirmPassword, {
        message: "Las contraseñas no coinciden",
        path: ["confirmPassword"],
      });

      const validated = registerSchema.parse(req.body);
      const { confirmPassword, ...storeData } = validated;

      const existingStore = await storage.getStoreByEmail(storeData.email);
      if (existingStore) {
        return res.status(400).json({ message: "Ya existe una tienda con este correo electrónico" });
      }

      let slug = generateSlug(storeData.name);
      let slugExists = await storage.getStoreBySlug(slug);
      let counter = 1;
      while (slugExists) {
        slug = `${generateSlug(storeData.name)}-${counter}`;
        slugExists = await storage.getStoreBySlug(slug);
        counter++;
      }

      const store = await storage.createStore({
        ...storeData,
        slug,
      });

      const { password: _, ...safeStore } = store;
      res.status(201).json(safeStore);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Error creating store:", error);
      res.status(500).json({ message: "Error al crear la tienda" });
    }
  });

  app.post("/api/stores/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const store = await storage.getStoreByEmail(email);
      if (!store || store.password !== password) {
        return res.status(401).json({ message: "Credenciales incorrectas" });
      }

      const { password: _, ...safeStore } = store;
      res.json(safeStore);
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ message: "Error al iniciar sesión" });
    }
  });

  app.get("/api/stores/:id", async (req, res) => {
    try {
      const store = await storage.getStore(req.params.id);
      if (!store) {
        return res.status(404).json({ message: "Tienda no encontrada" });
      }
      const { password: _, ...safeStore } = store;
      res.json(safeStore);
    } catch (error) {
      console.error("Error fetching store:", error);
      res.status(500).json({ message: "Error al obtener la tienda" });
    }
  });

  app.get("/api/stores/slug/:slug", async (req, res) => {
    try {
      const store = await storage.getStoreBySlug(req.params.slug);
      if (!store) {
        return res.status(404).json({ message: "Tienda no encontrada" });
      }
      const { password: _, ...safeStore } = store;
      res.json(safeStore);
    } catch (error) {
      console.error("Error fetching store:", error);
      res.status(500).json({ message: "Error al obtener la tienda" });
    }
  });

  app.patch("/api/stores/:id", async (req, res) => {
    try {
      const updateSchema = insertStoreSchema.partial();
      const validated = updateSchema.parse(req.body);
      
      const store = await storage.updateStore(req.params.id, validated);
      if (!store) {
        return res.status(404).json({ message: "Tienda no encontrada" });
      }
      const { password: _, ...safeStore } = store;
      res.json(safeStore);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Error updating store:", error);
      res.status(500).json({ message: "Error al actualizar la tienda" });
    }
  });

  app.get("/api/stores/:storeId/products", async (req, res) => {
    try {
      const products = await storage.getProducts(req.params.storeId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Error al obtener productos" });
    }
  });

  app.post("/api/stores/:storeId/products", async (req, res) => {
    try {
      const validated = insertProductSchema.parse({
        ...req.body,
        storeId: req.params.storeId,
      });
      
      const product = await storage.createProduct(validated);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Error creating product:", error);
      res.status(500).json({ message: "Error al crear el producto" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const updateSchema = insertProductSchema.partial();
      const validated = updateSchema.parse(req.body);
      
      const product = await storage.updateProduct(req.params.id, validated);
      if (!product) {
        return res.status(404).json({ message: "Producto no encontrado" });
      }
      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Error updating product:", error);
      res.status(500).json({ message: "Error al actualizar el producto" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Producto no encontrado" });
      }
      res.json({ message: "Producto eliminado" });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Error al eliminar el producto" });
    }
  });

  return httpServer;
}
