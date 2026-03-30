"use client"

import { useState } from "react"
import { Star, Check, ChevronDown } from "lucide-react"
import { getReviewsByProductId, getAverageRating, type Review } from "@/lib/reviews"
import { cn } from "@/lib/utils"

interface ReviewsSectionProps {
  productId: string
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "transition-colors",
            size === "sm" ? "w-3.5 h-3.5" : "w-5 h-5",
            star <= rating
              ? "fill-accent text-accent"
              : "fill-transparent text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="py-6 border-b border-border last:border-0 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-sm font-medium">{review.userName}</span>
            {review.verified && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Check className="w-3 h-3" />
                Verified Purchase
              </span>
            )}
          </div>
          <StarRating rating={review.rating} />
        </div>
        <span className="text-xs text-muted-foreground">
          {new Date(review.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
      <h4 className="text-sm font-medium mb-2">{review.title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
    </div>
  )
}

export function ReviewsSection({ productId }: ReviewsSectionProps) {
  const reviews = getReviewsByProductId(productId)
  const averageRating = getAverageRating(productId)
  const [showAll, setShowAll] = useState(false)
  const [sortBy, setSortBy] = useState<"recent" | "highest" | "lowest">("recent")

  if (reviews.length === 0) {
    return null
  }

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case "highest":
        return b.rating - a.rating
      case "lowest":
        return a.rating - b.rating
      case "recent":
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  const displayedReviews = showAll ? sortedReviews : sortedReviews.slice(0, 3)

  // Rating distribution
  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100,
  }))

  return (
    <section className="mt-16 pt-16 border-t border-border animate-in fade-in duration-500">
      <div className="max-w-4xl">
        <h2 className="font-serif text-2xl md:text-3xl tracking-tight mb-8">
          Customer Reviews
        </h2>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 p-6 bg-muted/30">
          {/* Average Rating */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-serif">{averageRating}</span>
              <span className="text-muted-foreground">out of 5</span>
            </div>
            <StarRating rating={Math.round(averageRating)} size="lg" />
            <p className="mt-2 text-sm text-muted-foreground">
              Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </p>
          </div>

          {/* Rating Bars */}
          <div className="flex flex-col gap-2">
            {ratingCounts.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-xs w-8">{rating} star</span>
                <div className="flex-1 h-2 bg-muted overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-6">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-muted-foreground">
            {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
          </span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="appearance-none px-4 py-2 pr-10 bg-background border border-border text-sm focus:outline-none focus:border-foreground transition-colors cursor-pointer"
            >
              <option value="recent">Most Recent</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
          </div>
        </div>

        {/* Reviews List */}
        <div className="divide-y divide-border">
          {displayedReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Show More */}
        {reviews.length > 3 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="mt-6 text-sm underline underline-offset-4 hover:text-accent transition-colors"
          >
            {showAll ? "Show less" : `Show all ${reviews.length} reviews`}
          </button>
        )}
      </div>
    </section>
  )
}
