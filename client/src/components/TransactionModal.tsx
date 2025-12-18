import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RWAAsset } from "@/lib/web3/types";
import { formatPrice, formatPriceUSD } from "@/lib/web3/mockData";
import { Loader2, CheckCircle2, XCircle, ExternalLink, AlertTriangle } from "lucide-react";

type TransactionStatus = "confirm" | "pending" | "success" | "error";

interface TransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  asset: RWAAsset | null;
  price: string;
  status: TransactionStatus;
  txHash?: string;
  error?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function TransactionModal({
  open,
  onOpenChange,
  asset,
  price,
  status,
  txHash,
  error,
  onConfirm,
  onCancel,
}: TransactionModalProps) {
  if (!asset) return null;

  const getStatusContent = () => {
    switch (status) {
      case "confirm":
        return {
          icon: null,
          title: "Confirm Purchase",
          description: `You are about to purchase "${asset.name}" for ${formatPrice(price)}.`,
        };
      case "pending":
        return {
          icon: <Loader2 className="h-12 w-12 animate-spin text-primary" />,
          title: "Processing Transaction",
          description: "Please confirm the transaction in your wallet and wait for confirmation...",
        };
      case "success":
        return {
          icon: <CheckCircle2 className="h-12 w-12 text-green-500" />,
          title: "Purchase Successful!",
          description: `Congratulations! You now own "${asset.name}".`,
        };
      case "error":
        return {
          icon: <XCircle className="h-12 w-12 text-destructive" />,
          title: "Transaction Failed",
          description: error || "Something went wrong. Please try again.",
        };
    }
  };

  const content = getStatusContent();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="transaction-modal">
        <DialogHeader>
          <DialogTitle>{content.title}</DialogTitle>
          <DialogDescription>{content.description}</DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {content.icon && (
            <div className="mb-6 flex justify-center">{content.icon}</div>
          )}

          {status === "confirm" && (
            <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
              <div className="flex items-center gap-4">
                <img
                  src={asset.imageUrl}
                  alt={asset.name}
                  className="h-16 w-16 rounded-md object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">{asset.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {asset.metadata.location}
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-t pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-medium">{formatPrice(price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">USD Value</span>
                  <span>{formatPriceUSD(price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Gas (est.)</span>
                  <span>~0.002 ETH</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(price)}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-md bg-yellow-500/10 p-3 text-sm text-yellow-700 dark:text-yellow-400">
                <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <p>
                  This is a demo transaction. In production, this would execute
                  on the Polygon network.
                </p>
              </div>
            </div>
          )}

          {status === "success" && txHash && (
            <div className="text-center">
              <Button variant="outline" size="sm" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                View on PolygonScan
              </Button>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          {status === "confirm" && (
            <>
              <Button variant="outline" onClick={onCancel} data-testid="button-cancel-tx">
                Cancel
              </Button>
              <Button onClick={onConfirm} data-testid="button-confirm-tx">
                Confirm Purchase
              </Button>
            </>
          )}
          {status === "pending" && (
            <Button disabled className="gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </Button>
          )}
          {(status === "success" || status === "error") && (
            <Button onClick={() => onOpenChange(false)} data-testid="button-close-modal">
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
