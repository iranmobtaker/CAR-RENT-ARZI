import { useState } from "react";
import { useParams, Link } from "wouter";
import { useWeb3 } from "@/lib/web3/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ESGBadge, ESGProgress } from "@/components/ESGBadge";
import { EmptyState } from "@/components/EmptyState";
import { TransactionModal } from "@/components/TransactionModal";
import { formatPrice, formatPriceUSD, truncateAddress } from "@/lib/web3/mockData";
import { AssetType } from "@/lib/web3/types";
import {
  ArrowLeft,
  Car,
  Building2,
  MapPin,
  Gauge,
  FileText,
  Calendar,
  User,
  ShoppingCart,
  Copy,
  ExternalLink,
  Check,
} from "lucide-react";

export default function AssetDetail() {
  const { id } = useParams<{ id: string }>();
  const tokenId = parseInt(id || "0");
  const { getListingById, wallet, connectWallet, buyAsset, isLoading } = useWeb3();

  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [txStatus, setTxStatus] = useState<"confirm" | "pending" | "success" | "error">("confirm");

  const listing = getListingById(tokenId);

  if (!listing) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <EmptyState type="not-found" />
      </div>
    );
  }

  const { asset, price } = listing;
  const { metadata } = asset;
  const isCar = metadata.assetType === AssetType.CAR;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(asset.owner);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBuy = async () => {
    if (!wallet.isConnected) {
      connectWallet();
      return;
    }
    setModalOpen(true);
    setTxStatus("confirm");
  };

  const handleConfirmPurchase = async () => {
    setTxStatus("pending");
    const success = await buyAsset(tokenId);
    if (success) {
      setTxStatus("success");
    } else {
      setTxStatus("error");
    }
  };

  const detailItems = [
    { label: "Token ID", value: `#${asset.tokenId}`, icon: FileText },
    { label: "Location", value: metadata.location, icon: MapPin },
    ...(isCar
      ? [{ label: "Mileage", value: `${metadata.mileage.toLocaleString()} miles`, icon: Gauge }]
      : []),
    {
      label: isCar ? "VIN" : "Title Hash",
      value: isCar
        ? metadata.vinOrTitleHash
        : truncateAddress(metadata.vinOrTitleHash),
      icon: FileText,
      mono: true,
    },
    { label: "Listed", value: new Date(listing.listedAt).toLocaleDateString(), icon: Calendar },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <Link href="/">
        <Button variant="ghost" size="sm" className="mb-6 gap-2" data-testid="button-back">
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Button>
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border">
            <img
              src={asset.imageUrl}
              alt={asset.name}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Asset Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {detailItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-lg bg-muted/50 p-3"
                  >
                    <item.icon className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p
                        className={`font-medium ${item.mono ? "font-mono text-sm" : ""}`}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{asset.description}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                <Badge
                  variant="secondary"
                  className="gap-1.5"
                >
                  {isCar ? <Car className="h-3 w-3" /> : <Building2 className="h-3 w-3" />}
                  {isCar ? "Vehicle" : "Property"}
                </Badge>
                <ESGBadge score={metadata.esgScore} size="sm" />
              </div>

              <h1 className="mb-2 text-2xl font-bold" data-testid="text-asset-title">
                {asset.name}
              </h1>

              <div className="mb-4 flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{metadata.location}</span>
              </div>

              <Separator className="my-4" />

              <div className="mb-4">
                <p className="mb-1 text-sm text-muted-foreground">Current Price</p>
                <p className="text-3xl font-bold" data-testid="text-detail-price">
                  {formatPrice(price)}
                </p>
                <p className="text-muted-foreground">{formatPriceUSD(price)}</p>
              </div>

              <div className="mb-6 flex items-center gap-2 rounded-lg bg-muted p-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Owner</p>
                  <p className="font-mono text-sm">{truncateAddress(asset.owner)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopyAddress}
                  data-testid="button-copy-address"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              <Button
                size="lg"
                className="w-full gap-2"
                onClick={handleBuy}
                disabled={isLoading}
                data-testid="button-buy-now"
              >
                <ShoppingCart className="h-5 w-5" />
                {wallet.isConnected ? "Buy Now" : "Connect Wallet to Buy"}
              </Button>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                Gas fees will be calculated at checkout
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">ESG Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <ESGProgress score={metadata.esgScore} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <Button variant="outline" className="w-full gap-2" size="sm">
                <ExternalLink className="h-4 w-4" />
                View on PolygonScan
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <TransactionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        asset={asset}
        price={price}
        status={txStatus}
        onConfirm={handleConfirmPurchase}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  );
}
