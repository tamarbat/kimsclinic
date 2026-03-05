import { ReviewCard } from "@/components/reviews/ReviewCard";

export interface Review {
  id: string;
  rating: number;
  comment: string;
  display_name: string;
}

interface ReviewGridProps {
  reviews: Review[];
}

export const ReviewGrid = ({ reviews }: ReviewGridProps) => (
  <div className="overflow-hidden">
    <div className="review-marquee flex gap-4">
      {[...reviews, ...reviews].map((review, index) => (
        <div key={`${review.id}-${index}`} className="min-w-[260px] sm:min-w-[320px]">
          <ReviewCard
            rating={review.rating}
            comment={review.comment}
            displayName={review.display_name}
          />
        </div>
      ))}
    </div>
  </div>
);
