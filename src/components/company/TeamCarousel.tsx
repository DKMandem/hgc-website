"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Horizontally scrolling row of cards with a custom "long line" scrollbar underneath:
 * a faint track with a sand-tan thumb that can be dragged or clicked, plus prev/next arrows.
 * The bar and arrows hide themselves when every card already fits on screen.
 */
export function TeamCarousel({ children, label }: { children: ReactNode; label: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startScroll: number } | null>(null);

  const [thumb, setThumb] = useState({ left: 0, width: 100 });
  const [overflowing, setOverflowing] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;
    setOverflowing(maxScroll > 1);
    setThumb({
      width: (clientWidth / scrollWidth) * 100,
      left: (scrollLeft / scrollWidth) * 100,
    });
    setAtStart(scrollLeft <= 1);
    setAtEnd(scrollLeft >= maxScroll - 1);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  /** Scroll by one card (card width + gap). */
  const step = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  /** Ratio between scroller pixels and track pixels. */
  const ratio = () => {
    const el = scrollerRef.current;
    const track = trackRef.current;
    if (!el || !track) return 1;
    return el.scrollWidth / track.clientWidth;
  };

  const onThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const el = scrollerRef.current;
    if (!el) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startScroll: el.scrollLeft };
    setDragging(true);
  };

  const onThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    const drag = dragRef.current;
    if (!el || !drag) return;
    el.scrollLeft = drag.startScroll + (e.clientX - drag.startX) * ratio();
  };

  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  /** Clicking the track centres the thumb on the click point. */
  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const clickPx = (e.clientX - rect.left) * ratio();
    el.scrollTo({ left: clickPx - el.clientWidth / 2, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "flex gap-[20px] overflow-x-auto [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a97e] lg:gap-[28px] [&::-webkit-scrollbar]:hidden",
          !dragging && "snap-x snap-mandatory",
        )}
      >
        {children}
      </div>

      {overflowing && (
        <div className="mt-[36px] flex items-center gap-[24px]">
          <div
            ref={trackRef}
            onPointerDown={onTrackPointerDown}
            className="relative h-[10px] flex-1 cursor-pointer rounded-full bg-white/12"
          >
            <div
              onPointerDown={onThumbPointerDown}
              onPointerMove={onThumbPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={cn(
                "absolute inset-y-0 touch-none rounded-full bg-[#c8a97e] transition-colors hover:bg-[#d6ba92]",
                dragging ? "cursor-grabbing" : "cursor-grab",
              )}
              style={{ left: `${thumb.left}%`, width: `${thumb.width}%` }}
            />
          </div>

          <div className="flex items-center gap-[6px]">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous"
              className="flex h-[36px] w-[36px] items-center justify-center text-white transition-opacity hover:text-[#c8a97e] disabled:opacity-35 disabled:hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Next"
              className="flex h-[36px] w-[36px] items-center justify-center text-white transition-opacity hover:text-[#c8a97e] disabled:opacity-35 disabled:hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
