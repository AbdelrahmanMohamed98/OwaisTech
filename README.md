# OwaisTech - Investment Wallet App

A mobile investment application built with React Native, Expo, TypeScript, and modern development tools. This app allows users to view their wallet balance, explore investment opportunities, and make investments directly from their mobile device.

## What This App Does

- **View Wallet Balance**: See your available balance, invested amount, and total balance in one place
- **Browse Opportunities**: Explore different investment opportunities with details like expected returns, duration, and minimum investment
- **Make Investments**: Invest in opportunities with an intuitive amount selector
- **Track Transactions**: View your complete transaction history with all the important details

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tooling
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - File-based navigation (similar to Next.js)
- **Jotai** - Lightweight state management
- **React Native Safe Area Context** - Handles safe areas on all devices

## Getting Started

### Prerequisites

Make sure you have these installed:
- Node.js (version 16 or higher)
- npm or yarn package manager
- Expo CLI (or use npx)

### Installation

1. **Clone the repository** (if you haven't already)
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Run on your device/simulator**:
   - **iOS Simulator**: `npm run ios`
   - **Android Emulator**: `npm run android`
   - **Web Browser**: `npm run web`
   - Or scan the QR code with Expo Go app on your phone

## Project Structure

```
OwaisTech/
├── app/                      # Screens (Expo Router pages)
│   ├── (tabs)/              # Tab navigation screens
│   │   ├── index.tsx        # Home screen
│   │   ├── wallet.tsx       # Wallet/Transactions screen
│   │   └── _layout.tsx      # Tab navigation setup
│   ├── opportunity/         # Opportunity details screen
│   │   └── [id].tsx         # Dynamic route for opportunity details
│   └── _layout.tsx          # Root layout
├── components/              # Reusable UI components
│   ├── shared/              # Shared components
│   │   ├── BalanceCard.tsx
│   │   ├── BalanceSummary.tsx
│   │   └── Loading.tsx
│   ├── Button.tsx
│   ├── OpportunityCard.tsx
│   ├── Text.tsx
│   └── TransactionItem.tsx
├── lib/
│   ├── atoms/               # Jotai state management
│   │   └── walletAtoms.ts
│   ├── api/                 # Mock API functions
│   │   └── mockApi.ts
│   ├── theme/               # Design system (colors, spacing, etc.)
│   │   └── index.ts
│   └── utils/               # Helper functions
│       ├── currency.ts
│       └── date.ts
├── styles/                  # Screen-specific styles
│   └── screens/
│       ├── tabs.ts
│       └── opportunity.ts
└── types/                   # TypeScript type definitions
    └── index.ts
```

## How State Management Works

The app uses **Jotai** for state management, which is lightweight and easy to use. Here's what's stored globally:

### Wallet State (`lib/atoms/walletAtoms.ts`)

- **`walletBalancesAtom`**: Your wallet balances
  - `available`: Money ready to invest
  - `invested`: Money already invested
- **`transactionsAtom`**: List of all your transactions (deposits, investments)
- **`totalBalanceAtom`**: Automatically calculated total (available + invested)

When you make an investment, the app automatically:
- Deducts from your available balance
- Adds to your invested balance
- Creates a new transaction record
- Updates all screens instantly (no page refresh needed!)

## Screens

### 1. Home Screen
- Shows your wallet balance summary
- Lists all available investment opportunities
- Tap any opportunity to see details

### 2. Wallet Screen
- Shows your wallet balance summary
- Displays your complete transaction history
- All transactions sorted by date (newest first)

### 3. Opportunity Details Screen
- View full details of an investment opportunity
- Adjust your investment amount with +/- buttons
- See your available balance
- Make the investment with one tap

## Data & API

Currently, the app uses **mocked data** (simulated API calls) located in `lib/api/mockApi.ts`. This means:
- Data is stored in memory (resets when you close the app)
- API calls are simulated with realistic delays (800ms)
- Perfect for development and testing

The mock API includes:
- `fetchWalletBalances()` - Gets your wallet balances
- `fetchTransactions()` - Gets your transaction history
- `fetchInvestmentOpportunities()` - Gets available investment opportunities

## Design System

The app uses a centralized theme system (`lib/theme/index.ts`) for consistent styling:

- **Colors**: Brand colors (Owais teal theme), text colors, backgrounds
- **Spacing**: Consistent spacing scale (xs, sm, md, lg, xl)
- **Border Radius**: Consistent rounded corners
- **Typography**: Standardized text sizes and weights

## Development Notes

### Currency Formatting
All money values are stored as numbers and formatted when displayed using `formatCurrency()` utility function. This ensures consistent formatting across the app (e.g., "125,000.50 SAR").

### Date Formatting
Dates are formatted using the `formatDate()` utility for consistent, human-readable display.

### Component Organization
- Components are organized in a flat structure with a `shared` folder for reusable components
- Each screen has its styles in the `styles/screens/` directory
- TypeScript ensures type safety throughout the app

## Future Improvements

If you had more time, you could add:

- **Real Backend Integration**: Connect to a real API instead of mock data
- **User Authentication**: Login/signup functionality
- **Data Persistence**: Save data locally so it persists after closing the app
- **Better Loading States**: Skeleton loaders instead of spinners
- **Animations**: Smooth transitions between screens
- **Error Handling**: Better error messages and retry mechanisms
- **Testing**: Unit tests and integration tests
- **Accessibility**: Better screen reader support
- **Dark Mode**: Support for dark theme
- **Investment History**: View past investments and their performance
- **Notifications**: Push notifications for important updates

## License

This project is created for evaluation purposes.
