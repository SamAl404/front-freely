# Freely - Freelancer Platform

A modern freelancing platform connecting clients with talented freelancers. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🔐 JWT authentication with Spring Security backend
- 👤 Freelancer profiles and browsing
- 📊 Client dashboard with project management
- 💬 Real-time messaging system
- 🔔 Notifications center
- 📱 Responsive design

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Spring Boot** backend (separate repository)

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- Spring Boot backend running on `http://localhost:8080`

### Installation

1. Clone and install dependencies:

```bash
git clone https://github.com/SamAl404/front-freely.git
cd front-freely
pnpm install
```

2. Run the development server:

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login/Signup pages
│   ├── dashboard/       # Dashboard, messages, notifications
│   ├── freelancer/      # Freelancer listings and profiles
│   └── contexts/        # Auth context
├── components/
│   ├── dashboard/       # Dashboard components
│   ├── freelancer/      # Freelancer components
│   └── ui/              # shadcn/ui components
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
