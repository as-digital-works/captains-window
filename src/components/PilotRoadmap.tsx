import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { roadmap } from "../data/roadmap";

export function PilotRoadmap() {
  return (
    <section id="roadmap" className="relative py-20 md:py-28 bg-blue-50/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-14">
          <span className="section-label">The Commercial Pilot Training Roadmap</span>
          <h2 className="font-display text-2xl md:text-4xl mt-4 text-navy-900">
            Your Path to the <span className="text-gradient-red">Cockpit</span>
          </h2>
          <p className="mt-4 text-ink-600 text-base md:text-lg">
            Eight stages, from your first medical to your airline type rating.
          </p>
        </Reveal>

        <ol>
          {roadmap.map((stage, i) => (
            <li key={stage.title} className="relative pb-6 last:pb-0">
              {/* Line joining this stage's number to the next one. */}
              {i < roadmap.length - 1 && (
                <span aria-hidden="true" className="absolute left-5 sm:left-8 top-10 sm:top-16 bottom-0 w-0.5 -translate-x-1/2 bg-red-500/25" />
              )}
              <Reveal className="grid grid-cols-[2.5rem_minmax(0,1fr)] sm:grid-cols-[4rem_minmax(0,1fr)] gap-3 sm:gap-6">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-red-500/25 bg-white font-display font-bold text-xs sm:text-lg text-red-600"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="card-light rounded-2xl p-5 sm:p-7">
                  <h3 className="font-display text-lg md:text-xl text-navy-900">{stage.title}</h3>
                  <p className="mt-1 text-sm md:text-base text-ink-600 leading-relaxed">{stage.intro}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {stage.flow.map((step, j) => (
                      <Fragment key={step}>
                        {j > 0 && <ArrowRight size={13} aria-hidden="true" className="shrink-0 text-red-600" />}
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">{step}</span>
                      </Fragment>
                    ))}
                  </div>

                  <ul className="mt-4 list-disc pl-5 space-y-1.5 text-sm text-ink-600 leading-relaxed marker:text-red-600">
                    {stage.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  {stage.note && (
                    <p className="mt-4 border-l-[3px] border-red-600 bg-blue-50 px-4 py-2.5 text-sm text-navy-900">{stage.note}</p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-10">
          <div className="rounded-2xl bg-navy-900 px-6 py-9 text-center">
            <p className="font-display text-lg md:text-2xl text-white">Your journey towards an airline cockpit begins here.</p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              Book a Free Counselling Session <ArrowRight size={16} />
            </Link>
          </div>
          <p className="mt-5 text-center text-xs text-ink-600">
            Indicative roadmap. Some stages can overlap. DGCA requirements change, so confirm the latest rules before you apply.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
