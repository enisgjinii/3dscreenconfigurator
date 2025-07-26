# Project Structure

## Root Directory
```
├── public/                 # Static assets (3D models, images, icons)
│   ├── *.glb              # 3D model files (Screen.glb, Table-stand.glb, Banner1.glb)
│   ├── *.png/*.jpg        # Reference images and icons
│   └── manifest.json      # PWA manifest
├── src/                   # Source code
├── dist/                  # Production build output
├── .kiro/                 # Kiro IDE configuration
└── node_modules/          # Dependencies
```

## Source Code Organization (`src/`)
```
src/
├── components/            # React components
│   ├── common/           # Reusable UI components
│   ├── AdminLogin.tsx    # Admin authentication
│   ├── AdminPanel.tsx    # Admin management interface
│   ├── Header.tsx        # Top navigation bar
│   └── Sidebar.tsx       # Left sidebar with controls
├── store/                # State management
│   ├── useStore.ts       # Main application state (Zustand)
│   └── adminStore.ts     # Admin-specific state
├── lib/                  # Utilities and constants
│   ├── constants.ts      # App constants (models, presets)
│   └── utils.ts          # Helper functions
├── services/             # External API integrations (empty)
├── App.tsx               # Main application component
├── index.tsx             # React app entry point
└── index.css             # Global styles
```

## Component Architecture
- **App.tsx**: Main layout with 3D canvas, theme provider, and routing logic
- **Sidebar**: File upload, model selection, image adjustments, admin controls
- **Header**: Theme toggle, download functionality
- **AdminPanel**: Model management, settings configuration
- **AdminLogin**: Password-protected admin access

## State Management Pattern
- **useStore.ts**: Main app state (images, 3D models, UI settings, history)
- **adminStore.ts**: Admin configuration (models, settings, authentication)
- **Persistence**: Admin settings saved to localStorage
- **History**: Undo/redo functionality for image adjustments

## File Naming Conventions
- Components: PascalCase (e.g., `AdminPanel.tsx`)
- Stores: camelCase with descriptive names (e.g., `useStore.ts`, `adminStore.ts`)
- Utilities: camelCase (e.g., `utils.ts`, `constants.ts`)
- Assets: kebab-case or descriptive names (e.g., `Screen.glb`, `table.png`)

## Import Patterns
- Use `@/` path alias for src imports: `import { Header } from '@/components/Header'`
- Group imports: React, third-party, local components, utilities
- Dynamic imports for performance: `import('notistack').then(({ enqueueSnackbar }) => ...)`