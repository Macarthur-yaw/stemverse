import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

/** Numbered steps (01–04) in a row, with arrows between them on large screens. */
export function NumberedSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className={`grid gap-8 sm:grid-cols-2 lg:gap-6 ${steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 90} className="group relative">
          <div className="flex items-center gap-3">
            <span className="text-5xl font-black tracking-tighter text-[#C9D6FB] transition-colors duration-500 group-hover:text-brand">
              0{i + 1}
            </span>
            {i < steps.length - 1 && <ArrowRight className="hidden size-5 text-line lg:ml-auto lg:block" aria-hidden />}
          </div>
          <h3 className="mt-3 text-lg text-navy">{step.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
