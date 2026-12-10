"use client";

import { useState, type FocusEvent } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  /** Short version shown in the banner. */
  excerpt: string;
  /** Full testimonial, shown under "Read more". */
  quote: string;
  /** Shown bold, before the dash. */
  role: string;
  /** Shown light, after the dash. Also the label in "Companies we work with". */
  company: string;
  meta: string;
  /** Photo shown on the right side of the banner. */
  image: string;
  /** Optional company logo: shown beside the name in "Companies we work with" and after the name line in the banner. */
  logo?: string;
  /** Where the quote band sits, so the banner changes shape as it rotates (like yer-usa.com). */
  layout: Layout;
};

type Layout = "top" | "center" | "low";

/** Per-layout placement of the quote band and the soft curved shape behind it. */
const LAYOUTS: Record<Layout, { spacer: string; band: string; curve: string }> = {
  // Quote band flush with the top, curve rising from the lower left.
  top: {
    spacer: "",
    band: "py-[40px] lg:py-[52px]",
    curve: "left-[-35%] top-[42%] w-[130%] md:left-[-10%] md:w-[75%]",
  },
  // A lighter strip above, so the quote band sits in the middle of the banner.
  center: {
    spacer: "h-[56px] bg-[#185346]/80 lg:h-[110px]",
    band: "py-[40px] lg:py-[52px]",
    curve: "left-[-70%] top-[-55%] w-[150%] md:left-[-28%] md:w-[72%]",
  },
  // A tall band with the quote resting near its bottom edge.
  low: {
    spacer: "",
    band: "pb-[36px] pt-[96px] lg:pb-[44px] lg:pt-[160px]",
    curve: "left-[-40%] top-[58%] w-[120%] md:left-[-16%] md:w-[62%]",
  },
};

const TESTIMONIALS: Testimonial[] = [
  {
    excerpt:
      "Berg Hansen is an exceptionally thorough and conscientious search partner… we recommend them without hesitation.",
    quote:
      "Berg Hansen is an exceptionally thorough and conscientious search partner. The team takes the time to deeply understand a company's strategic direction and how a role can create both short- and long-term impact. Their structured methodology consistently identifies not just strong candidates, but outstanding talent. Their professionalism and insight left a lasting impression, and we recommend them without hesitation.",
    role: "General Manager",
    company: "Beta Systems",
    logo: "/images/logos/beta-systems-mark.png",
    meta: "700 Employees",
    image: "/images/industry-itanddatacenter.webp",
    layout: "top",
  },
  {
    excerpt:
      "It has been a pleasure working with Berg Hansen… both the quality of the candidates and the accompanying materials were of a very high standard.",
    quote:
      "It has been a pleasure working with Berg Hansen… both the quality of the candidates and the accompanying materials were of a very high standard. I also received very positive feedback from the candidates… I particularly appreciated the firm's approach to the entire process. At no point did we feel pressured to make a decision unless it was the right one. The team consistently provided valuable guidance throughout the evaluation of candidates and demonstrated a strong understanding of what constitutes the right profile in alignment with our culture and values. I see Berg Hansen's approach to executive search as highly attractive for companies looking to expand in the U.S. market.",
    role: "CEO",
    company: "MedTech Company",
    meta: "650 Employees",
    image: "/images/industry-pharma.jpg",
    layout: "center",
  },
  {
    excerpt:
      "Camilla hjalp os med rekruttering for en kritisk lederstilling for vores datterselskab i USA med stor succes…",
    quote:
      "Camilla hjalp os med rekruttering for en kritisk lederstilling for vores datterselskab i USA med stor succes…Jeg var dermed i stand til at ansætte en virkelig stærk kandidat, som driver min virksomhed fremad over alle forventninger…jeg (havde) også nogle selskabs tekniske spørgsmål, hvortil Camilla henviste mig til Gert…jeg var imponeret af hans grundige rådgivning. Det var en fornøjelse at arbejde sammen med både Camilla og Gert, og jeg kan anbefale dem til andre virksomheder.",
    role: "CEO",
    company: "Health Care Company",
    meta: "200 Employees",
    image: "/images/office-building.jpg",
    layout: "low",
  },
];

