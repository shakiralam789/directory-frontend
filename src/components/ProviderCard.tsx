import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import RatingDisplay from "@/components/RatingDisplay";
import VerificationBadges from "@/components/VerificationBadges";
import type { Provider, ViewMode } from "@/lib/types";

interface ProviderCardProps {
  provider: Provider;
  viewMode?: ViewMode;
}

const ProviderCard = ({ provider, viewMode = "card" }: ProviderCardProps) => {
  if (viewMode === "list") {
    return (
      <Card className="overflow-hidden transition-colors hover:bg-secondary/50">
        <CardContent className="flex gap-4 p-4">
          <img
            src={provider.image}
            alt={provider.name}
            className="h-20 w-20 rounded-sm object-cover"
          />
          <div className="flex flex-1 items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Link href={`/provider/${provider.id}`} className="text-sm font-semibold hover:underline">
                  {provider.name}
                </Link>
                {provider.featured && (
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">Featured</Badge>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{provider.category}</span>
                <span>·</span>
                <span>{provider.entityType}</span>
                {provider.priceRange && (
                  <>
                    <span>·</span>
                    <span>{provider.priceRange}</span>
                  </>
                )}
              </div>
              <RatingDisplay rating={provider.rating} reviewCount={provider.reviewCount} />
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {provider.location.city}, {provider.location.state}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <VerificationBadges verification={provider.verification} compact />
              <Button asChild size="sm" className="h-7 text-xs">
                <Link href={`/provider/${provider.id}`}>
                  View <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={provider.image}
          alt={provider.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge variant="secondary" className="bg-background/90 text-[10px] font-medium backdrop-blur-sm">
            {provider.category}
          </Badge>
        </div>
        {provider.featured && (
          <Badge className="absolute right-3 top-3 bg-foreground text-background text-[10px]">
            Featured
          </Badge>
        )}
      </div>
      <CardContent className="space-y-3 p-4">
        <div>
          <div className="flex items-start justify-between">
            <Link href={`/provider/${provider.id}`} className="text-sm font-semibold hover:underline leading-tight">
              {provider.name}
            </Link>
            {provider.priceRange && (
              <span className="text-xs text-muted-foreground">{provider.priceRange}</span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{provider.entityType}</p>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {provider.location.city}, {provider.location.state}
        </div>

        <RatingDisplay rating={provider.rating} reviewCount={provider.reviewCount} />

        <div className="flex items-center justify-between pt-1">
          <VerificationBadges verification={provider.verification} compact />
          <Button asChild size="sm" className="h-7 text-xs">
            <Link href={`/provider/${provider.id}`}>
              View <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProviderCard;
