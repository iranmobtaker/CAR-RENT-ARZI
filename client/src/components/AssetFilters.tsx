import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useWeb3 } from "@/lib/web3/context";
import { FilterType } from "@/lib/web3/types";
import { Car, Building2, LayoutGrid, Filter, RotateCcw } from "lucide-react";

export function AssetFilters() {
  const { filters, setFilters, filteredListings, listings } = useWeb3();

  const typeButtons: { value: FilterType; label: string; icon: typeof LayoutGrid }[] = [
    { value: "all", label: "All", icon: LayoutGrid },
    { value: "car", label: "Vehicles", icon: Car },
    { value: "property", label: "Properties", icon: Building2 },
  ];

  const handleReset = () => {
    setFilters({
      type: "all",
      minPrice: "",
      maxPrice: "",
      minESG: 0,
      maxESG: 100,
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Filter className="h-5 w-5" />
          Filters
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="gap-1.5 text-muted-foreground"
          data-testid="button-reset-filters"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-sm font-medium">Asset Type</Label>
          <div className="flex flex-wrap gap-2">
            {typeButtons.map((btn) => (
              <Button
                key={btn.value}
                variant={filters.type === btn.value ? "default" : "outline"}
                size="sm"
                className="gap-1.5"
                onClick={() => setFilters({ ...filters, type: btn.value })}
                data-testid={`button-filter-${btn.value}`}
              >
                <btn.icon className="h-4 w-4" />
                {btn.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Price Range (ETH)</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              className="h-9"
              data-testid="input-min-price"
            />
            <span className="text-muted-foreground">-</span>
            <Input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              className="h-9"
              data-testid="input-max-price"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">ESG Score</Label>
            <span className="text-sm text-muted-foreground">
              {filters.minESG} - {filters.maxESG}
            </span>
          </div>
          <Slider
            value={[filters.minESG, filters.maxESG]}
            min={0}
            max={100}
            step={5}
            onValueChange={([min, max]) =>
              setFilters({ ...filters, minESG: min, maxESG: max })
            }
            className="py-2"
            data-testid="slider-esg"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 (Low)</span>
            <span>100 (High)</span>
          </div>
        </div>

        <div className="border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {filteredListings.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-foreground">{listings.length}</span>{" "}
            assets
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
