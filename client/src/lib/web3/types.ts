export enum AssetType {
  CAR = 0,
  PROPERTY = 1,
}

export interface AssetMetadata {
  assetType: AssetType;
  location: string;
  valuationPrice: string;
  mileage: number;
  vinOrTitleHash: string;
  esgScore: number;
}

export interface RWAAsset {
  tokenId: number;
  owner: string;
  tokenURI: string;
  metadata: AssetMetadata;
  imageUrl: string;
  name: string;
  description: string;
}

export interface Listing {
  tokenId: number;
  seller: string;
  price: string;
  active: boolean;
  listedAt: number;
  asset: RWAAsset;
}

export interface DisputeState {
  OPEN: 0;
  RESOLVED: 1;
}

export interface Dispute {
  listingId: number;
  state: 0 | 1;
  reason: string;
  initiatedAt: number;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  chainId: number | null;
  balance: string | null;
}

export type FilterType = 'all' | 'car' | 'property';

export interface AssetFilters {
  type: FilterType;
  minPrice: string;
  maxPrice: string;
  minESG: number;
  maxESG: number;
}
