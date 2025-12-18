import { useWeb3 } from "@/lib/web3/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/EmptyState";
import { formatPrice, formatPriceUSD, truncateAddress } from "@/lib/web3/mockData";
import { AssetType } from "@/lib/web3/types";
import { Link } from "wouter";
import {
  Wallet,
  Package,
  TrendingUp,
  Car,
  Building2,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Leaf,
} from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const { wallet, userAssets, connectWallet, isLoading } = useWeb3();
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    if (wallet.address) {
      navigator.clipboard.writeText(wallet.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  if (!wallet.isConnected) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your tokenized real-world assets
          </p>
        </div>

        <Card className="mx-auto max-w-md">
          <CardContent className="py-12 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Wallet className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
            <h3 className="mb-2 text-lg font-semibold">Connect Your Wallet</h3>
            <p className="mb-6 text-sm text-muted-foreground">
              Connect your wallet to view and manage your tokenized assets.
            </p>
            <Button
              onClick={connectWallet}
              disabled={isLoading}
              className="gap-2"
              data-testid="button-connect-dashboard"
            >
              <Wallet className="h-4 w-4" />
              Connect Wallet
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const totalValue = userAssets.reduce(
    (sum, asset) => sum + parseFloat(asset.metadata.valuationPrice),
    0
  );

  const avgESG =
    userAssets.length > 0
      ? Math.round(
          userAssets.reduce((sum, asset) => sum + asset.metadata.esgScore, 0) /
            userAssets.length
        )
      : 0;

  const getChainName = (chainId: number | null) => {
    switch (chainId) {
      case 1:
        return "Ethereum Mainnet";
      case 137:
        return "Polygon";
      case 80001:
        return "Mumbai Testnet";
      case 31337:
        return "Localhost";
      default:
        return "Unknown Network";
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your tokenized real-world assets
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Wallet
            </CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="font-mono text-sm font-medium">
                {truncateAddress(wallet.address || "")}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={handleCopyAddress}
              >
                {copiedAddress ? (
                  <Check className="h-3 w-3 text-green-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {getChainName(wallet.chainId)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Balance
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{wallet.balance} ETH</p>
            <p className="text-xs text-muted-foreground">Available for transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Assets Owned
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{userAssets.length}</p>
            <p className="text-xs text-muted-foreground">
              Total value: {formatPrice(totalValue.toString())}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg ESG Score
            </CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{avgESG || "N/A"}</p>
            <p className="text-xs text-muted-foreground">
              {avgESG >= 80 ? "Excellent" : avgESG >= 60 ? "Good" : "Needs improvement"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Assets</CardTitle>
        </CardHeader>
        <CardContent>
          {userAssets.length === 0 ? (
            <EmptyState type="no-assets" />
          ) : (
            <div className="space-y-4">
              {userAssets.map((asset) => {
                const isCar = asset.metadata.assetType === AssetType.CAR;
                return (
                  <div
                    key={asset.tokenId}
                    className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center"
                    data-testid={`dashboard-asset-${asset.tokenId}`}
                  >
                    <img
                      src={asset.imageUrl}
                      alt={asset.name}
                      className="h-24 w-full rounded-md object-cover sm:w-32"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{asset.name}</h3>
                        <Badge variant="secondary" className="gap-1">
                          {isCar ? (
                            <Car className="h-3 w-3" />
                          ) : (
                            <Building2 className="h-3 w-3" />
                          )}
                          {isCar ? "Vehicle" : "Property"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {asset.metadata.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span>
                          <span className="text-muted-foreground">Value: </span>
                          <span className="font-medium">
                            {formatPrice(asset.metadata.valuationPrice)}
                          </span>
                        </span>
                        <span>
                          <span className="text-muted-foreground">ESG: </span>
                          <span className="font-medium">{asset.metadata.esgScore}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/asset/${asset.tokenId}`}>
                        <Button variant="outline" size="sm" className="gap-1.5">
                          <ExternalLink className="h-4 w-4" />
                          View
                        </Button>
                      </Link>
                      <Button variant="default" size="sm">
                        List for Sale
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
