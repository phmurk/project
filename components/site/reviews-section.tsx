"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export type ReviewItem = {
  author: string;
  city: string;
  stay: string;
  rating: string;
  text: string;
  resortId: string;
  resortName: string;
};

export function ReviewsSection({ reviews }: { reviews: ReviewItem[] }) {
  // Если отзывов меньше 4, дублируем базу, чтобы карусель всегда заполняла ряд
  const base =
    reviews.length >= 4
      ? reviews
      : [...reviews, ...reviews, ...reviews, ...reviews].slice(
          0,
          Math.max(4, reviews.length * 2),
        );

  const n = base.length;
  const slides = [...base, ...base, ...base];

  const [index, setIndex] = useState(n);
  const [animate, setAnimate] = useState(true);
  const [locked, setLocked] = useState(false);

  if (!reviews.length) return null;

  const move = (step: number) => {
    if (locked) return;
    setAnimate(true);
    setLocked(true);
    setIndex((prev) => prev + step);
  };

  const handleTransitionEnd = () => {
    setLocked(false);
    if (index >= 2 * n) {
      setAnimate(false);
      setIndex((prev) => prev - n);
    } else if (index < n) {
      setAnimate(false);
      setIndex((prev) => prev + n);
    }
  };

  const trackStyle = {
    "--total": slides.length,
    "--index": index,
  } as CSSProperties;

  return (
    <section
      className="section reviews-section"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Впечатления гостей</div>
            <h2 id="reviews-title">Отзывы об отдыхе и лечении</h2>
          </div>
        </div>

        <div className="reviews-carousel">
          <button
            type="button"
            className="reviews-arrow"
            aria-label="Предыдущий отзыв"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="reviews-viewport">
            <div
              className={`reviews-track${animate ? " is-animated" : ""}`}
              style={trackStyle}
              onTransitionEnd={handleTransitionEnd}
            >
              {slides.map((review, i) => (
                <div
                  key={`${review.resortId}-${review.author}-${i}`}
                  className="review-slide"
                >
                  <article className="review-card">
                    <div className="review-top">
                      <span className="rating">
                        <Star aria-hidden="true" />
                        {review.rating}
                      </span>
                      <Link
                        className="review-resort-link"
                        href={`/resorts/${review.resortId}`}
                      >
                        {review.resortName}
                      </Link>
                    </div>

                    <blockquote>«{review.text}»</blockquote>

                    <div className="review-author">
                      <strong>{review.author}</strong>
                      <span>
                        {review.city} · {review.stay}
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="reviews-arrow"
            aria-label="Следующий отзыв"
            onClick={() => move(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
