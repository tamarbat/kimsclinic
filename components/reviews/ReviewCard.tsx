import { StarRating } from "@/components/reviews/StarRating";

interface ReviewCardProps {
  rating: number;
  comment: string;
  displayName: string;
}

export const ReviewCard = ({ rating, comment, displayName }: ReviewCardProps) => (
  <div className="flex h-full flex-col gap-4 rounded-3xl bg-white/70 p-6 shadow-soft">
    <StarRating rating={rating} />
    <p className="text-sm text-slate-600">“{comment}”</p>
    <p className="text-sm font-semibold">{displayName}</p>
  </div>
);
