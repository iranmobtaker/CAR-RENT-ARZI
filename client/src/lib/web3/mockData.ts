import { RWAAsset, Listing, AssetType } from "./types";

export const MOCK_ASSETS: RWAAsset[] = [
  {
    tokenId: 1,
    owner: "0x742d35Cc6634C0532925a3b844Bc9e7595f0aB2E",
    tokenURI: "ipfs://QmExampleHash1",
    imageUrl: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80",
    name: "2023 Tesla Model S Plaid",
    description: "Luxury electric vehicle with full self-driving capability. One owner, garage kept, pristine condition.",
    metadata: {
      assetType: AssetType.CAR,
      location: "Los Angeles, CA",
      valuationPrice: "85000000000000000000",
      mileage: 12500,
      vinOrTitleHash: "5YJSA1E26MF123456",
      esgScore: 95,
    },
  },
  {
    tokenId: 2,
    owner: "0x8ba1f109551bD432803012645Hc136dfe2B6F6a9",
    tokenURI: "ipfs://QmExampleHash2",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    name: "Modern Beachfront Villa",
    description: "Stunning 5-bedroom oceanfront property with panoramic views. Recently renovated with smart home features.",
    metadata: {
      assetType: AssetType.PROPERTY,
      location: "Miami Beach, FL",
      valuationPrice: "2500000000000000000000",
      mileage: 0,
      vinOrTitleHash: "0xabc123def456789...",
      esgScore: 82,
    },
  },
  {
    tokenId: 3,
    owner: "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    tokenURI: "ipfs://QmExampleHash3",
    imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    name: "2022 Porsche 911 GT3",
    description: "Track-ready sports car with full service history. Carbon ceramic brakes, sport chrono package.",
    metadata: {
      assetType: AssetType.CAR,
      location: "New York, NY",
      valuationPrice: "195000000000000000000",
      mileage: 8200,
      vinOrTitleHash: "WP0AC2A99NS123789",
      esgScore: 45,
    },
  },
  {
    tokenId: 4,
    owner: "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
    tokenURI: "ipfs://QmExampleHash4",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    name: "Downtown Luxury Penthouse",
    description: "Exclusive penthouse in prime downtown location. Floor-to-ceiling windows, private terrace, concierge service.",
    metadata: {
      assetType: AssetType.PROPERTY,
      location: "San Francisco, CA",
      valuationPrice: "4200000000000000000000",
      mileage: 0,
      vinOrTitleHash: "0xdef789abc123456...",
      esgScore: 88,
    },
  },
  {
    tokenId: 5,
    owner: "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65",
    tokenURI: "ipfs://QmExampleHash5",
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    name: "2024 BMW i7 xDrive60",
    description: "Ultimate luxury electric sedan. Executive lounge package, 31-inch theater screen, advanced driver assistance.",
    metadata: {
      assetType: AssetType.CAR,
      location: "Chicago, IL",
      valuationPrice: "120000000000000000000",
      mileage: 3100,
      vinOrTitleHash: "WBA53CJ09RCR12345",
      esgScore: 91,
    },
  },
  {
    tokenId: 6,
    owner: "0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc",
    tokenURI: "ipfs://QmExampleHash6",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    name: "Mediterranean Estate",
    description: "Elegant 8-bedroom estate on 3 acres. Wine cellar, pool house, guest quarters, and organic garden.",
    metadata: {
      assetType: AssetType.PROPERTY,
      location: "Napa Valley, CA",
      valuationPrice: "7800000000000000000000",
      mileage: 0,
      vinOrTitleHash: "0x456789abcdef123...",
      esgScore: 76,
    },
  },
];

export const MOCK_LISTINGS: Listing[] = MOCK_ASSETS.map((asset, index) => ({
  tokenId: asset.tokenId,
  seller: asset.owner,
  price: asset.metadata.valuationPrice,
  active: true,
  listedAt: Date.now() - (index * 86400000),
  asset,
}));

export function formatPrice(weiPrice: string): string {
  const eth = parseFloat(weiPrice) / 1e18;
  if (eth >= 1000) {
    return `${(eth / 1000).toFixed(1)}K ETH`;
  }
  return `${eth.toFixed(2)} ETH`;
}

export function formatPriceUSD(weiPrice: string, ethPrice: number = 2000): string {
  const eth = parseFloat(weiPrice) / 1e18;
  const usd = eth * ethPrice;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(usd);
}

export function truncateAddress(address: string): string {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
