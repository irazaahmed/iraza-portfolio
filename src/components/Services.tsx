import { Bot, MapPin, Sparkles, Check } from "lucide-react";
import { services } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const icons = [Bot, MapPin, Sparkles] as const;

/**
 * Services section: the three offers behind the Ahmed Raza (irazaahmed)
 * identity, Agentic AI development, SEO and Local SEO, and AEO and GEO.
 */
export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <SectionHeading eyebrow="What Ahmed Raza Offers" title="Services" />
      <p className="mx-auto -mt-6 mb-12 max-w-2xl text-center text-muted">
        Ahmed Raza (irazaahmed) helps businesses build with AI and get found
        on Google and in AI answers, through Cybrum Solutions.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={service.title} delay={i * 0.1} className="h-full">
              <TiltCard className="flex h-full flex-col rounded-2xl border border-border bg-bg-soft/60 p-6 hover:border-copper/50 hover:glow-copper">
                <span className="mb-4 inline-flex w-fit rounded-lg bg-copper/10 p-3 text-copper">
                  <Icon size={24} />
                </span>
                <h3 className="text-lg font-semibold text-fg">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-fg/90">
                      <Check size={16} className="mt-0.5 shrink-0 text-copper" />
                      {point}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
