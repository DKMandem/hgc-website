"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  /** Short version shown in the banner. If it equals `quote`, no "Read more" button is shown. */
  excerpt: string;
  /** Full testimonial, shown under "Read more". Separate paragraphs with a blank line. */
  quote: string;
  /** Shown bold, before the dash (person's name, or their role if anonymous). */
  name: string;
  /** Shown light, after the dash (job title, or company type if anonymous). */
  title: string;
  /** Sand tan line under the name: company name or company size. */
  detail?: string;
  /** Label in the "Companies we work with" row. */
  label: string;
  /** Photo shown on the right side of the banner. */
  image: string;
  /** Optional company logo: shown in the company row and after the name line in the banner. */
  logo?: string;
  /** "mark" = icon only (row also shows the label); "wordmark" = logo already spells the name. */
  logoKind?: "mark" | "wordmark";
  /** Logo's own colour: "light" logos are darkened on the light row, "dark" logos are whitened on the green banner. */
  logoTone?: "light" | "dark";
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
      "(Camilla)… is the most thorough and conscientious recruiter I know… I can highly recommend her without hesitation.",
    quote:
      "(Camilla)… is the most thorough and conscientious recruiter I know. (She)… does not just go by a job description but wants to understand the strategic direction of the company and how the role can contribute both short and long term. She has a detailed methodology to identify not just good, but great candidates. That left me very impressed and I can highly recommend her without hesitation.",
    name: "Gert Adolphsen",
    title: "Group Vice President & CEO North America",
    detail: "Beta Systems Software of North America",
    label: "Beta Systems",
    logo: "/images/logos/beta-systems-mark.png",
    logoKind: "mark",
    image: "/images/industry-itanddatacenter.webp",
    layout: "top",
  },
  {
    excerpt:
      "The team quickly understood the profiles we were looking for—not only in terms of skills and experience, but also personality and cultural fit.",
    quote:
      "When we established our U.S. subsidiary just over two years ago, Berg Hansen supported us in recruiting for two very different key positions.\n\nThe team quickly understood the profiles we were looking for—not only in terms of skills and experience, but also personality and cultural fit. It was crucial that the two candidates could work closely together and thrive in a Scandinavian company with strong values, as they would be responsible for driving both the launch and ongoing development of the business.\n\nAs we had no prior experience with recruitment in the U.S., Berg Hansen guided us confidently through the entire process. The team consistently provided valuable guidance throughout the evaluation of candidates, ensuring we made well-informed decisions. Communication was clear and consistent, and any adjustments were handled swiftly and professionally.\n\nWe were very pleased with the outcome—one of the candidates was promoted within just a few months after demonstrating strong performance and readiness for greater responsibility.\n\nI can highly recommend Berg Hansen.",
    name: "Vibeke Rathmann",
    title: "People and Culture Manager",
    detail: "Q-Interline",
    label: "Q-Interline",
    logo: "/images/logos/q-interline-mark.png",
    logoKind: "mark",
    image: "/images/testimonials/q-interline-production.jpg",
    layout: "center",
  },
  {
    excerpt:
      "Berg Hansen… truly “gets it” when it comes to understanding the needs of both clients and candidates.",
    quote:
      "As a client of Berg Hansen… I’ve been impressed by their ability to recruit top-notch technical and finance talent for us. Over the years, they’ve consistently brought us people who not only have the right skills but also fit right into our team culture. Berg Hansen… truly “gets it” when it comes to understanding the needs of both clients and candidates. Their dedication, insight, and care make them a great partner in the hiring process.",
    name: "Walter Allen",
    title: "Vice President of Government Solutions",
    detail: "CoreLogic (now Cotality)",
    label: "Cotality",
    logo: "/images/logos/cotality-white.svg",
    logoKind: "wordmark",
    logoTone: "light",
    image: "/images/office-building.jpg",
    layout: "low",
  },
  {
    excerpt:
      "Camilla hjalp os med rekruttering for en kritisk lederstilling for vores datterselskab i USA med stor succes.",
    quote:
      "Camilla hjalp os med rekruttering for en kritisk lederstilling for vores datterselskab i USA med stor succes. Hun satte sig ind i vores strategiske mål for virksomheden og hvilke krav de stillede til den optimale kandidats profil mht erfaring, baggrund og personlighed. Efter kun 3 uger modtog vi en shortlist af 5 stærke topkandidater, som vi mødte til en yderst relevant case assignment, som gav mig god mulighed for at vurdere, hvordan kandidaterne ville angribe jobbet. Yderst professionel proces med konstante opdateringer undervejs samt tæt kontakt under hele rekrutteringsprocessen. Jeg var dermed i stand til at ansætte en virkelig stærk kandidat, som driver min virksomhed fremad over alle forventninger. I den forbindelse havde jeg også nogle selskabs tekniske spørgsmål, hvortil Camilla henviste mig til Gert. Det kan nogle gange være en udfordring at navigere i det amerikanske system og identificere potentielle faldgruber. Han har tydeligvis meget erfaring på disse områder, og jeg var imponeret af hans grundige rådgivning. Det var en fornøjelse at arbejde sammen med både Camilla og Gert, og jeg kan anbefale dem til andre danske virksomheder.",
    name: "CEO",
    title: "Health Care Company",
    detail: "200 Employees",
    label: "Health Care Company",
    image: "/images/handshakelady2.jpg",
    layout: "top",
  },
  {
    excerpt:
      "It has been a pleasure working with Berg Hansen…both the quality of the candidates and the accompanying materials were of a very high standard.",
    quote:
      "It has been a pleasure working with Berg Hansen…both the quality of the candidates and the accompanying materials were of a very high standard. I also received very positive feedback from the candidates…I particularly appreciated the firm’s approach to the entire process. At no point did we feel pressured to make a decision unless it was the right one. The team consistently provided valuable guidance throughout the evaluation of candidates and demonstrated a strong understanding of what constitutes the right profile in alignment with our culture and values. I see Berg Hansen’s approach to executive search as highly attractive for Danish (Scandinavian) companies looking to expand in the U.S. market.",
    name: "CEO",
    title: "MedTech Company",
    detail: "650 Employees",
    label: "MedTech Company",
    image: "/images/industry-pharma.jpg",
    layout: "center",
  },
  {
    excerpt:
      "Berg Hansen… approached each search with a high degree of professionalism and a clear focus on finding the right fit.",
    quote:
      "Berg Hansen has completed several searches for our U.S. sales subsidiary, including the recruitment of a Country Manager and a Back Office Manager. They approached each search with a high degree of professionalism and a clear focus on finding the right fit. Their network and ability to identify qualified candidates made the process straightforward for us.",
    name: "Jacob Libach Nielsen",
    title: "CEO",
    detail: "Smartlift",
    label: "Smartlift",
    logo: "/images/logos/smartlift.webp",
    logoKind: "wordmark",
    logoTone: "dark",
    image: "/images/testimonials/smartlift-us-installation.jpg",
    layout: "low",
  },
  {
    excerpt:
      "…Berg Hansen’s fantastic support and talent in finding excellent profiles …I really appreciated the collaboration with Berg Hansen and will definitely reach out if a new search is at the start.",
    quote:
      "…Berg Hansen’s fantastic support and talent in finding excellent profiles …I really appreciated the collaboration with Berg Hansen and will definitely reach out if a new search is at the start.",
    name: "Global Chief Financial Officer",
    title: "Food and Beverage Manufacturing",
    detail: "500 Employees",
    label: "Food & Beverage",
    image: "/images/handshakepic3vertical.webp",
    layout: "top",
  },
  {
    excerpt:
      "(Camilla)… is an excellent recruiter – highly professional, yet also warm and understanding.",
    quote:
      "(Camilla)… is an excellent recruiter – highly professional, yet also warm and understanding. She is friendly and follows up promptly, and asks insightful questions to bring out the best in candidates. I appreciate her global experience and deep understanding of different cultures. (Camilla)… is deeply connected to her European roots, is someone I truly appreciate. She is broad-minded, well-educated, and a pleasure to interact with.",
    name: "Malgorzata (Gosia) Fennell",
    title: "Candidate",
    label: "Candidate",
    image: "/images/company-band.jpg",
    layout: "center",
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

  const rowRef = useRef<HTMLDivElement>(null);

  const paused = hovering || focused || readMoreOpen;

  // On phones the company row scrolls sideways: keep the active company in view.
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);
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
            ref={rowRef}
            role="tablist"
            aria-label="Choose a testimonial"
            className="relative -mx-[24px] mt-[36px] flex gap-[16px] overflow-x-auto px-[24px] pb-[4px] [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-x-[28px] md:gap-y-[28px] md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="testimonial-banner"
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-[44%] shrink-0 flex-col items-center px-[4px] pt-[8px] text-center transition-opacity duration-300 md:w-auto",
                    isActive ? "opacity-100" : "opacity-45 hover:opacity-80",
                  )}
                >
                  <span className="flex min-h-[48px] items-center gap-[10px] font-[family-name:var(--font-montserrat)] text-[13px] font-bold uppercase leading-[1.25] tracking-[1px] text-[#124336] md:gap-[14px] md:text-[18px] md:tracking-[2px]">
                    {t.logo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.logo}
                        alt={t.logoKind === "wordmark" ? t.label : ""}
                        className={cn(
                          "w-auto shrink-0 object-contain",
                          t.logoKind === "wordmark"
                            ? "h-[22px] max-w-[140px] md:h-[30px] md:max-w-[170px]"
                            : "h-[30px] md:h-[40px]",
                          t.logoTone === "light" && "brightness-0",
                        )}
                      />
                    )}
                    {!(t.logo && t.logoKind === "wordmark") && t.label}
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
              key={t.label}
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
        <div className="flex flex-wrap items-center gap-x-[36px] gap-y-[20px] self-start md:flex-nowrap">
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-montserrat)] text-[24px] leading-[1.25] text-white lg:text-[34px]">
              <span className="font-bold">{testimonial.name}</span>
              <span className="font-light"> - {testimonial.title}</span>
            </p>
            {testimonial.detail && (
              <p className="mt-[12px] font-[family-name:var(--font-montserrat)] text-[15px] font-semibold uppercase tracking-[2px] text-[#c8a97e] lg:text-[17px]">
                {testimonial.detail}
              </p>
            )}
          </div>

          {/* Company logo at the end of the name line, like yer-usa.com */}
          {testimonial.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={testimonial.logo}
              alt={`${testimonial.label} logo`}
              className={cn(
                "w-auto shrink-0 object-contain",
                testimonial.logoKind === "wordmark"
                  ? "h-[30px] max-w-[200px] lg:h-[40px] lg:max-w-[240px]"
                  : "h-[48px] max-w-[200px] lg:h-[64px]",
                testimonial.logoTone === "dark" && "brightness-0 invert",
              )}
            />
          )}
        </div>

        {testimonial.excerpt !== testimonial.quote && (
          <button
            type="button"
            onClick={onReadMore}
            className="shrink-0 self-start whitespace-nowrap rounded-full bg-white px-[30px] py-[14px] font-[family-name:var(--font-montserrat)] text-[16px] font-semibold text-[#124336] transition-colors hover:bg-[#c8a97e] hover:text-white md:self-end lg:text-[18px]"
          >
            Read more
          </button>
        )}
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
            <span className="font-bold">{testimonial.name}</span>
            <span className="font-light"> - {testimonial.title}</span>
          </Dialog.Title>
          {testimonial.detail && (
            <p className="mt-[8px] font-[family-name:var(--font-montserrat)] text-[14px] font-semibold uppercase tracking-[2px] text-[#c8a97e]">
              {testimonial.detail}
            </p>
          )}

          <span aria-hidden="true" className="my-[24px] block h-[5px] w-[90px] bg-[#c8a97e]" />

          <blockquote className="space-y-[16px] font-[family-name:var(--font-montserrat)] text-[17px] font-medium leading-[1.65] text-white/90 md:text-[18px]">
            {testimonial.quote.split("\n\n").map((para, i, all) => (
              <p key={i}>
                {i === 0 && "“"}
                {para}
                {i === all.length - 1 && "”"}
              </p>
            ))}
          </blockquote>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
