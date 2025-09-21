# Nohejbal Hub Connect

Your all-in-one digital ecosystem for Nohejbal enthusiasts. Connect, play, learn, and grow with the community.

## Features

- **Player & Court Matchmaking**: Find players with similar skill levels and book available courts
- **Community Discussion Board**: Centralized forum for news, strategies, and local events
- **Youth Training Modules**: Structured training resources and drills for young players
- **Sponsor Discovery**: Marketplace connecting businesses with nohejbal clubs and events

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base network integration with MiniKit
- **Wallet**: OnchainKit for wallet functionality
- **TypeScript**: Full type safety throughout the application

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── NavigationBar.tsx  # Main navigation
│   ├── DashboardStats.tsx # Analytics dashboard
│   ├── QuickActions.tsx   # Action buttons
│   └── ...               # Other components
├── lib/                   # Utilities and types
│   ├── types.ts          # TypeScript interfaces
│   ├── utils.ts          # Helper functions
│   └── constants.ts      # App constants
└── public/               # Static assets
```

## Design System

The app uses a dark theme with the following color palette:
- **Background**: Dark gray (`hsl(220, 15%, 8%)`)
- **Foreground**: Light gray (`hsl(220, 15%, 95%)`)
- **Primary**: Blue (`hsl(230, 70%, 50%)`)
- **Accent**: Teal (`hsl(170, 70%, 45%)`)

## Base Mini App Integration

This app is built as a Base Mini App with:
- MiniKit SDK for Base network integration
- OnchainKit for wallet and identity features
- Farcaster social primitives
- Frame actions for in-app interactions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
