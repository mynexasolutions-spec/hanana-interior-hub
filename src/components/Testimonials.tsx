"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/site";

/** One row of reviews: swipe on touch screens, arrows at both ends on larger ones. */
export default function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function update() {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function move(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const [first, second] = el.children as unknown as HTMLElement[];
    el.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <div className="reviews">
      <ul ref={track} className="reviews-track" tabIndex={0} aria-label="Client reviews" onScroll={update}>
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure className="client">
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {t.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <span>
                  <b>{t.name}</b>
                  {t.role}
                  <span className="stars" role="img" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} size={17} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                </span>
              </figcaption>
              <blockquote>“{t.quote}”</blockquote>
            </figure>
          </li>
        ))}
      </ul>
      <button type="button" className="reviews-btn is-prev" aria-label="Previous review" disabled={edge.start} onClick={() => move(-1)}>
        <ChevronLeft size={24} />
      </button>
      <button type="button" className="reviews-btn is-next" aria-label="Next review" disabled={edge.end} onClick={() => move(1)}>
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
