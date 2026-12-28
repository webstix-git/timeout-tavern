import Link from "next/link";
import { FEATURED_REVIEWS, GOOGLE_REVIEWS, reviewExcerpt, type GoogleReview } from "@/data/reviews";
import { ROUTES } from "@/data/content";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="gr-stars rating-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="rating-star">
            <span className="rating-star-base">★</span>
            <span className="rating-star-fill" style={{ width: `${fill * 100}%` }}>
              ★
            </span>
          </span>
        );
      })}
    </span>
  );
}

function GoogleMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const excerpt = reviewExcerpt(review.text);
  return (
    <article className="gr-card gr-card-even">
      <div className="gr-card-top">
        <Stars rating={review.rating} />
        <GoogleMark className="gr-card-mark" />
      </div>
      {excerpt ? (
        <p className="gr-card-text">{excerpt}</p>
      ) : (
        <p className="gr-card-text gr-card-text-stars-only">
          Rated {review.rating} out of 5 on Google
        </p>
      )}
      <div className="gr-card-foot">
        <div className="gr-avatar" aria-hidden="true">
          {review.name.charAt(0)}
        </div>
        <div>
          <strong>{review.name}</strong>
          <span>{review.when}</span>
        </div>
      </div>
    </article>
  );
}

export default function GoogleReviews() {
  const widgetId = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_WIDGET_ID;
  const homeReviews = FEATURED_REVIEWS.slice(0, 9);
  const writtenReviews = homeReviews.filter((review) => reviewExcerpt(review.text));
  const ratingReviews = homeReviews.filter((review) => !reviewExcerpt(review.text));

  return (
    <section className="gr-section" aria-labelledby="google-reviews-title">
      <div className="wrap">
        <div className="gr-head">
          <div>
            <div className="eyebrow">What guests are saying</div>
            <h2 id="google-reviews-title" className="display gr-title">
              Google reviews
            </h2>
            <p className="gr-lead">
              Real feedback from guests who pulled up a stool, grabbed a table or ordered for the
              crew.
            </p>
          </div>

          <a
            className="gr-score-card"
            href={GOOGLE_REVIEWS.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <GoogleMark className="gr-score-mark" />
            <div>
              <div className="gr-score-row">
                <strong>{GOOGLE_REVIEWS.rating.toFixed(1)}</strong>
                <Stars rating={GOOGLE_REVIEWS.rating} />
              </div>
              <span className="gr-score-meta">
                Based on {GOOGLE_REVIEWS.count} {GOOGLE_REVIEWS.label}
              </span>
            </div>
          </a>
        </div>

        {widgetId ? (
          <div className="gr-widget">
            <div className={`elfsight-app-${widgetId}`} data-elfsight-app-lazy />
          </div>
        ) : (
          <>
            <div className="gr-grid gr-grid-home">
              {writtenReviews.map((review) => (
                <ReviewCard key={`${review.name}-${review.when}`} review={review} />
              ))}
            </div>
            {ratingReviews.length > 0 ? (
              <div className="gr-grid gr-grid-home gr-grid-home-ratings">
                {ratingReviews.map((review) => (
                  <ReviewCard key={`${review.name}-${review.when}`} review={review} />
                ))}
              </div>
            ) : null}
          </>
        )}

        <div className="gr-actions">
          <Link className="btn btn-navy" href={ROUTES.reviews}>
            See more Google reviews
          </Link>
        </div>
      </div>
    </section>
  );
}
