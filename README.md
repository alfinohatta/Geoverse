# Geoverse - Modern Landing Page

This is a modern and vibrant landing page for Geoverse, a fictional company focused on sustainable and innovative mobility solutions. The project is built with Next.js and showcases a variety of sections commonly found in a corporate or product website.

## Project Structure

The project follows a standard Next.js App Router structure:

```
/
├── public/
├── src/
│   ├── app/
│   │   ├── (main)/
│   │   │   ├── page.tsx       # Main page component
│   │   │   └── layout.tsx     # Root layout
│   │   ├── globals.css      # Global styles and Tailwind directives
│   │   └── actions.ts       # Server actions (e.g., form submissions)
│   ├── components/
│   │   ├── layout/            # Layout components (Header, Footer)
│   │   ├── sections/          # Page sections (Hero, About, etc.)
│   │   ├── ui/                # Reusable UI components from ShadCN
│   │   └── section-title.tsx  # Reusable section title component
│   ├── hooks/
│   │   ├── use-toast.ts       # Custom hook for toast notifications
│   │   └── use-mobile.ts      # Custom hook to detect mobile devices
│   └── lib/
│       └── utils.ts           # Utility functions (e.g., cn for classnames)
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Tools & Frameworks

- **[Next.js](https://nextjs.org/)**: The React framework for building full-stack web applications.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[ShadCN/UI](https://ui.shadcn.com/)**: A collection of re-usable components built using Radix UI and Tailwind CSS.
- **[Lucide React](https://lucide.dev/)**: A beautiful and consistent icon library.
- **[React Hook Form](https://react-hook-form.com/)**: A library for managing forms in React.
- **[Zod](https://zod.dev/)**: A TypeScript-first schema declaration and validation library.

## Getting Started

To get the project up and running on your local machine, follow these steps:

### 1. Install Dependencies

First, you need to install the necessary packages using npm:

```bash
npm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading. Open [http://localhost:9002](http://localhost:9002) (or the port specified in your console) to view it in your browser.

The page will automatically reload if you make edits to the code.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a production server.
- `npm run lint`: Runs the linter to check for code quality issues.
- `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
