import { useWeb3 } from "@/lib/web3/context";
import { AssetCard, AssetCardSkeleton } from "@/components/AssetCard";
import { AssetFilters } from "@/components/AssetFilters";
import { EmptyState } from "@/components/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, Shield } from "lucide-react";

export default function Home() {
  const { filteredListings, isLoading } = useWeb3();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            RWA Marketplace
          </h1>
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="h-3 w-3" />
            Live on Polygon
          </Badge>
        </div>
        <p className="max-w-2xl text-muted-foreground">
          Discover tokenized real-world assets. Invest in verified vehicles and
          properties with full transparency and ESG scoring.
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">$42.5M</p>
            <p className="text-sm text-muted-foreground">Total Volume</p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
            <Shield className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold">100%</p>
            <p className="text-sm text-muted-foreground">Verified Assets</p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/10">
            <Sparkles className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-2xl font-bold">78</p>
            <p className="text-sm text-muted-foreground">Avg ESG Score</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <AssetFilters />
          </div>
        </aside>

        <main>
          <div className="mb-6 lg:hidden">
            <AssetFilters />
          </div>

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <AssetCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredListings.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2" data-testid="asset-grid">
              {filteredListings.map((listing) => (
                <AssetCard key={listing.tokenId} listing={listing} />
              ))}
            </div>
          ) : (
            <EmptyState type="no-results" />
          )}
        </main>
      </div>
    </div>
  );
}
