# AI Mock Interview App

## Overview

An AI-powered mock interview application that simulates realistic job interviews using conversational AI. The app features both text and voice input capabilities, real-time AI responses, and post-interview performance summaries. Built with a modern full-stack architecture focused on simplicity and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with Vite as the build tool and development server.

**UI Component Library**: Shadcn/ui (Radix UI primitives) with TailwindCSS for styling. This provides a comprehensive set of accessible, pre-built components that follow Material Design-inspired minimal aesthetics.

**Design System**: 
- Utilizes a "New York" style variant of Shadcn/ui components
- Custom color system based on HSL values with CSS variables for theming
- Typography: Inter/Roboto fonts from Google Fonts
- Spacing: Consistent 4px-based scale (4, 6, 8, 12, 16)
- Layout: Mobile-first responsive design with centered max-width containers

**State Management**: React hooks for local state, TanStack Query (React Query) for server state management with optimistic updates and caching disabled for real-time interview data.

**Routing**: Wouter - a minimal client-side router (alternative to React Router).

**Animation**: Framer Motion for smooth transitions and micro-interactions (message bubbles, typing indicators, modal animations).

**Key UI Patterns**:
- Chat-style interface with distinct AI (left-aligned, gray) and user (right-aligned, blue) message bubbles
- Fixed header navigation with minimal chrome
- Fixed bottom input area with voice/text toggle
- Full-screen modal for interview summary display
- Typing indicators during AI processing

### Backend Architecture

**Runtime**: Node.js with Express.js framework.

**API Design**: RESTful endpoints with JSON request/response format.

**Core Endpoints**:
- `POST /api/interview` - Main conversation handler that manages interview flow, sends messages to Groq API, and returns AI responses with completion status
- `POST /api/transcribe` - Audio transcription using Groq Whisper API for voice input processing
- `POST /api/voice` - Text-to-speech conversion using Murf API for audio playback

**Session Management**: In-memory session storage with conversation history keyed by session ID. Each session maintains full message context for the AI.

**Middleware Stack**:
- JSON body parser with raw body capture for webhook support
- URL-encoded form data parser
- Request logging with response time tracking
- Multer for multipart/form-data (audio file uploads)

**Development Tools**: 
- Hot module replacement via Vite middleware integration
- Custom error overlay for runtime errors
- TypeScript compilation checking without emit

### Data Storage

**Primary Storage**: In-memory storage implementation (`MemStorage` class) for development and prototyping.

**Database Schema** (Drizzle ORM with PostgreSQL dialect):
- User authentication table with username/password fields
- Conversation history stored per session with role-based messages (system/user/assistant)
- Schema location: `shared/schema.ts` using Drizzle's declarative table definitions

**Migration Strategy**: Drizzle Kit for schema migrations with PostgreSQL as the target dialect. Production deployments expect `DATABASE_URL` environment variable.

**Storage Interface**: Abstracted `IStorage` interface allowing for easy swapping between in-memory (development) and database-backed (production) implementations.

### Authentication & Authorization

**Current State**: Basic user schema defined with username/password fields but authentication flow not yet implemented in routes.

**Planned Approach**: Traditional session-based authentication with express-session and connect-pg-simple for PostgreSQL session store.

## External Dependencies

### AI Services

**Groq API** (`https://api.groq.com/openai/v1/chat/completions`):
- Primary LLM provider using the `llama-3.1-8b-instant` model (updated from deprecated llama3-8b-8192)
- OpenAI-compatible API format
- Used for interview question generation and conversation management
- Requires `GROQ_API_KEY` environment variable
- Temperature: 0.7, Max tokens: 500

**Groq Whisper API** (`https://api.groq.com/openai/v1/audio/transcriptions`):
- Audio-to-text transcription for voice input using whisper-large-v3 model
- Converts recorded audio from browser MediaRecorder API to text before sending to main chat API
- Endpoint: `/api/transcribe` handles audio file uploads via multer
- Returns transcribed text that is fed back into the conversation flow

**Murf API** (`https://api.murfai.com/v1/speech/generate`):
- Text-to-speech service for converting AI interviewer responses to audio
- Endpoint: `/api/voice` handles TTS conversion
- Requires `MURF_API_KEY` environment variable
- Returns audio URL that is played back in browser via HTML5 Audio API

### Database

**Neon Serverless PostgreSQL** (`@neondatabase/serverless`):
- Serverless PostgreSQL provider designed for edge/serverless environments
- Connection via `DATABASE_URL` environment variable
- Used with Drizzle ORM for type-safe database queries

### Build & Development Tools

**Vite**: Frontend build tool and dev server with:
- React plugin for JSX/Fast Refresh
- Runtime error modal overlay (Replit-specific)
- Path aliasing for clean imports (`@/`, `@shared/`, `@assets/`)
- Development banner and cartographer plugins for Replit environment

**TypeScript**: Full-stack type safety with:
- Shared types between client/server via `shared/` directory
- Zod schemas for runtime validation and type inference
- Drizzle Zod integration for database schema validation

**PostCSS**: CSS processing with TailwindCSS and Autoprefixer plugins.

### Runtime Dependencies

**Core Libraries**:
- Axios for HTTP requests to external APIs
- Zod for schema validation and type safety
- Nanoid for generating unique identifiers
- date-fns for date manipulation

**Media Handling**:
- Browser MediaRecorder API for audio recording (client-side)
- Multer for handling multipart uploads (server-side)
- FormData for sending audio files to Groq Whisper

**Development Packages**:
- tsx for running TypeScript directly in development
- esbuild for bundling server code in production
- drizzle-kit for database schema management and migrations