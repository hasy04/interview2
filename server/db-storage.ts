import 'dotenv/config';
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import { users, type User, type InsertUser, type ConversationMessage } from "@shared/schema";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { IStorage } from "./storage";

const PostgresSessionStore = connectPg(session);

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;
  private conversations: Map<string, ConversationMessage[]>;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      conString: process.env.DATABASE_URL!,
      createTableIfMissing: true,
    });
    this.conversations = new Map();

    // ensure required tables exist (runs async and won't block constructor)
    void this.ensureTables();
  }

  // create minimal users table if it doesn't exist to avoid "relation does not exist" errors
  private async ensureTables(): Promise<void> {
    try {
      await sql.query(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          username TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
        );
      `);
    } catch (err) {
      // log so startup doesn't crash; inspect logs for failures
      // adjust columns/types to match your @shared/schema / migrations if needed
      // eslint-disable-next-line no-console
      console.error('Failed to ensure users table exists:', err);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getConversationHistory(sessionId: string): Promise<ConversationMessage[]> {
    return this.conversations.get(sessionId) || [];
  }

  async saveConversationHistory(sessionId: string, messages: ConversationMessage[]): Promise<void> {
    this.conversations.set(sessionId, messages);
  }
}
