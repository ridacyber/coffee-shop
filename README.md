# Coffee Shop - Organic & Sustainable Coffee Website

A modern, responsive 7-page website for an organic coffee shop, built with React 18, TypeScript, Vite, and Tailwind CSS.

## Features

### Website Pages
- **Home**: Full-screen hero with value cards and section previews
- **Menu**: Filterable product grid with organic/non-GMO badges
- **About**: Company story and core values grid
- **Sourcing**: Farm-to-cup journey and partner farm spotlights
- **Gallery**: Responsive image grid with hover glow effects and frosted glass captions
- **FAQ**: Accordion component with organic-focused questions
- **Contact**: Contact form with info sidebar and hours

### Design Features
- **Responsive Design**: Mobile-first approach with full responsiveness
- **Organic Theme**: Earthy palette with sage greens, creams, warm browns, and espresso tones
- **Typography**: Playfair Display for headings, DM Sans for body text
- **Shared Components**:
  - Fixed Navbar with mobile menu (hamburger)
  - Footer with 3-column layout
  - Reusable PageHero component with image overlay
- **Advanced Effects**:
  - Gallery: Scale zoom, inner glow overlay, sliding captions with frosted glass
  - Smooth animations and transitions throughout
  - Hover effects on cards and interactive elements

### Technology Stack
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

## Project Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
The site runs on `http://localhost:5173/` by default.

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx         # Navigation bar with mobile menu
│   ├── Footer.tsx         # Footer with 3 columns
│   └── PageHero.tsx       # Reusable hero component
├── pages/
│   ├── Home.tsx           # Home page
│   ├── Menu.tsx           # Menu with filterable grid
│   ├── About.tsx          # About page with values
│   ├── Sourcing.tsx       # Farm journey & highlights
│   ├── Gallery.tsx        # Image gallery with hover effects
│   ├── FAQ.tsx            # FAQ accordion
│   └── Contact.tsx        # Contact form + info
├── App.tsx                # Main app with routing
├── index.css              # Global styles with Tailwind
└── main.tsx               # Entry point
```

## Color Palette

- **Sage** (primary): #7fa87f
- **Espresso** (dark): #3d3530
- **Cream** (light): #f5b870
- **Warm Brown**: #8b7f73

## Customization

### Colors
Edit the color palette in `tailwind.config.js` under the `colors` section.

### Content
- Update company name and information in respective page files
- Replace Unsplash URLs with your own images
- Modify contact details in the Footer and Contact pages

### Fonts
Currently using:
- **Playfair Display** - Headings (imported from Google Fonts)
- **DM Sans** - Body text (imported from Google Fonts)

Change in `src/index.css` if desired.

## Features to Note

1. **Menu Filtering**: Click category buttons to filter drinks and food
2. **Gallery Hover Effects**: 
   - Image scales on hover
   - Glow effect appears
   - Caption slides up with frosted glass background
3. **FAQ Accordion**: Click questions to expand/collapse answers
4. **Responsive Navigation**: Mobile menu appears on small screens
5. **Form Validation**: Contact form has basic HTML5 validation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Build size: ~20KB CSS, ~278KB JavaScript (gzipped: 4.56KB + 84.94KB)
- Optimized images using Unsplash URLs
- Tree-shaken dependencies with Vite
- Minified production build

## Future Enhancements

- Add backend API for menu items from database
- E-commerce integration for online orders
- Subscription management system
- Blog section for coffee education
- Newsletter signup functionality
- Google Analytics integration
- Lightbox for gallery images

## Favicon

The favicon is an SVG coffee cup icon, visible in browser tabs and bookmarks.

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, contact: hello@coffeeshop.local

---

Enjoy your beautifully designed organic coffee shop website!
