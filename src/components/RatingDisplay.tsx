import { Star } from "lucide-react";

interface RatingDisplayProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

const RatingDisplay = ({ rating, reviewCount, size = "sm" }: RatingDisplayProps) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`${size === "sm" ? "h-3 w-3" : "h-4 w-4"} ${
              i < Math.round(rating) ? "fill-foreground text-foreground" : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
      <span className={`font-medium ${size === "sm" ? "text-xs" : "text-sm"}`}>{rating}</span>
      {reviewCount !== undefined && (
        <span className={`text-muted-foreground ${size === "sm" ? "text-xs" : "text-sm"}`}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
};

export default RatingDisplay;
