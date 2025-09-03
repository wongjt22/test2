import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all hats
  app.get("/api/hats", async (req, res) => {
    try {
      const hats = await storage.getHats();
      res.json(hats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hats" });
    }
  });

  // Get featured hats
  app.get("/api/hats/featured", async (req, res) => {
    try {
      const hats = await storage.getFeaturedHats();
      res.json(hats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured hats" });
    }
  });

  // Get hats by category
  app.get("/api/hats/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const hats = await storage.getHatsByCategory(category);
      res.json(hats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hats by category" });
    }
  });

  // Get single hat
  app.get("/api/hats/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const hat = await storage.getHat(id);
      if (!hat) {
        return res.status(404).json({ message: "Hat not found" });
      }
      res.json(hat);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hat" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
