# Technology Stack

## Build System & Framework
- **Build Tool**: Vite 7.0.6 (fast development server and optimized builds)
- **Framework**: React 19.1.0 with TypeScript 4.9.5
- **Package Manager**: npm (uses package-lock.json)

## Core Dependencies
- **3D Rendering**: Three.js + @react-three/fiber + @react-three/drei
- **State Management**: Zustand 5.0.6 (with persistence for admin settings)
- **UI Framework**: Material UI 7.2.0 (@mui/material, @mui/icons-material)
- **Styling**: Emotion (@emotion/react, @emotion/styled)
- **Notifications**: notistack 3.0.2
- **Icons**: Lucide React 0.525.0
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities
- **Testing**: Jest + React Testing Library

## Development Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run serve
```

## TypeScript Configuration
- Target: ES5 with modern library support
- Strict mode enabled
- Path aliases: `@/*` maps to `src/*`
- JSX: react-jsx transform

## Key Technical Patterns
- **3D Models**: GLB format stored in `/public` directory
- **Texture Loading**: THREE.TextureLoader with async loading states
- **State Persistence**: Admin settings stored in browser localStorage
- **Image Validation**: Enforced dimensions per 3D model
- **Shader Customization**: Custom fragment shaders for brightness/contrast/saturation
- **Canvas Export**: preserveDrawingBuffer for download functionality