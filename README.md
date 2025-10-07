# UF DA Desk Guide

A mobile-first web app that helps UF Housing Desk Assistants quickly learn any dorm hall's essentials. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Quick Access**: Find hall information in ≤2 taps
- **Mobile-First**: Optimized for mobile devices with responsive design
- **Offline Support**: PWA with service worker for offline functionality
- **Search**: Fuzzy search across hall names and aliases
- **Accessibility**: Keyboard navigation, ARIA labels, and semantic HTML
- **UF Themed**: Orange and blue color scheme matching UF branding

## What It Does

Desk Assistants can:
- Browse all UF residence halls
- Search for specific halls by name
- View essential information for each hall:
  - Package locations and access instructions
  - Key storage locations
  - Common room information
  - Supply locations
  - Hall-specific rules
  - Quick tips
  - Clerk contact information
  - Building maps (when available)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **UI Components**: Custom components (Card, Badge, Accordion)
- **Data**: Static JSON file (`data/halls.json`)
- **PWA**: Service Worker + Web App Manifest

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uf-da-desk-guide
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Adding/Editing Halls

To add or edit hall information:

1. Edit `data/halls.json`
2. Follow the existing data structure:
```json
{
  "name": "Hall Name",
  "slug": "hall-slug",
  "aliases": ["Alternative Name"],
  "address": "Full Address",
  "mapUrl": "https://maps.ufl.edu/...",
  "locations": {
    "packages": { "label": "Location", "howToAccess": "Instructions" },
    "keys": { "label": "Location", "howToAccess": "Instructions" },
    "common": { "label": "Location", "howToAccess": "Instructions" },
    "supplies": { "label": "Location", "howToAccess": "Instructions" }
  },
  "rules": ["Rule 1", "Rule 2"],
  "quickTips": ["Tip 1", "Tip 2"],
  "clerk": {
    "name": "Clerk Name",
    "email": "email@housing.ufl.edu",
    "phone": "352-xxx-xxxx",
    "officeHours": "M–F 9a–5p"
  }
}
```

3. Rebuild the application:
```bash
npm run build
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## PWA Features

The app includes Progressive Web App features:

- **Installable**: Users can install it on their home screen
- **Offline Support**: Cached pages work without internet
- **App-like Experience**: Standalone display mode
- **Fast Loading**: Service worker caches static assets

To enable PWA features:
1. The service worker is automatically registered
2. The web app manifest is included
3. Icons are provided for installation

## Accessibility

The app follows accessibility best practices:

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Proper labeling for screen readers
- **Semantic HTML**: Proper heading structure and landmarks
- **Color Contrast**: Meets WCAG AA standards
- **Focus Management**: Clear focus indicators

## Performance

- **Static Generation**: Hall pages are pre-generated for fast loading
- **Image Optimization**: Optimized icons and assets
- **Code Splitting**: Automatic code splitting by Next.js
- **Bundle Size**: Minimal JavaScript bundle (< 300kB target)

## Testing

Run the linter:
```bash
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is built for UF Housing and is intended for internal use.

## Support

For questions or issues, contact the UF Housing IT team.

---

**Built with ❤️ for UF Housing Desk Assistants**