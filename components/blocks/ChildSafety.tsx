import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { safety } from "@/content/site";

/** Child-safety commitments (Home and About). */
export function ChildSafety({ id }: { id?: string }) {
  return (
    <Reveal className="grid gap-8 rounded-none border border-card-line bg-card p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div id={id} className="scroll-mt-28">
        <Eyebrow>{safety.eyebrow}</Eyebrow>
        <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">{safety.title}</h2>
      </div>
      <ul className="divide-y divide-line self-center">
        {safety.points.map((point) => (
          <li key={point} className="py-3.5 text-[0.95rem] leading-relaxed text-body first:pt-0 last:pb-0">
            {point}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
