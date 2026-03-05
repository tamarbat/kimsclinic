import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
}

export const StarRating = ({ rating }: StarRatingProps) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={
          index < rating
            ? "h-4 w-4 fill-brand text-brand"
            : "h-4 w-4 text-slate-300"
        }
      />
    ))}
  </div>
);
