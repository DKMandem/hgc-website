"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, X } from "lucide-react";
import { team, type TeamMember } from "./teamData";
import { TeamCarousel } from "./TeamCarousel";

const GROUPS: { label: string; match: (m: TeamMember) => boolean }[] = [
  { label: "Our Team", match: (m) => !m.advisor },
  { label: "Our Advisors", match: (m) => !!m.advisor },
];

export function TeamGrid() {
  return (
    <div className="w-full">
      {/* ── Profile cards: "Our Team", then "Our Advisors" ────────── */}
      {GROUPS.map((group) => (
        <div
          key={group.label}
          className="mx-auto mb-[80px] max-w-[1300px] px-[24px] last:mb-0 lg:px-[50px]"
        >
          <h4 className="mb-8 font-[family-name:var(--font-montserrat)] text-[26px] font-semibold tracking-[-0.3px] text-white">
            {group.label}
          </h4>
          <TeamCarousel label={group.label}>
            {team.filter(group.match).map((member) => (
              <MemberCard key={member.slug} member={member} />
            ))}
          </TeamCarousel>
        </div>
      ))}
    </div>
  );
}

/** Headshot with the per-person crop/zoom/colour tweaks from teamData. */
function MemberPhoto({ member }: { member: TeamMember }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: member.fill ?? "#e0e0e0" }}
    >
      <div
        role="img"
        aria-label={member.name}
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url(${member.img})`,
          backgroundPosition: member.objectPosition ?? "50% 30%",
          filter:
            [
              member.brightness ? `brightness(${member.brightness})` : null,
              member.saturate ? `saturate(${member.saturate})` : null,
            ]
              .filter(Boolean)
              .join(" ") || undefined,
          transform:
            [
              member.zoom ? `scale(${member.zoom})` : null,
              member.shiftY ? `translateY(${member.shiftY}%)` : null,
            ]
              .filter(Boolean)
              .join(" ") || undefined,
          transformOrigin: member.objectPosition ?? "50% 30%",
        }}
      />
    </div>
  );
}

/** Short, thick sand-tan accent line under the title. */
function TanBar() {
  return <span aria-hidden="true" className="block h-[5px] w-[90px] bg-[#c8a97e]" />;
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <Dialog.Root>
      <article className="flex w-[82%] shrink-0 snap-start flex-col bg-[#2a5548] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-56px)/3)] xl:w-[calc((100%-84px)/4)]">
        <div className="aspect-square w-full">
          <MemberPhoto member={member} />
        </div>

        <div className="flex flex-1 flex-col px-[28px] pb-[36px] pt-[30px] lg:px-[32px]">
          <h5 className="font-[family-name:var(--font-montserrat)] text-[26px] font-semibold leading-[1.15] tracking-[-0.3px] text-white">
            {member.name}
          </h5>
          <p className="mt-[12px] font-[family-name:var(--font-plus-jakarta-sans)] text-[15px] font-medium leading-[1.45] text-white/85">
            {member.title}
          </p>

          <div className="my-[20px]">
            <TanBar />
          </div>

          <p className="line-clamp-3 font-[family-name:var(--font-plus-jakarta-sans)] text-[15px] font-light leading-[24px] text-white/85">
            {member.bio.split("\n\n")[0]}
          </p>
          <Dialog.Trigger className="mt-[6px] self-start font-[family-name:var(--font-plus-jakarta-sans)] text-[15px] font-semibold text-white underline underline-offset-[3px] transition-colors hover:text-[#c8a97e]">
            Read more
          </Dialog.Trigger>
        </div>
      </article>

      <MemberDialog member={member} />
    </Dialog.Root>
  );
}

function MemberDialog({ member }: { member: TeamMember }) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/60 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
      <Dialog.Popup className="fixed left-1/2 top-1/2 z-[61] flex max-h-[90vh] w-[calc(100%-32px)] max-w-[960px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto bg-white transition-all duration-200 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 md:flex-row md:overflow-hidden">
        <div className="aspect-square w-full shrink-0 md:aspect-auto md:w-[40%]">
          <MemberPhoto member={member} />
        </div>

        <div className="relative flex-1 px-[28px] pb-[36px] pt-[32px] md:overflow-y-auto md:px-[40px] md:pt-[44px]">
          <Dialog.Close
            aria-label="Close"
            className="absolute right-[14px] top-[14px] flex h-[36px] w-[36px] items-center justify-center text-[#124336] transition-colors hover:text-[#c8a97e]"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>

          <Dialog.Title className="pr-[40px] font-[family-name:var(--font-montserrat)] text-[28px] font-semibold leading-[1.15] tracking-[-0.3px] text-[#124336]">
            {member.name}
          </Dialog.Title>
          <p className="mt-[10px] font-[family-name:var(--font-plus-jakarta-sans)] text-[15px] font-medium text-[#124336]/80">
            {member.title}
          </p>

          <div className="my-[20px]">
            <TanBar />
          </div>

          <div className="space-y-[14px]">
            {member.bio.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="font-[family-name:var(--font-plus-jakarta-sans)] text-[15px] font-light leading-[25px] text-[#2a4a40]"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Contact Us (jumps to the contact form) or LinkedIn button */}
          {(member.contactButton || member.linkedin) &&
            (member.contactButton ? (
              <Dialog.Close
                render={<a href="#more" />}
                nativeButton={false}
                className="mt-7 inline-flex items-center gap-3 border border-[#124336] px-[16px] py-[10px] font-[family-name:var(--font-plus-jakarta-sans)] text-[14px] font-medium text-[#124336] transition-colors hover:bg-[#124336] hover:text-white"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Dialog.Close>
            ) : (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 border border-[#124336] px-[16px] py-[10px] font-[family-name:var(--font-plus-jakarta-sans)] text-[14px] font-medium text-[#124336] transition-colors hover:bg-[#124336] hover:text-white"
              >
                Connect on LinkedIn
                <ArrowRight className="h-4 w-4" />
              </a>
            ))}

          {/* Booking button (e.g. Calendly) */}
          {member.schedule && (
            <div className="mt-3">
              <a
                href={member.schedule.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-6 bg-[#124336] px-[16px] py-[12px] font-[family-name:var(--font-plus-jakarta-sans)] text-[14px] font-semibold text-white transition-opacity hover:opacity-85"
              >
                {member.schedule.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {/* Affiliation logo */}
          {member.logo && (
            <div className="mt-6">
              <a
                href={member.logoLink}
                target={member.logoLink ? "_blank" : undefined}
                rel={member.logoLink ? "noopener noreferrer" : undefined}
                className="inline-block transition-opacity hover:opacity-80"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.logo}
                  alt={`${member.name} affiliation logo`}
                  className="w-auto"
                  style={{ height: `${member.logoHeight ?? 38}px` }}
                />
              </a>
            </div>
          )}
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}
