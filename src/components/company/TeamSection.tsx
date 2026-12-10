import { TeamGrid } from "./TeamGrid";

export function TeamSection() {
  return (
    <section id="team" className="w-full bg-[#124336] py-[100px]">
      <div className="mx-auto mb-[48px] max-w-[1100px] px-[30px]">
        <h3 className="text-center font-sans text-[40px] font-bold leading-[1.1] tracking-[-1px] text-white xl:text-[54px]">
          Meet the Team
        </h3>
      </div>

      <TeamGrid />
    </section>
  );
}
