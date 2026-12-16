import { experience } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const Experience = () => (
  <section id="experience" className="border-t border-muted py-12 sm:py-16 md:py-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader title="Experience" number="04" />

      <ol className="max-w-4xl">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.org}`}
            className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 py-5 border-b border-black/10 last:border-b-0"
          >
            <p className="text-lg sm:text-xl">
              <span className="font-semibold">{item.role}</span>
              {item.org && (
                <span className="text-primary-dark">, {item.org}</span>
              )}
            </p>
            {(item.period || item.location) && (
              <p className="text-secondary text-sm sm:text-base sm:text-right sm:whitespace-nowrap">
                {[item.period, item.location].filter(Boolean).join(" · ")}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
