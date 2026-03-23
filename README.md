# Church of Christ Website

A beautiful, full-featured church website built with Next.js, tRPC, Prisma, and Tailwind CSS.

![Church Website](https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1200)

## Features

### Public Pages
- **Home Page** - Hero section, upcoming events, recent sermons, about section, and prayer CTA
- **Events** - Browse, search, and filter church events with RSVP functionality
- **Sermons** - Sermon library with search, filtering by speaker/series, and download options
- **About** - Church history, mission, vision, beliefs, and leadership team
- **Contact** - Contact form with office information and service times
- **Prayer** - Submit prayer requests (anonymous/private options) and view public prayer wall

### Admin Dashboard
- Dashboard with stats and recent activity
- Event management (create, edit, delete, view RSVPs)
- Sermon management (upload, edit, organize by series)
- Prayer request review and management
- Contact message inbox

### Design System
- Elegant church-appropriate color palette (gold, burgundy, navy, cream, sage)
- Beautiful typography (Cinzel, Playfair Display, Lato)
- Responsive design for mobile, tablet, and desktop
- Smooth animations and transitions
- Reusable UI components (Button, Card, Input, Modal, Badge)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: SQLite with Prisma ORM
- **API**: tRPC for type-safe APIs
- **UI Components**: Custom components with Lucide icons
- **Fonts**: Google Fonts (Cinzel, Playfair Display, Lato)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd church-of-christ
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env file with:
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

4. Generate Prisma client and push database schema:
```bash
npx prisma generate
npx prisma db push
```

5. (Optional) Seed the database with sample data:
```bash
npm run db:seed
```

6. Start the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/              # Admin dashboard pages
│   ├── events/             # Events pages
│   ├── sermons/            # Sermons pages
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── prayer/             # Prayer request page
│   └── api/                # API routes (tRPC)
├── components/
│   ├── home/               # Home page components
│   ├── layout/             # Navbar, Footer
│   ├── providers/          # React providers
│   └── ui/                 # Reusable UI components
├── lib/                    # Utilities and configurations
│   ├── prisma.ts           # Prisma client
│   ├── trpc.ts             # tRPC client
│   └── utils.ts            # Helper functions
└── server/
    ├── trpc.ts             # tRPC server setup
    └── routers/            # tRPC routers
        ├── events.ts       # Event procedures
        ├── sermons.ts      # Sermon procedures
        ├── prayers.ts      # Prayer procedures
        └── contact.ts      # Contact procedures
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio
- `npm run db:seed` - Seed database with sample data

## Admin Access

Navigate to `/admin` to access the admin dashboard. For production, implement proper authentication using NextAuth.js.

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
- `gold` - Primary accent color
- `burgundy` - Call-to-action buttons
- `navy` - Text and backgrounds
- `cream` - Background tones
- `sage` - Success states

### Fonts
Google Fonts are loaded in `globals.css`. Update the font imports and Tailwind config to change fonts.

### Content
Update the sample data in page components or implement the tRPC procedures to fetch from the database.

## License

MIT License - Feel free to use this for your church website!

## Credits

- Images from [Unsplash](https://unsplash.com)
- Icons from [Lucide](https://lucide.dev)
- Built with ❤️ for the glory of God


