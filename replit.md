# CubaChop - E-commerce Platform for Cuban Entrepreneurs

## Overview

CubaChop is a modern e-commerce platform specifically designed for Cuban entrepreneurs. The application enables users to create and manage online stores, with features tailored to the Cuban market including multi-currency support (CUP, USD, MLC), product management with variants, delivery pricing configuration, and a sales manager network system. The platform emphasizes a professional, modern design inspired by leading e-commerce platforms like Shopify and Etsy, combined with the visual polish of SaaS products like Linear and Stripe.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching

**UI Component System**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component library (New York style variant) for consistent, customizable components
- Tailwind CSS for utility-first styling with custom design system
- Class Variance Authority (CVA) for component variant management

**Design System**
- Custom color palette with primary (orange #FF6B1A), secondary (teal), and neutral colors
- HSL-based color system with CSS variables for theme consistency
- Typography using Inter font family with multiple weights (400-900)
- Spacing system based on Tailwind's default scale (4, 6, 8, 12, 16, 20, 24, 32)
- Comprehensive design guidelines documented in Spanish for Cuban market

**State Management**
- React hooks for local component state
- TanStack Query for server state, caching, and data synchronization
- Custom hooks for cross-cutting concerns (mobile detection, toasts)

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- Node.js runtime with ES modules
- HTTP server creation for potential WebSocket support
- Custom middleware for request logging and JSON parsing

**Data Layer**
- Drizzle ORM for type-safe database operations
- PostgreSQL via Neon Database serverless driver
- WebSocket-based database connection pooling
- Schema-first approach with Drizzle-Zod for validation

**Storage Interface**
- Abstract storage interface (IStorage) for CRUD operations
- In-memory storage implementation for development (MemStorage)
- Designed to be swapped with database-backed storage in production

**API Design**
- RESTful API structure with `/api` prefix
- JSON request/response format
- Session-based authentication foundation (express-session configured)
- Rate limiting and CORS support prepared

### Database Schema

**Current Tables**
- Users table with UUID primary keys, username, and password fields
- Schema uses PostgreSQL's `gen_random_uuid()` for ID generation
- Drizzle schema with Zod validation for type safety

**Design Patterns**
- Single source of truth for schema definitions in `shared/schema.ts`
- Type inference from schema for compile-time safety
- Migration support via Drizzle Kit

### Build & Deployment

**Build Process**
- Client: Vite builds React application to `dist/public`
- Server: esbuild bundles Express server to `dist/index.cjs`
- Selective dependency bundling to reduce cold start times
- Production build combines both client and server artifacts

**Development Workflow**
- Hot Module Replacement (HMR) via Vite for fast development
- Server restarts handled by tsx for TypeScript execution
- Separate development and production configurations

## External Dependencies

### Database & Infrastructure
- **Neon Database** - Serverless PostgreSQL provider with WebSocket support
- **Drizzle ORM** - TypeScript ORM for database operations and migrations

### UI & Styling
- **Radix UI** - Comprehensive set of accessible component primitives (accordion, dialog, dropdown, select, etc.)
- **Tailwind CSS** - Utility-first CSS framework with custom configuration
- **Lucide React** - Icon library for consistent iconography
- **React Icons** - Additional icon sets (specifically for social media icons)
- **Embla Carousel** - Carousel/slider component for testimonials and demos

### Forms & Validation
- **React Hook Form** - Form state management and validation
- **Zod** - Schema validation for forms and API data
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### Data Fetching & State
- **TanStack Query** - Server state management with caching and synchronization
- **date-fns** - Date manipulation and formatting utilities

### Development Tools
- **TypeScript** - Type safety across the entire codebase
- **Vite Plugins** - Runtime error overlay, cartographer (Replit-specific), dev banner
- **ESBuild** - Fast JavaScript bundler for production builds

### Utilities
- **clsx & tailwind-merge** - Dynamic className composition
- **class-variance-authority** - Component variant management
- **nanoid** - Unique ID generation for client-side operations

### Potential Future Integrations
The package.json includes dependencies that suggest planned features:
- **Stripe** - Payment processing integration
- **Nodemailer** - Email notifications
- **Multer** - File upload handling
- **OpenAI / Google Generative AI** - AI-powered features
- **Passport** - Authentication strategies
- **XLSX** - Spreadsheet import/export
- **WebSocket (ws)** - Real-time communication