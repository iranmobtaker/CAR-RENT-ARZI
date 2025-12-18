import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Package, Wallet, Search, Home } from "lucide-react";

interface EmptyStateProps {
  type: "no-assets" | "no-wallet" | "no-results" | "not-found";
  title?: string;
  description?: string;
}

export function EmptyState({ type, title, description }: EmptyStateProps) {
  const configs = {
    "no-assets": {
      icon: Package,
      title: title || "No assets yet",
      description: description || "You don't own any tokenized assets. Browse the marketplace to find your first investment.",
      action: { label: "Browse Marketplace", href: "/" },
    },
    "no-wallet": {
      icon: Wallet,
      title: title || "Connect your wallet",
      description: description || "Connect your wallet to view your assets and start trading on the RWA marketplace.",
      action: null,
    },
    "no-results": {
      icon: Search,
      title: title || "No matching assets",
      description: description || "Try adjusting your filters to see more results.",
      action: null,
    },
    "not-found": {
      icon: Package,
      title: title || "Asset not found",
      description: description || "The asset you're looking for doesn't exist or has been removed.",
      action: { label: "Go to Marketplace", href: "/" },
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="empty-state">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="mb-2 text-lg font-semibold">{config.title}</h3>
      <p className="mb-6 max-w-md text-sm text-muted-foreground">
        {config.description}
      </p>
      {config.action && (
        <Link href={config.action.href}>
          <Button className="gap-2">
            <Home className="h-4 w-4" />
            {config.action.label}
          </Button>
        </Link>
      )}
    </div>
  );
}
