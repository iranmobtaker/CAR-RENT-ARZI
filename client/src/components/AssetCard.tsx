import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Listing, AssetType } from "@/lib/web3/types";
import { formatPrice, formatPriceUSD, truncateAddress } from "@/lib/web3/mockData";
import { Car, Building2, MapPin, Leaf, Gauge, ExternalLink } from "lucide-react";

interface AssetCardProps {
  listing: Listing;
}

export function AssetCard({ listing }: AssetCardProps) {
  const { asset, price } = listing;
  const { metadata } = asset;
  const isCar = metadata.assetType === AssetType.CAR;

  const getESGColor = (score: number) => {
    if (score >= 80) return "bg-green-500/10 text-green-600 border-green-500/20";
    if (score >= 60) return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
    return "bg-red-500/10 text-red-600 border-red-500/20";
  };

  return (
    <Card className="group overflow-hidden transition-all hover-elevate" data-testid={`card-asset-${asset.tokenId}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={asset.imageUrl}
          alt={asset.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge
            variant="secondary"
            className="gap-1.5 bg-background/90 backdrop-blur-sm"
          >
            {isCar ? <Car className="h-3 w-3" /> : <Building2 className="h-3 w-3" />}
            {isCar ? "Vehicle" : "Property"}
          </Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge
            variant="outline"
            className={`gap-1 border ${getESGColor(metadata.esgScore)} backdrop-blur-sm`}
          >
            <Leaf className="h-3 w-3" />
            ESG {metadata.esgScore}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="mb-1 line-clamp-1 text-lg font-semibold" data-testid={`text-asset-name-${asset.tokenId}`}>
          {asset.name}
        </h3>

        <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span>{metadata.location}</span>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {asset.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {isCar && metadata.mileage > 0 && (
            <Badge variant="outline" className="gap-1">
              <Gauge className="h-3 w-3" />
              {metadata.mileage.toLocaleString()} mi
            </Badge>
          )}
          <Badge variant="outline" className="font-mono text-xs">
            ID #{asset.tokenId}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-4 border-t bg-muted/30 p-4">
        <div>
          <div className="text-lg font-bold" data-testid={`text-price-${asset.tokenId}`}>
            {formatPrice(price)}
          </div>
          <div className="text-xs text-muted-foreground">
            {formatPriceUSD(price)}
          </div>
        </div>
        <Link href={`/asset/${asset.tokenId}`}>
          <Button className="gap-2" data-testid={`button-view-asset-${asset.tokenId}`}>
            View Details
            <ExternalLink className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export function AssetCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[16/10] animate-pulse bg-muted" />
      <CardContent className="p-4">
        <div className="mb-2 h-6 w-3/4 animate-pulse rounded bg-muted" />
        <div className="mb-3 h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="mb-4 space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        </div>
        <div className="flex gap-2">
          <div className="h-6 w-20 animate-pulse rounded bg-muted" />
          <div className="h-6 w-16 animate-pulse rounded bg-muted" />
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t bg-muted/30 p-4">
        <div className="h-10 w-24 animate-pulse rounded bg-muted" />
        <div className="h-10 w-28 animate-pulse rounded bg-muted" />
      </CardFooter>
    </Card>
  );
}
