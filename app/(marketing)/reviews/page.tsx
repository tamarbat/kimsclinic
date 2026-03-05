import { headers } from "next/headers";

import { ReviewGrid, type Review } from "@/components/reviews/ReviewGrid";

const loadReviews = async (): Promise<Review[]> => {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const res = await fetch(`${protocol}://${host}/api/reviews`, {
    cache: "no-store",
  });
  const data = await res.json();
  return data.reviews ?? [];
};

export default async function ReviewsPage() {
  const reviews = await loadReviews();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 md:px-8">
      <div className="reveal" data-reveal>
        <p className="text-sm font-semibold text-brand">Reviews</p>
        <h1 className="text-3xl font-semibold md:text-4xl">Patient experiences</h1>
        <p className="mt-2 text-base text-slate-600">
          Curated testimonials from patients who have completed their care plans.
        </p>
      </div>
      <div className="reveal" data-reveal>
        {reviews.length ? (
          <ReviewGrid reviews={reviews} />
        ) : (
          <p className="text-sm text-slate-600">Reviews will appear here once available.</p>
        )}
      </div>
    </div>
  );
}
