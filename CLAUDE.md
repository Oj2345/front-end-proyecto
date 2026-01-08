# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based e-commerce storefront called "tienda-online-react" built with Vite. It's a minimal online store with login, product catalog, and product detail views.

## Development Commands

```bash
# Start development server (default port 5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Architecture

### Routing Structure

The application uses React Router v7 for client-side routing with three main routes:

- `/` - Login page (entry point)
- `/catalogo` - Product catalog grid view
- `/detalle/:id` - Product detail page with dynamic ID parameter

All routes are configured in `src/App.jsx` using `BrowserRouter`.

### Project Structure

```
src/
├── pages/           # Route components
│   ├── Login.jsx       # Landing page with basic form validation
│   ├── Catalogo.jsx    # Product grid display
│   └── DetalleProducto.jsx  # Individual product view with size selection
├── styles/          # Page-specific CSS files
│   ├── Login.css
│   ├── Catalogo.css
│   └── DetalleProducto.css
├── assets/          # Static images
├── App.jsx          # Router configuration
└── main.jsx         # React root render
```

### Current State Management

The app currently has NO global state management:
- Login page uses local `useState` for form fields (email, password)
- Navigation is handled via `useNavigate()` hook
- Product data is hardcoded in components (no API integration yet)
- DetalleProducto uses `useParams()` to read route parameters but only renders product ID 1

### Styling Approach

Each page component has its own CSS file in `src/styles/`. No CSS framework is used - all styling is vanilla CSS with class-based selectors.

## Technology Stack

- React 19.2.0
- React Router DOM 7.11.0
- Vite 7.2.4 (build tool)
- ESLint 9.39.1 (using flat config format)

## Important Notes

### ESLint Configuration

This project uses the new ESLint flat config format (`eslint.config.js`). Key rules:
- Ignores `dist` directory
- Enforces React Hooks rules
- Allows unused variables that start with uppercase letters or underscores
- React Refresh plugin enabled for Vite HMR

### Current Limitations

- No authentication backend (login just checks for non-empty fields)
- Product data is hardcoded (no API/database integration)
- Only product ID 1 has a working detail page
- No shopping cart functionality implemented (button exists but has no handler)
- No persistent state between page reloads
