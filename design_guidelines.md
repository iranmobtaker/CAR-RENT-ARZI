# Design Guidelines: RWA Marketplace DApp

## Design Approach
**Selected Approach:** Design System - Material Design  
**Justification:** This is a utility-focused Web3 application requiring clarity, trust, and functional efficiency. Material Design provides the structured, professional foundation needed for financial/asset management interfaces while maintaining modern aesthetics.

**Key Design Principles:**
1. Trust through clarity - every action should be transparent
2. Minimal friction - streamlined workflows for wallet connection and transactions
3. Information hierarchy - critical transaction details always visible
4. Professional restraint - avoid flashy elements that undermine credibility

---

## Typography

**Font Stack:** Inter (Google Fonts) - single family for consistency

- **Headings:** 
  - H1: 2.5rem (40px), font-weight 700, tracking tight
  - H2: 2rem (32px), font-weight 600
  - H3: 1.5rem (24px), font-weight 600
  
- **Body Text:**
  - Large: 1.125rem (18px), font-weight 400, line-height 1.6
  - Regular: 1rem (16px), font-weight 400, line-height 1.5
  - Small: 0.875rem (14px), font-weight 400, line-height 1.4

- **UI Elements:**
  - Buttons: 1rem, font-weight 500, uppercase tracking
  - Labels: 0.875rem, font-weight 500
  - Monospace (addresses/hashes): 'Roboto Mono', font-weight 400

---

## Layout System

**Spacing Units:** Use Tailwind units of 4, 6, 8, 12, 16, 24  
- Consistent component padding: p-6 or p-8
- Section spacing: mb-12 or mb-16
- Form field gaps: gap-6
- Card spacing: space-y-6

**Container Strategy:**
- Max-width: max-w-7xl for main container
- Form containers: max-w-2xl centered
- Card grids: max-w-6xl

**Grid Layouts:**
- Asset listings: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Two-column forms: grid-cols-1 md:grid-cols-2

---

## Component Library

### Navigation
- **Header:** Fixed top navigation with wallet connection prominent in top-right
- Elements: Logo (left), minimal nav links (Marketplace, Mint Asset), Connect Wallet button (right)
- Height: h-16
- Border bottom: subtle divider

### Wallet Connection
- **Disconnected State:** Primary button "Connect Wallet" with MetaMask icon
- **Connected State:** Truncated address (0x1234...5678) with identicon, network indicator, disconnect option
- Include connection status indicator (green dot when connected)

### Asset Cards (Marketplace Listings)
- **Structure:** Bordered card with hover elevation
- **Content:**
  - Asset type badge (CAR/PROPERTY) - top-left
  - Location - prominent subtitle
  - Valuation price - large, emphasized
  - ESG Score badge - top-right
  - Metadata grid: 2-column for VIN/Title Hash, Mileage (if car)
  - Action button: "Buy Now" (full-width, bottom)
- Padding: p-6
- Border radius: rounded-lg

### Forms (Mint & List Asset)
- **Layout:** Clean, single-column forms with labeled sections
- **Field Structure:**
  - Label above input (font-weight 500)
  - Input fields: border, rounded-md, p-3
  - Helper text below (text-sm)
- **Asset Type Selector:** Radio buttons or segmented control
- **Conditional Fields:** Show mileage only for CAR type
- **Submit Button:** Primary, full-width at bottom, mb-4 separation

### Transaction States
- **Loading:** Spinner with "Confirming transaction..." text
- **Success:** Checkmark icon with transaction hash link
- **Error:** Alert box with error message
- **Gas Estimation:** Show estimated gas before transaction

### Data Display
- **Asset Details Page:**
  - Two-column layout: metadata (left 2/3), actions (right 1/3)
  - Metadata table: label-value pairs, zebra striping
  - Key-value: dt (font-weight 500), dd (monospace for hashes)
  
### Empty States
- Icon + "No assets listed" message + "Mint your first asset" CTA
- Center-aligned, vertical spacing: space-y-4

### Buttons
- **Primary:** Solid, rounded-lg, px-6 py-3
- **Secondary:** Outlined, same dimensions
- **Icon Buttons:** Square, p-2, for copy/external links
- Disabled state: reduced opacity, cursor-not-allowed

---

## Images

**No hero images required.** This is a utility interface.

**Asset Placeholder Icons:**
- Use Heroicons for:
  - Car icon for vehicle assets
  - Building icon for property assets
  - Wallet icon for connection states
  - Check/X icons for transaction states
  - External link icon for blockchain explorer links

**Network Logos:**
- Small Polygon logo (24x24) next to network indicator in header

---

## Page-Specific Layouts

### Marketplace Page
- Grid of asset cards (3 columns desktop, 2 tablet, 1 mobile)
- Filters/sort in sidebar or top bar (minimal - asset type, price range)
- Pagination at bottom

### Mint Asset Page
- Centered form (max-w-2xl)
- Clear step indicator if multi-step
- Preview card showing how asset will appear

### My Assets Page
- Similar grid to marketplace
- Each card shows listing status + action buttons (List/Unlist)

### Asset Detail Page
- Split layout: details left, purchase panel right (sticky)
- Transaction history table at bottom
- Dispute status banner if applicable

---

## Critical Web3 UX Patterns

1. **Always show network status** - Wrong network = clear warning banner
2. **Transaction feedback** - Every blockchain action needs loading → success/error states
3. **Gas estimation** - Show before user commits
4. **Address truncation** - 0x1234...5678 format with copy button
5. **Explorer links** - Every transaction/address should link to PolygonScan
6. **Confirmation modals** - "You are about to purchase [Asset] for [Price]" before transaction

---

## Animations

**Minimal animations only:**
- Card hover: subtle scale (1.02) and shadow increase
- Button hover: slight opacity/shadow change
- Loading spinners: standard rotation
- No scroll animations, parallax, or decorative motion