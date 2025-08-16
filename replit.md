# Overview

Elegance Hostel is a modern student accommodation website built for properties near Manipal University Jaipur. The application serves as a comprehensive platform for students to explore facilities, view accommodations, book rooms, register for stays, and contact the hostel. It features a responsive design with interactive components including photo galleries, video showcases, testimonials, and real-time contact forms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a component-based architecture. The application uses Vite as the build tool and development server, with Wouter for client-side routing. The UI is constructed using shadcn/ui components built on top of Radix UI primitives, styled with Tailwind CSS for consistent design and responsive layouts.

The architecture implements a single-page application (SPA) pattern with modular components organized by feature. Form handling is managed through React Hook Form with Zod validation, while state management utilizes React Query for server state and local React state for UI interactions.

## Backend Architecture
The backend follows a RESTful API design using Express.js with TypeScript. The server implements a layered architecture with clear separation between routing, business logic, and data access. File uploads are handled through Multer middleware with configurable storage for images and videos.

The application uses an in-memory storage implementation (MemStorage) that can be easily swapped for persistent storage solutions. The storage layer is abstracted through an interface pattern, supporting operations for queries, bookings, registrations, gallery images, testimonials, and videos.

## Data Management
Database schemas are defined using Drizzle ORM with PostgreSQL as the target database. The schema includes tables for user queries, room bookings, student registrations, gallery images, testimonials, and video content. All schemas include validation rules through Zod for type safety and data integrity.

The application implements a dual-storage approach where the current in-memory implementation can be replaced with Drizzle-based database operations. Migration scripts are configured through Drizzle Kit for database schema management.

## Component Design
The UI components are built using a design system approach with shadcn/ui providing consistent styling and behavior. Components are organized into reusable modules including forms, modals, galleries, and navigation elements. The design implements a custom brand color scheme for Elegance Hostel with CSS custom properties.

Interactive features include booking modals, registration forms, photo gallery with upload capabilities, video showcase, testimonials carousel, and contact forms. All components are responsive and include proper accessibility attributes.

## File Upload System
The application supports file uploads for both images and videos through a configured Multer setup. Files are stored locally in an uploads directory with unique naming conventions. The system includes file type validation, size limits, and proper error handling for upload operations.

## Development Workflow
The development setup uses concurrent processes for frontend and backend development. TypeScript compilation is configured for both client and server code with shared types through a common schema module. The build process outputs optimized static files and a bundled server application for production deployment.

# External Dependencies

## UI Framework
- React 18 with TypeScript for component development
- Vite for build tooling and development server
- Wouter for lightweight client-side routing
- Tailwind CSS for utility-first styling

## Component Libraries
- Radix UI primitives for accessible component foundations
- shadcn/ui for pre-built component implementations
- Lucide React for consistent icon system

## Backend Framework
- Express.js for HTTP server and API routing
- Multer for multipart form data and file uploads
- CORS handling for cross-origin requests

## Data Management
- Drizzle ORM for database schema and query building
- Neon Database serverless PostgreSQL for production data storage
- Zod for runtime schema validation and type inference

## Form Handling
- React Hook Form for performant form management
- Hookform Resolvers for Zod integration
- Date-fns for date manipulation and formatting

## State Management
- TanStack React Query for server state management
- React Context for global UI state
- Local component state for isolated interactions

## Development Tools
- TypeScript for static type checking
- ESBuild for fast JavaScript bundling
- PostCSS with Autoprefixer for CSS processing

## Production Services
- Neon Database for PostgreSQL hosting
- File system storage for uploaded media (configurable for cloud storage)
- Environment-based configuration for database connections