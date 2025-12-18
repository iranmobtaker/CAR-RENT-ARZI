# RWA Marketplace DApp

## Overview
An enterprise-grade Real World Asset (RWA) marketplace decentralized application built on Polygon. The platform enables tokenizing and trading real-world assets like vehicles and properties with full ESG (Environmental, Social, Governance) scoring.

## Current State
- **Phase**: MVP Complete - Demo Ready
- **Status**: Frontend fully functional with mock data
- **Last Updated**: December 2024

## Architecture

### Smart Contracts (Solidity)
Located in `/contracts/`:
- `RWANFT.sol` - ERC721 NFT with on-chain metadata for RWA tokenization
- `Marketplace.sol` - Escrow-based marketplace with dispute resolution
- `interfaces/IRWANFT.sol` - Interface for RWA NFT contract

### Frontend (React + Vite)
Located in `/client/src/`:
- Uses React 18 with TypeScript
- Wouter for routing
- Shadcn UI components with Tailwind CSS
- Web3 integration via `window.ethereum` (MetaMask compatible)

### Key Frontend Files
- `lib/web3/context.tsx` - Web3Provider with wallet state and demo simulation
- `lib/web3/types.ts` - TypeScript types for assets, listings, and filters
- `lib/web3/mockData.ts` - Mock RWA data for demo mode
- `pages/Home.tsx` - Marketplace listings with filters
- `pages/AssetDetail.tsx` - Individual asset view with purchase flow
- `pages/Dashboard.tsx` - User's owned assets dashboard

## Features
1. **Wallet Connection** - MetaMask integration with fallback demo mode
2. **Asset Browsing** - Filter by type (car/property), price range, ESG score
3. **Asset Details** - Full metadata display, ESG rating visualization
4. **Purchase Flow** - Transaction confirmation modal with demo simulation
5. **Dashboard** - View owned assets with portfolio stats

## Running the Project
The application runs on port 5000 via the "Start application" workflow:
```bash
npm run dev
```

## Demo Mode
When MetaMask is not available, the app automatically uses a demo wallet address with simulated purchases that update the local state.

## Recent Changes
- Implemented complete Web3 context with wallet connection
- Built all UI components following design guidelines
- Added mock data for 6 tokenized assets (3 vehicles, 3 properties)
- Implemented purchase simulation that updates listings and user portfolio
- Added ESG score visualization and filtering
