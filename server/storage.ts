import { eq } from "drizzle-orm";
import { db } from "./db";
import {
  contactInquiries,
  newsletterSignups,
  type InsertContact,
  type Contact,
  type InsertNewsletter,
  type Newsletter,
} from "@shared/schema";

export interface IStorage {
  createContact(contact: InsertContact): Promise<Contact>;
  createNewsletterSignup(signup: InsertNewsletter): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createContact(contact: InsertContact): Promise<Contact> {
    const [result] = await db.insert(contactInquiries).values(contact).returning();
    return result;
  }

  async createNewsletterSignup(signup: InsertNewsletter): Promise<Newsletter> {
    const [result] = await db.insert(newsletterSignups).values(signup).returning();
    return result;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    const [result] = await db
      .select()
      .from(newsletterSignups)
      .where(eq(newsletterSignups.email, email));
    return result;
  }
}

export const storage = new DatabaseStorage();
