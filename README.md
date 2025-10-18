# Dynamic UI Editor - Furniture Product Customizer

Real-time customization interface for furniture product displays built as my final year project. Implements live preview functionality with comprehensive styling controls.

## Setup & Execution

```bash
npm install
npm run dev
```

Server starts on port 5173. Pretty straightforward.

## Architecture & Components

### Core Components
- **`App.jsx`** - Root component implementing 60/40 split-screen layout pattern
- **`ProductDisplayCard.jsx`** - Main display component with integrated gallery and control system
- **`Editor.jsx`** - Control interface with organized sections for all customization parameters
- **`StyleContext.jsx`** - Centralized state management using React Context API

### Customizable Parameters
Typography (font family, weight, size), button styling (radius, shadows, alignment, colors), gallery layout, container padding, border properties, and product-specific options.

## Implementation Overview

Data flows from Editor controls through Context API to ProductDisplayCard. When users modify values, `updateStyle()` triggers state updates which propagate to styled-components via transient props, achieving real-time re-rendering. Configuration export functionality provided via JSON serialization.

## Technical Decisions & Rationale

**State Management:** Opted for React Context API over Redux/Zustand. Given the application scope (~2000 LOC total), Context provides sufficient functionality while reducing complexity and bundle size. No middleware requirements justified the simpler approach.

**Styling Solution:** styled-components chosen for CSS-in-JS implementation. Enables component-scoped styling with dynamic theming through props, eliminating global namespace conflicts. Alternative considered was Tailwind CSS, but dynamic runtime styling requirements favored styled-components.

**Responsive Mobile Preview:** Implemented device frame mockup using CSS pseudo-elements and responsive units (`clamp()`, `min()`). Frame dimensions adapt fluidly across viewport sizes while maintaining proper aspect ratios.

**Font Loading Strategy:** Google Fonts CDN utilized for external font resources. Reduces build complexity and leverages browser caching mechanisms across domains.

## UX Enhancements

- **Real-time Preview:** Eliminates traditional form submission patterns - changes reflect immediately (< 16ms via React reconciliation)
- **Modern Interface:** Card-based section organization with visual hierarchy using color-coded headers
- **Interactive Controls:** Zoom/rotate/reset functionality with overlay controls positioned via absolute positioning and z-index management
- **Progressive Disclosure:** Auto-hiding zoom indicator prevents UI clutter while providing necessary feedback
- **Font Inheritance Fix:** Implemented `font-family: inherit` on all descendants to resolve styled-component inheritance issues
- **Dual Export Options:** Console logging for development workflow + file download with timestamp for persistence
- **Confirmation Patterns:** Reset action requires user confirmation to prevent accidental data loss

## Tech Stack

React 18.3.1, Vite 7.1.10 (ES build tooling), styled-components 6.x

Approximately 40 hours development time. Major debugging involved font inheritance propagation and z-index stacking contexts.
