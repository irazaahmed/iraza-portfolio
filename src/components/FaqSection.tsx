import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/**
 * Visible FAQ on the homepage, answer-first, so visitors and AI engines
 * get the same factual answers. The full list with FAQPage structured
 * data lives on /faq.
 */
export default function FaqSection() {
  const shown = faqs.slice(0, 6);

  return (
    <section id="faq" className="relative mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <SectionHeading eyebrow="Questions" title="About Ahmed Raza" />

      <div className="space-y-5">
        {shown.map((f, i) => (
          <Reveal key={f.question} delay={(i % 3) * 0.06}>
            <article className="rounded-2xl border border-border bg-bg-soft/60 p-6 transition-colors [@media(hover:hover)]:hover:border-copper/40">
              <h3 className="text-lg font-semibold text-fg">{f.question}</h3>
              <p className="mt-3 leading-relaxed text-muted">{f.answer}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <Link
          href="/faq"
          className="group inline-flex items-center justify-center gap-2 rounded-full border border-copper/60 px-7 py-3 text-sm font-semibold text-copper transition-all hover:border-copper hover:bg-copper/10"
        >
          Read all questions about Ahmed Raza
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </section>
  );
}
