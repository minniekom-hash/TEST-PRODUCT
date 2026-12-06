# MUJA Products - Next.js E-commerce Website

A modern, server-side rendered e-commerce website for MUJA Products built with Next.js 14, TypeScript, and React 18.

## 🌟 Features

- **SSR/SSG** - Full Server-Side Rendering for optimal SEO
- **Modern Stack** - Next.js 14, React 18, TypeScript
- **Cart System** - Persistent cart with localStorage
- **Animations** - Smooth CSS animations, IntersectionObserver reveals
- **Responsive** - Mobile-first design
- **Thai Language** - Full Thai language support
- **Promo Codes** - WELCOME10, MUJA20, FREESHIP

## 📦 Project Structure

```
muja-nextjs/
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles with CSS variables
│   │   ├── layout.tsx        # Root layout with providers
│   │   ├── page.tsx          # Home page
│   │   └── cart/
│   │       └── page.tsx      # Cart page
│   ├── components/
│   │   ├── Header.tsx        # Navigation header
│   │   ├── Footer.tsx        # Site footer
│   │   ├── Hero.tsx          # Hero section
│   │   ├── Products.tsx      # Product grid
│   │   ├── Features.tsx      # Features section
│   │   ├── Story.tsx         # Brand story
│   │   ├── Testimonials.tsx  # Customer reviews
│   │   ├── CTA.tsx           # Call to action
│   │   ├── Loader.tsx        # Page loader
│   │   ├── FloatingShapes.tsx # Background shapes
│   │   ├── CoconutParticles.tsx # Particle effects
│   │   └── ToastContainer.tsx # Notifications
│   ├── context/
│   │   └── CartContext.tsx   # Cart state management
│   ├── lib/
│   │   └── data.ts           # Product data & constants
│   └── types/
│       └── index.ts          # TypeScript types
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd muja-nextjs

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development Server

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛍️ Products Included

1. **Crispy Coconut Rolls (Original)** - ฿12.99
2. **Crispy Coconut Rolls (Taro)** - ฿13.99
3. **Coconut Chips Set** - ฿18.99
4. **Kunna Coconut Cups** - ฿24.99
5. **Kunna Coconut Waffles** - ฿19.99
6. **MUJA Gift Collection** - ฿49.99

## 🎨 Design System

### Colors
- **Cream**: `--color-cream` (#fdf8f3)
- **Coconut**: `--color-coconut` (#6b4f3d)
- **Gold**: `--color-gold` (#d4a574)
- **Green**: `--color-green` (#2d6a4f)

### Typography
- **Headings**: Nunito (400-800)
- **Body**: Poppins (300-700)

### Animations
- Floating gradient orbs
- Coconut particles rising
- Staggered entrance animations
- 3D hover effects
- Confetti on add/remove

## 🔧 Configuration

### Promo Codes
```typescript
const PROMO_CODES = {
  'WELCOME10': { type: 'percentage', value: 0.1 },
  'MUJA20': { type: 'percentage', value: 0.2 },
  'FREESHIP': { type: 'free_shipping', value: 0 }
};
```

### Shipping
- Free shipping on orders ฿500+
- Standard shipping: ฿50

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Home page with all sections |
| `/cart` | Shopping cart page |

## 🎯 Key Components

### CartContext
Global cart state with:
- `addToCart(productId, qty)`
- `removeFromCart(productId)`
- `updateQuantity(productId, qty)`
- `applyPromo(code)`
- `clearCart()`
- Persistent localStorage

### Toast Notifications
- Success (green)
- Error (red)
- Info (coconut)

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📄 License

MIT License - feel free to use for your own projects!

---

Built with ❤️ for MUJA Products