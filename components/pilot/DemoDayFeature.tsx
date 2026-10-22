import { Clock, Hand, Lightbulb, MessageSquareText, Presentation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OrbitMotif } from "@/components/illustrations/OrbitMotif";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { pilot } from "@/content/pilot";

const stationIcons = [Presentation, Lightbulb, MessageSquareText, Hand];

/** Full Demo Day section on the pilot page (navy, orbit motif, photo slot). */
export function DemoDayFeature() {
  const { demoDay } = pilot;
  return (
    <section id="demo-day" aria-labelledby="demo-title" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <OrbitMotif className="pointer-events-none absolute -bottom-40 -right-32 w-[520px] opacity-50 sm:w-[640px]" planet="#1A2F7A" />
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-brand/30 blur-3xl" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sun">{demoDay.eyebrow}</p>
            <h2 id="demo-title" className="mt-3 text-4xl leading-[1.05] text-white sm:text-5xl">
              Parents don&apos;t just watch. <span className="text-sun">They try everything.</span>
            </h2>
            <span aria-hidden className="mt-5 block h-1.5 w-12 rounded-full bg-sun" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{demoDay.text}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white">
              <Clock className="size-4 text-sun" aria-hidden />
              {demoDay.meta}
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {demoDay.stations.map((station, i) => {
              const Icon = stationIcons[i % stationIcons.length];
              return (
                <Reveal
                  as="li"
                  key={station.title}
                  delay={i * 90}
                  className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-sun/50 hover:bg-white/[0.07]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-sun text-navy">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="text-xs font-bold text-white/50">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-base text-white">{station.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{station.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={150} className="relative">
          <div className="absolute -inset-3 rotate-2 rounded-[22px] bg-sun" aria-hidden />
          <PhotoSlot src={demoDay.photo} alt={demoDay.photoAlt} className="relative rounded-[var(--radius-card)] border-[5px] border-white" />
        </Reveal>
      </Container>
    </section>
  );
}
