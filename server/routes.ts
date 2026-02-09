import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertNewsletterSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid form data", errors: parsed.error.flatten() });
      }
      const contact = await storage.createContact(parsed.data);
      return res.status(201).json({ message: "Thank you for reaching out! We'll get back to you soon.", contact });
    } catch (error) {
      console.error("Contact form error:", error);
      return res.status(500).json({ message: "Something went wrong. Please try again." });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
    try {
      const parsed = insertNewsletterSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Please enter a valid email address." });
      }
      const existing = await storage.getNewsletterByEmail(parsed.data.email);
      if (existing) {
        return res.status(200).json({ message: "You're already subscribed!" });
      }
      const signup = await storage.createNewsletterSignup(parsed.data);
      return res.status(201).json({ message: "Welcome aboard! You're now subscribed to our newsletter.", signup });
    } catch (error) {
      console.error("Newsletter signup error:", error);
      return res.status(500).json({ message: "Something went wrong. Please try again." });
    }
  });

  return httpServer;
}
