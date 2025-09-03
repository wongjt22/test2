# Overview

This is a luxury hat e-commerce website called "Artisan Hattery" built with a modern full-stack architecture. The application showcases premium handcrafted hats with an elegant, sophisticated design featuring detailed product catalogs, brand storytelling, and craftsmanship highlights. The frontend presents a single-page application with smooth scrolling sections including hero content, featured collections, brand heritage, craftsmanship details, materials sourcing, and a complete inventory gallery.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool and development server
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Typography**: Custom font stack including Playfair Display (serif), Inter (sans-serif), and Menlo (monospace)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with endpoints for hat retrieval, categories, and featured products
- **Development Server**: Vite middleware integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with structured JSON responses

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database connection
- **ORM**: Drizzle ORM for type-safe database queries and schema management
- **Schema**: Defined in shared TypeScript files with Zod validation schemas
- **Development Storage**: In-memory storage implementation for development with sample data
- **Migrations**: Drizzle Kit for database migrations and schema synchronization

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user table with username/password fields prepared for future authentication implementation
- **Current State**: Authentication endpoints and middleware not yet implemented but schema is prepared

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database driver for Neon
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Integration between Drizzle and Zod for schema validation
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library for React

### UI and Styling Dependencies
- **@radix-ui/react-***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating component variants
- **clsx**: Utility for constructing className strings conditionally
- **lucide-react**: Icon library with React components

### Development and Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

### Additional Libraries
- **date-fns**: Date utility library
- **embla-carousel-react**: Carousel component for product galleries
- **nanoid**: Unique ID generation
- **react-hook-form**: Form handling with @hookform/resolvers for validation
- **cmdk**: Command palette component