/** How long each testimonial stays on screen before moving to the next (matches the bar animation). */
const INTERVAL_S = 10;

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [readMoreOpen, setReadMoreOpen] = useState(false);
  const [readMoreIndex, setReadMoreIndex] = useState(0);

  const paused = hovering || focused || readMoreOpen;
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <div
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={onBlur}
    >
      {/* ── Companies we work with: click one to jump to its testimonial ── */}
      <section className="bg-[#f1f3f1] px-[24px] pb-[40px] pt-[56px] lg:px-[50px] lg:pb-[48px] lg:pt-[72px]">
        <div className="mx-auto max-w-[1300px]">
          <h2 className="text-center font-[family-name:var(--font-montserrat)] text-[34px] font-bold tracking-[-1.5px] text-[#124336] xl:text-[44px]">
            Companies We Work With
          </h2>

          <div
            role="tablist"
            aria-label="Choose a testimonial"
            className="mt-[36px] grid grid-cols-3 gap-[12px] md:gap-[28px]"
          >
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.company}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="testimonial-banner"
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex flex-col items-center px-[4px] pt-[8px] text-center transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-45 hover:opacity-80",
                  )}
                >
                  <span className="flex min-h-[48px] items-center gap-[10px] font-[family-name:var(--font-montserrat)] text-[13px] font-bold uppercase leading-[1.25] tracking-[1px] text-[#124336] md:gap-[14px] md:text-[18px] md:tracking-[2px]">
                    {t.logo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.logo}
                        alt=""
                        className="h-[30px] w-auto shrink-0 object-contain md:h-[40px]"
                      />
                    )}
                    {t.company}
                  </span>

                  {/* Progress bar: fills while this testimonial is showing, then moves on */}
                  <span className="mt-[14px] block h-[4px] w-full max-w-[220px] overflow-hidden bg-[#124336]/12">
                    {isActive && (
                      <span
                        key={active}
                        onAnimationEnd={next}
                        className="block h-full w-full origin-left bg-[#c8a97e] motion-reduce:animate-none"
                        style={{
                          animation: `testimonial-progress ${INTERVAL_S}s linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Rotating testimonial banner ── */}
      <section
        id="testimonial-banner"
        aria-roledescription="carousel"
        aria-label="Testimonials"
        className="relative isolate w-full overflow-clip bg-[#124336]"
      >
        {/* All slides share one grid cell, so the banner keeps one height and never jumps. */}
        <div className="grid">
          {TESTIMONIALS.map((t, i) => (
            <Slide
              key={t.company}
              testimonial={t}
              visible={i === active}
              onReadMore={() => {
                setReadMoreIndex(i);
                setReadMoreOpen(true);
              }}
            />
          ))}
        </div>
      </section>

      <ReadMoreDialog
        open={readMoreOpen}
        testimonial={TESTIMONIALS[readMoreIndex]}
        onOpenChange={setReadMoreOpen}
      />
    </div>
  );
}

function Slide({
  testimonial,
  visible,
  onReadMore,
}: {
  testimonial: Testimonial;
  visible: boolean;
  onReadMore: () => void;
}) {
  const layout = LAYOUTS[testimonial.layout];
  return (
    <figure
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "relative col-start-1 row-start-1 m-0 flex flex-col overflow-clip transition-opacity duration-500 ease-in-out",
        visible ? "z-10 opacity-100 delay-500" : "z-0 opacity-0",
      )}
    >
      {/* Photo on the right, fading into the green toward the text */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-full bg-cover bg-center opacity-25 md:w-[45%] md:opacity-100"
        style={{ backgroundImage: `url(${testimonial.image})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[45%] bg-gradient-to-r from-[#124336] via-[#124336]/60 to-[#124336]/10 md:block"
      />

      {/* Large soft curve — its position changes with the layout */}
      <div
        aria-hidden="true"
        className={cn("absolute aspect-square rounded-full bg-[#185346]/70", layout.curve)}
      />

      {/* Optional strip above the band (center layout) */}
      {layout.spacer && <div aria-hidden="true" className={cn("relative", layout.spacer)} />}

      {/* Quote band */}
      <div className="relative bg-[#0c3429]/85">
        <div className={cn("mx-auto max-w-[1300px] px-[24px] lg:px-[50px]", layout.band)}>
          <p className="mb-[16px] font-[family-name:var(--font-montserrat)] text-[13px] font-semibold uppercase tracking-[3px] text-[#c8a97e]">
            Testimonials
          </p>
          <blockquote className="max-w-[880px] font-[family-name:var(--font-montserrat)] text-[19px] font-semibold leading-[1.45] text-white lg:text-[24px]">
            “{testimonial.excerpt}”
          </blockquote>
        </div>
      </div>

      {/* Attribution + Read more */}
      <figcaption className="relative mx-auto flex w-full max-w-[1300px] flex-1 flex-col gap-[28px] px-[24px] pb-[48px] pt-[36px] md:flex-row md:justify-between lg:px-[50px] lg:pb-[56px] lg:pt-[48px]">
        <div className="flex flex-wrap items-center gap-x-[36px] gap-y-[20px] self-start">
          <div>
            <p className="font-[family-name:var(--font-montserrat)] text-[26px] leading-[1.2] text-white lg:text-[40px]">
              <span className="font-bold">{testimonial.role}</span>
              <span className="font-light"> - {testimonial.company}</span>
            </p>
            <p className="mt-[12px] font-[family-name:var(--font-montserrat)] text-[16px] font-semibold uppercase tracking-[2px] text-[#c8a97e] lg:text-[18px]">
              {testimonial.meta}
            </p>
          </div>

          {/* Company logo at the end of the name line, like yer-usa.com */}
          {testimonial.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={testimonial.logo}
              alt={`${testimonial.company} logo`}
              className="h-[48px] w-auto max-w-[200px] object-contain lg:h-[64px]"
            />
          )}
        </div>

        <button
          type="button"
          onClick={onReadMore}
          className="self-start rounded-full bg-white px-[30px] py-[14px] font-[family-name:var(--font-montserrat)] text-[16px] font-semibold text-[#124336] transition-colors hover:bg-[#c8a97e] hover:text-white md:self-end lg:text-[18px]"
        >
          Read more
        </button>
      </figcaption>
    </figure>
  );
}

function ReadMoreDialog({
  open,
  testimonial,
  onOpenChange,
}: {
  open: boolean;
  testimonial: Testimonial;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/60 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[61] max-h-[90vh] w-[calc(100%-32px)] max-w-[760px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-[#124336] px-[28px] pb-[40px] pt-[44px] transition-all duration-200 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 md:px-[48px] md:pt-[52px]">
          <Dialog.Close
            aria-label="Close"
            className="absolute right-[14px] top-[14px] flex h-[36px] w-[36px] items-center justify-center text-white transition-colors hover:text-[#c8a97e]"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>

          <p className="font-[family-name:var(--font-montserrat)] text-[13px] font-semibold uppercase tracking-[3px] text-[#c8a97e]">
            Testimonial
          </p>
          <Dialog.Title className="mt-[14px] font-[family-name:var(--font-montserrat)] text-[26px] leading-[1.2] text-white md:text-[32px]">
            <span className="font-bold">{testimonial.role}</span>
            <span className="font-light"> - {testimonial.company}</span>
          </Dialog.Title>
          <p className="mt-[8px] font-[family-name:var(--font-montserrat)] text-[14px] font-semibold uppercase tracking-[2px] text-[#c8a97e]">
            {testimonial.meta}
          </p>

          <span aria-hidden="true" className="my-[24px] block h-[5px] w-[90px] bg-[#c8a97e]" />

          <blockquote className="font-[family-name:var(--font-montserrat)] text-[17px] font-medium leading-[1.65] text-white/90 md:text-[18px]">
            “{testimonial.quote}”
          </blockquote>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
