import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { WalletState, RWAAsset, Listing, AssetFilters, AssetType, FilterType } from "./types";
import { MOCK_LISTINGS, MOCK_ASSETS } from "./mockData";

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, callback: (...args: unknown[]) => void) => void;
      removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
      isMetaMask?: boolean;
    };
  }
}

interface Web3ContextType {
  wallet: WalletState;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  listings: Listing[];
  userAssets: RWAAsset[];
  filters: AssetFilters;
  setFilters: (filters: AssetFilters) => void;
  filteredListings: Listing[];
  getAssetById: (tokenId: number) => RWAAsset | undefined;
  getListingById: (tokenId: number) => Listing | undefined;
  buyAsset: (tokenId: number) => Promise<boolean>;
  isDemoMode: boolean;
  hasMetaMask: boolean;
}

const defaultFilters: AssetFilters = {
  type: "all",
  minPrice: "",
  maxPrice: "",
  minESG: 0,
  maxESG: 100,
};

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

const DEMO_WALLET_ADDRESS = "0x742d35Cc6634C0532925a3b844Bc9e7595f0aB2E";

export function Web3Provider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    chainId: null,
    balance: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<AssetFilters>(defaultFilters);
  const [isDemoMode] = useState(true);
  const [hasMetaMask] = useState(() => typeof window !== "undefined" && !!window.ethereum);

  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [ownedAssets, setOwnedAssets] = useState<RWAAsset[]>([]);
  
  const allAssets = MOCK_ASSETS;
  
  const clearError = useCallback(() => setError(null), []);

  const userAssets = wallet.address
    ? [...allAssets.filter(
        (asset) => asset.owner.toLowerCase() === wallet.address?.toLowerCase()
      ), ...ownedAssets]
    : [];

  const filteredListings = listings.filter((listing) => {
    if (!listing.active) return false;

    if (filters.type !== "all") {
      const expectedType = filters.type === "car" ? AssetType.CAR : AssetType.PROPERTY;
      if (listing.asset.metadata.assetType !== expectedType) return false;
    }

    const priceEth = parseFloat(listing.price) / 1e18;
    if (filters.minPrice && priceEth < parseFloat(filters.minPrice)) return false;
    if (filters.maxPrice && priceEth > parseFloat(filters.maxPrice)) return false;

    const esg = listing.asset.metadata.esgScore;
    if (esg < filters.minESG || esg > filters.maxESG) return false;

    return true;
  });

  const getAssetById = useCallback(
    (tokenId: number) => allAssets.find((a) => a.tokenId === tokenId),
    []
  );

  const getListingById = useCallback(
    (tokenId: number) => listings.find((l) => l.tokenId === tokenId),
    [listings]
  );

  const connectWallet = async () => {
    setIsLoading(true);
    setError(null);

    if (!window.ethereum) {
      setWallet({
        isConnected: true,
        address: DEMO_WALLET_ADDRESS,
        chainId: 137,
        balance: "125.4521",
      });
      setIsLoading(false);
      return;
    }

    try {
      const accounts = (await window.ethereum.request({
        method: "eth_requestAccounts",
      })) as string[];

      const chainId = (await window.ethereum.request({
        method: "eth_chainId",
      })) as string;

      const balance = (await window.ethereum.request({
        method: "eth_getBalance",
        params: [accounts[0], "latest"],
      })) as string;

      setWallet({
        isConnected: true,
        address: accounts[0],
        chainId: parseInt(chainId, 16),
        balance: (parseInt(balance, 16) / 1e18).toFixed(4),
      });
    } catch (err) {
      setWallet({
        isConnected: true,
        address: DEMO_WALLET_ADDRESS,
        chainId: 137,
        balance: "125.4521",
      });
      console.error("MetaMask error, using demo wallet:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setWallet({
      isConnected: false,
      address: null,
      chainId: null,
      balance: null,
    });
  };

  const buyAsset = async (tokenId: number): Promise<boolean> => {
    if (!wallet.isConnected) {
      setError("Please connect your wallet first.");
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const purchasedListing = listings.find((l) => l.tokenId === tokenId);
      if (purchasedListing) {
        const purchasedAsset: RWAAsset = {
          ...purchasedListing.asset,
          owner: wallet.address || DEMO_WALLET_ADDRESS,
        };

        setOwnedAssets((prev) => [...prev, purchasedAsset]);

        setListings((prev) =>
          prev.map((l) =>
            l.tokenId === tokenId ? { ...l, active: false } : l
          )
        );
      }

      console.log(`Demo: Successfully purchased asset ${tokenId}`);
      return true;
    } catch (err) {
      setError("Transaction failed. Please try again.");
      console.error(err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts: unknown) => {
      const accs = accounts as string[];
      if (accs.length === 0) {
        disconnectWallet();
      } else if (wallet.isConnected) {
        setWallet((prev) => ({ ...prev, address: accs[0] }));
      }
    };

    const handleChainChanged = (chainId: unknown) => {
      setWallet((prev) => ({ ...prev, chainId: parseInt(chainId as string, 16) }));
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener("chainChanged", handleChainChanged);
    };
  }, [wallet.isConnected]);

  useEffect(() => {
    const checkConnection = async () => {
      if (!window.ethereum) return;

      try {
        const accounts = (await window.ethereum.request({
          method: "eth_accounts",
        })) as string[];

        if (accounts.length > 0) {
          const chainId = (await window.ethereum.request({
            method: "eth_chainId",
          })) as string;

          const balance = (await window.ethereum.request({
            method: "eth_getBalance",
            params: [accounts[0], "latest"],
          })) as string;

          setWallet({
            isConnected: true,
            address: accounts[0],
            chainId: parseInt(chainId, 16),
            balance: (parseInt(balance, 16) / 1e18).toFixed(4),
          });
        }
      } catch (err) {
        console.error("Error checking wallet connection:", err);
      }
    };

    checkConnection();
  }, []);

  return (
    <Web3Context.Provider
      value={{
        wallet,
        isLoading,
        error,
        clearError,
        connectWallet,
        disconnectWallet,
        listings,
        userAssets,
        filters,
        setFilters,
        filteredListings,
        getAssetById,
        getListingById,
        buyAsset,
        isDemoMode,
        hasMetaMask,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider");
  }
  return context;
}
