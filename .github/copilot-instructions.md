<!-- Dynamic UI Editor - Copilot Instructions -->

## Project Overview
This is a React-based Dynamic UI Editor application built with Vite and styled-components. It provides a split-screen interface for real-time customization of a furniture product display card.

## Project Completion Status

✅ **Project Setup** - Completed
- Vite React project initialized
- styled-components installed
- All dependencies configured

✅ **State Management** - Completed
- StyleContext with React Context API implemented
- Custom useStyles hook created
- Full CRUD operations for style management
- Export/Download functionality added

✅ **Components** - Completed
- ProductDisplayCard: Responsive product display with dynamic styling
- Editor: Comprehensive style controls
- App: Main layout and provider setup

✅ **Features** - Completed
- Real-time preview updates
- Desktop/Mobile layout switching
- All customization controls implemented
- Export to console and download JSON features

## Key Files

### Context
- `src/context/StyleContext.jsx` - Central state management using React Context API

### Components
- `src/components/ProductDisplayCard.jsx` - Product display with styled-components
- `src/components/Editor.jsx` - Style editor with all controls

### Configuration
- `src/App.jsx` - Main application component
- `src/main.jsx` - Entry point
- `src/index.css` - Global styles
- `vite.config.js` - Vite configuration
- `package.json` - Dependencies and scripts

## Running the Application

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application runs on `http://localhost:5173`

## Architecture Notes

### State Management
- Uses React Context API for centralized state
- StyleContext provides styles and update methods
- No external state management library needed for this scale

### Styling Strategy
- All styling done with styled-components
- Dynamic styles from context
- Real-time updates without re-renders

### Component Structure
- Split-screen layout (Preview | Editor)
- ProductDisplayCard: Fully customizable UI component
- Editor: Control panel with range sliders, color pickers, dropdowns, button groups

## Available Customizations

**Typography**
- Font Family (Roboto, Inter, Poppins)
- Font Weight (400-700)
- Font Size (10-60px)

**Button**
- Border Radius (0-30px)
- Shadow (none, small, medium, large)
- Alignment (left, center, right)
- Background & Text Colors

**Gallery**
- Alignment (left, center, right)
- Spacing (0-30px)
- Border Radius (0-30px)

**Layout**
- Card Corner Radius (0-30px)
- Container Padding (10-50px)
- Section Background Color

**Stroke/Border**
- Color picker
- Weight (0-5px)

**Layout Design**
- Toggle between Desktop and Mobile

## Future Enhancement Ideas

1. **Import Styles** - Load previously exported JSON configurations
2. **Presets** - Save and manage style presets
3. **Undo/Redo** - History management
4. **More UI Elements** - Extend product card with additional components
5. **Animation Controls** - Add animation and transition customization
6. **Advanced Shadow** - Granular shadow controls
7. **Typography Preview** - Font preview before applying
8. **Color History** - Recent colors used
9. **Accessibility** - WCAG compliance features
10. **Mobile Editor** - Improved mobile editor experience

## Performance Considerations

- React Context is suitable for this application size
- styled-components handles CSS optimization
- No external API calls
- All data stored in client state
- Bundle size: ~100KB (before gzip)

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Requires modern JavaScript (ES6+)

## Development Tips

### Adding a New Control
1. Add property to initialState in StyleContext
2. Create control UI in Editor.jsx
3. Use property in ProductDisplayCard styled components

### Styling Best Practices
- Use styled-components props ($-prefixed props for transient)
- Keep component styling close to component
- Use responsive breakpoints in styled-components
- Leverage context for dynamic values

### Debugging
- Check browser console for exported styles
- React DevTools for state inspection
- Styled-components DevTools for CSS inspection
- Network tab for production build analysis

## Deployment

### Build for Production
```bash
npm run build
```

Generates optimized production build in `dist/` folder

### Deploy Options
- Vercel (recommended for Vite)
- Netlify
- GitHub Pages
- Any static host (via `npm run build`)

## Support & Documentation

- See README.md for detailed user documentation
- Check component files for inline code comments
- Review Context for state management patterns
- Inspect styled-components for CSS patterns
