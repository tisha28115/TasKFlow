# Task Management Application

## Overview

This is a modern task management application built with React and Express. The app allows users to create, manage, and track tasks with features like priority levels, due dates, notifications, and completion tracking. The application uses a clean, responsive interface built with shadcn/ui components and follows a full-stack architecture with real-time updates.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Notifications**: Browser Notification API for task reminders

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with proper HTTP status codes and error handling
- **Development**: Hot reload with Vite middleware integration
- **Storage**: In-memory storage with interface-based design for easy database migration

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (via Neon Database serverless)
- **Schema**: Shared TypeScript schema definitions between client and server
- **Validation**: Zod schemas for runtime type validation
- **Migration**: Drizzle Kit for database migrations

### API Structure
The application follows a RESTful API design:
- `GET /api/tasks` - Retrieve all tasks
- `GET /api/tasks/:id` - Retrieve single task
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id` - Update existing task
- `DELETE /api/tasks/:id` - Delete task

### Authentication and Authorization
- User schema defined with username/password fields
- Storage interface includes user management methods
- Session management configured with connect-pg-simple for PostgreSQL sessions

### Build and Deployment
- **Development**: Vite dev server with Express API proxy
- **Production**: Static React build served by Express with API routes
- **Build Tool**: esbuild for server bundling, Vite for client bundling
- **Type Checking**: TypeScript compiler with strict mode enabled

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management and validation
- **zod**: Runtime type validation and schema definition

### UI Dependencies
- **@radix-ui/***: Headless UI components for accessibility
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library
- **date-fns**: Date manipulation and formatting

### Development Dependencies
- **vite**: Build tool and dev server
- **typescript**: Type checking and compilation
- **@replit/vite-plugin-***: Replit-specific development tools
- **esbuild**: Fast JavaScript bundler for production builds

### Third-party Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Browser Notification API**: Native browser notifications for task reminders
- **Replit**: Development environment with integrated tooling