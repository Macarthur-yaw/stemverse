import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { iconFor } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { subjects } from "@/content/teach";

/** Six subject cards linking to their section on the What We Teach page. */
export function SubjectCards() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-none border border-card-line bg-card-line sm:grid-cols-2 lg:grid-cols-3 [&>li]:bg-card">
      {subjects.map((s, i) => {
        const Icon = iconFor(s.icon);
        return (
          <Reveal as="li" key={s.id} delay={(i % 3) * 70}>
            <Link href={`/what-we-teach#${s.id}`} className="group flex h-full flex-col p-7 transition-colors duration-200 hover:bg-white sm:p-8">
              <div className="flex items-start justify-between">
                <span className="flex size-10 items-center justify-center rounded-none bg-brand text-white">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <ArrowUpRight
                  className="size-5 text-muted transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy"
                  aria-hidden
                />
              </div>
              <h3 className="mt-10 text-2xl">{s.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{s.summary}</p>
              <p className="mt-auto pt-6 text-xs font-medium text-muted">{s.ages}</p>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
