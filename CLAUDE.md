# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

WishThemes is an Astro-based landing page for a template marketplace. The project uses minimal dependencies (only Astro framework) and focuses on a space/accent visual theme with animated backgrounds.

## Key Commands

```bash
# Development
npm run dev        # Start dev server at http://localhost:4321

# Build & Preview
npm run build      # Build production site to ./dist/
npm run preview    # Preview built site locally

# Astro CLI
npm run astro      # Access Astro CLI commands
```

## Architecture & Structure

### Tech Stack
- **Framework:** Astro v5.11.0 (minimal starter template)
- **Language:** JavaScript/TypeScript with `.astro` components
- **Styling:** Custom CSS with critical CSS pattern
- **Package Manager:** npm (package-lock.json present)

### Core Files
- `src/pages/index.astro` (901 lines) - Main landing page component containing:
  - Hero section with animated background
  - Template showcase grid
  - Value propositions
  - Wish Caster form section
- `src/components/OptimizedImage.astro` - WebP image optimization component
- `public/script.js` - Interactive animations (shooting stars, constellations)
- `public/styles.css` & `src/styles/` - Styling with accent theme (purple/blue gradients)

### Key Implementation Details
1. **Image Optimization:** Uses custom OptimizedImage component for WebP conversion
2. **Animation System:** JavaScript-powered shooting stars and constellation effects
3. **Theme:** CSS custom properties for accent color scheme
4. **No Build Tools:** No webpack/vite config beyond Astro defaults
5. **No Testing/Linting:** Project lacks test framework and linting setup

### Template Data Structure
Templates are hardcoded in index.astro with properties:
- title, description, price, image
- Categories: SaaS, Blog, AI Wrapper, Portfolio
- Pricing: $2 to $2000, plus free options