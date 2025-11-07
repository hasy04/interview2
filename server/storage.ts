import { type User, type InsertUser, type ConversationMessage } from "@shared/schema";
import { randomUUID } from "crypto";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getConversationHistory(sessionId: string): Promise<ConversationMessage[]>;
  saveConversationHistory(sessionId: string, messages: ConversationMessage[]): Promise<void>;
  sessionStore: session.Store;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private conversations: Map<string, ConversationMessage[]>;
  sessionStore: session.Store;

  constructor() {
    this.users = new Map();
    this.conversations = new Map();
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getConversationHistory(sessionId: string): Promise<ConversationMessage[]> {
    return this.conversations.get(sessionId) || [];
  }

  async saveConversationHistory(sessionId: string, messages: ConversationMessage[]): Promise<void> {
    this.conversations.set(sessionId, messages);
  }
}

import { DatabaseStorage } from "./db-storage";

export const storage = process.env.DATABASE_URL 
  ? new DatabaseStorage() 
  : new MemStorage();
