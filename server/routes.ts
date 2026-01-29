import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertMessageSchema } from "@shared/schema";
import { sendContactEmail } from "./sendgrid";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(input);
      
      try {
        await sendContactEmail(input.name, input.email, input.message);
      } catch (emailErr) {
        console.error("Failed to send email:", emailErr);
      }
      
      res.status(200).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  // Seed data if empty
  const products = await storage.getProducts();
  if (products.length === 0) {
    await storage.createProduct({
      name: "Miscela Napoli - Cialde ESE 44mm",
      description: "Gusto forte e deciso, cremosità persistente. La vera tradizione napoletana.",
      category: "pods",
      imageUrl: "/capsules.jpg"
    });
    await storage.createProduct({
      name: "Capsule Compatibili Nespresso - Intenso",
      description: "Un espresso corposo con note di cioccolato fondente.",
      category: "capsules",
      imageUrl: "/capsules.jpg"
    });
    await storage.createProduct({
      name: "Caffè in Grani - Miscela Bar 1kg",
      description: "Selezione pregiata di Arabica e Robusta per un caffè da bar a casa tua.",
      category: "beans",
      imageUrl: "/beans.jpg"
    });
    await storage.createProduct({
      name: "Macchina a Cialde - Modello Base",
      description: "Semplice, robusta e affidabile. L'ideale per un caffè perfetto ogni volta.",
      category: "machines",
      imageUrl: "/machines.jpg"
    });
  }

  return httpServer;
}
