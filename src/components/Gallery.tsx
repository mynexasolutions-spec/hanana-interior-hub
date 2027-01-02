"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { categories, projects, type Category } from "@/lib/gallery";

const PREVIEW = 7;

/** With `preview`, only the first few photos show, with a link to the Projects page. */
export default function Gallery({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<Category>("All");
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const matching = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const shown = filter === "All" && preview ? matching.slice(0, PREVIEW) : matching;
  const current = shown[active] ?? shown[0];
  const step = (by: number) => setActive((i) => (i + by + shown.length) % shown.length);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === filter} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      {/* The key restarts the entrance animation whenever the filter changes. */}
      <div key={filter} className={`gallery ${filter === "All" ? "is-all" : ""}`}>
        {shown.map((p, i) => (
          <button
            key={p.title}
            type="button"
            className="shot"
            style={{ "--delay": `${(i % PREVIEW) * 60}ms` } as CSSProperties}
            aria-label={p.image ? `Open photo: ${p.title}` : `Play video: ${p.title}`}
            onClick={() => {
              setActive(i);
              dialog.current?.showModal();
            }}
          >
            {p.image ? (
              <Image src={p.image} alt="" fill placeholder="blur" sizes="(max-width: 700px) 50vw, 33vw" />
            ) : (
              <>
                <video src={`${p.video}#t=${p.t ?? 0.1}`} muted playsInline preload="metadata" />
                <span className="shot-play" aria-hidden="true">
                  <Play size={20} fill="currentColor" />
                </span>
              </>
            )}
            <span className="shot-title">{p.title}</span>
          </button>
        ))}
      </div>

      {preview && (
        <Link className="btn btn-line more" href="/projects">
          View All Projects <ArrowRight size={18} />
        </Link>
      )}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current.title}
        onClose={() => dialog.current?.querySelector("video")?.pause()}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <figure>
          {current.image ? (
            <Image key={current.title} src={current.image} alt={current.title} placeholder="blur" sizes="(max-width: 1100px) 94vw, 1050px" />
          ) : (
            <video key={current.title} src={current.video} controls autoPlay playsInline />
          )}
          <figcaption>
            <button type="button" className="icon-btn" aria-label="Previous item" onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            {current.title}
            <button type="button" className="icon-btn" aria-label="Next item" onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </figcaption>
        </figure>
        <button type="button" className="icon-btn lightbox-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X size={22} />
        </button>
      </dialog>
    </>
  );
}
