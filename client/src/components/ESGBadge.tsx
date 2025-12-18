import { Leaf, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ESGBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function ESGBadge({ score, size = "md", showLabel = true }: ESGBadgeProps) {
  const getConfig = (score: number) => {
    if (score >= 80) {
      return {
        color: "text-green-600",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        label: "Excellent",
        icon: TrendingUp,
      };
    }
    if (score >= 60) {
      return {
        color: "text-yellow-600",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        label: "Good",
        icon: Minus,
      };
    }
    if (score >= 40) {
      return {
        color: "text-orange-600",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        label: "Average",
        icon: Minus,
      };
    }
    return {
      color: "text-red-600",
      bg: "bg-red-500/10",
      border: "border-red-500/30",
      label: "Poor",
      icon: TrendingDown,
    };
  };

  const config = getConfig(score);
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-3 py-1 text-sm gap-1.5",
    lg: "px-4 py-2 text-base gap-2",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <div
      className={`inline-flex items-center rounded-md border ${config.bg} ${config.border} ${config.color} ${sizeClasses[size]}`}
      data-testid="badge-esg"
    >
      <Leaf className={iconSizes[size]} />
      <span className="font-semibold">{score}</span>
      {showLabel && <span className="opacity-80">/ 100</span>}
      {showLabel && size !== "sm" && (
        <>
          <span className="mx-1 opacity-40">|</span>
          <Icon className={iconSizes[size]} />
          <span>{config.label}</span>
        </>
      )}
    </div>
  );
}

export function ESGProgress({ score }: { score: number }) {
  const getColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">ESG Score</span>
        <span className="text-sm font-bold">{score}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full transition-all ${getColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Environmental</span>
        <span>Social</span>
        <span>Governance</span>
      </div>
    </div>
  );
}
