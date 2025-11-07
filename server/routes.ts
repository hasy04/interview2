import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import axios from "axios";
import multer from "multer";
import FormData from "form-data";
import { z } from "zod";
import { conversationMessageSchema, type ConversationMessage } from "@shared/schema";

const upload = multer({ storage: multer.memoryStorage() });

const SYSTEM_PROMPT = `You are an AI interviewer. Ask one question at a time and wait for the candidate's response. After about 5-6 questions, provide a short performance summary. Keep your questions professional and relevant to a job interview context. Be encouraging but also provide constructive feedback.`;

export async function registerRoutes(app: Express): Promise<Server> {
  setupAuth(app);
  app.post("/api/interview", async (req, res) => {
    try {
      const requestSchema = z.object({
        sessionId: z.string(),
        userMessage: z.string().optional(),
        isFirstMessage: z.boolean().optional(),
      });

      const { sessionId, userMessage, isFirstMessage } = requestSchema.parse(req.body);

      let conversationHistory = await storage.getConversationHistory(sessionId);

      if (isFirstMessage) {
        conversationHistory = [
          { role: "system" as const, content: SYSTEM_PROMPT }
        ];
      }

      if (userMessage) {
        conversationHistory.push({
          role: "user" as const,
          content: userMessage,
        });
      }

      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.1-8b-instant",
          messages: conversationHistory,
          temperature: 0.7,
          max_tokens: 500,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          },
        }
      );

      const aiMessage = response.data.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Let's try again.";

      conversationHistory.push({
        role: "assistant" as const,
        content: aiMessage,
      });

      await storage.saveConversationHistory(sessionId, conversationHistory);

      const questionCount = conversationHistory.filter(m => m.role === "assistant").length;

      res.json({
        message: aiMessage,
        questionCount,
        isComplete: questionCount >= 6,
      });
    } catch (error: any) {
      console.error("Error in /api/interview:", error.response?.data || error.message);
      res.status(500).json({ 
        error: "Failed to process interview request",
        details: error.response?.data?.error?.message || error.message
      });
    }
  });

  app.post("/api/transcribe", upload.single("audio"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No audio file provided" });
      }

      const formData = new FormData();
      formData.append("file", req.file.buffer, {
        filename: "audio.webm",
        contentType: req.file.mimetype,
      });
      formData.append("model", "whisper-large-v3");
      formData.append("response_format", "json");
      formData.append("language", "en");

      const response = await axios.post(
        "https://api.groq.com/openai/v1/audio/transcriptions",
        formData,
        {
          headers: {
            ...formData.getHeaders(),
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          },
        }
      );

      res.json({
        text: response.data.text,
      });
    } catch (error: any) {
      console.error("Error in /api/transcribe:", error.response?.data || error.message);
      res.status(500).json({ 
        error: "Failed to transcribe audio",
        details: error.response?.data?.error?.message || error.message
      });
    }
  });

  app.post("/api/voice", async (req, res) => {
    try {
      const requestSchema = z.object({
        text: z.string(),
      });

      const { text } = requestSchema.parse(req.body);

      const response = await axios.post(
        "https://api.murf.ai/v1/speech/generate",
        {
          voiceId: "en-US-ken",
          text: text,
          format: "MP3",
          sampleRate: 24000,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "api-key": process.env.MURF_API_KEY,
          },
        }
      );

      res.json({
        audioUrl: response.data.audioFile,
      });
    } catch (error: any) {
      console.error("Error in /api/voice:", error.response?.data || error.message);
      res.status(500).json({ 
        error: "Failed to generate speech",
        details: error.response?.data?.error?.message || error.message
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
