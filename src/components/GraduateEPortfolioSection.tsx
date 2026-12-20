import Image from "next/image";
import { ExternalLink, Lock } from "lucide-react";
import {
  eportfolioGroups,
  eportfolioIntro,
  eportfolioItems,
  type EPortfolioButton,
  type EPortfolioItem,
} from "../data/eportfolio";

// Subtle editorial header tones drawn directly from the portfolio palette
const cardHeaderTones: Record<string, string> = {
  "01": "bg-dark-accent",
  "02": "bg-[#283618]",
  "03": "bg-dark-bg",
  "04": "bg-[#3f4238]",
  "05": "bg-emerald-950",
  "06": "bg-[#3f4238]",
  "07": "bg-emerald-950",
};

function CardHeader({ item, isWide = false }: { item: EPortfolioItem; isWide?: boolean }) {
  const tone = cardHeaderTones[item.number] ?? "bg-dark-accent";
  const primaryLink = item.buttons?.find((btn) => btn.url)?.url;

  const isWrappedLink = Boolean(primaryLink && item.buttons?.length === 1);

  const content = (
    <div
      className={`relative overflow-hidden ${tone} ${
        isWide
          ? "min-h-[190px] sm:min-h-[210px] lg:min-h-full w-full h-full"
          : "min-h-[175px] sm:min-h-[195px] w-full"
      } ${!isWrappedLink && isWide ? "lg:w-[36%] lg:flex-shrink-0" : ""} flex items-center justify-center p-6 sm:p-8`}
    >
      {item.coverImage ? (
        <>
          <Image
            src={item.coverImage}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/75 transition-colors duration-300" />
        </>
      ) : (
        <>
          {/* Subtle decorative number echoing ExperienceSection */}
          <span
            aria-hidden="true"
            className="absolute -bottom-6 -right-2 font-display text-[7.5rem] sm:text-[9rem] leading-none text-light-text/[0.06] select-none pointer-events-none"
          >
            {item.number}
          </span>
          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-colors duration-300" />
        </>
      )}

      {/* Top-right indicator echoing My Work cards */}
      {primaryLink ? (
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-full bg-light-text/20 backdrop-blur-sm flex items-center justify-center">
            <ExternalLink className="w-4 h-4 text-white" />
          </div>
        </div>
      ) : !item.buttons || item.buttons.length === 0 ? (
        <div className="absolute top-3 right-3">
          <div
            className="w-8 h-8 rounded-full bg-light-text/15 backdrop-blur-sm flex items-center justify-center"
            title="Confidential under client agreement"
          >
            <Lock className="w-3.5 h-3.5 text-light-text/80" />
          </div>
        </div>
      ) : null}

      <div className="relative z-10 text-center space-y-2.5 max-w-md">
        {item.label && (
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-widest text-light-text/75 leading-snug">
            {item.label}
          </p>
        )}
        <h4 className="text-white text-lg sm:text-xl font-semibold leading-snug drop-shadow-lg transition-transform duration-300 group-hover:scale-[1.02]">
          {item.title}
        </h4>
        {item.subtitle && (
          <p className="text-xs sm:text-sm text-light-text/80 leading-relaxed">
            {item.subtitle}
          </p>
        )}
      </div>
    </div>
  );

  if (isWrappedLink && primaryLink) {
    return (
      <a
        href={primaryLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.title} — ${item.buttons![0].label}`}
        className={isWide ? "block lg:flex lg:w-[36%] lg:flex-shrink-0" : "block"}
      >
        {content}
      </a>
    );
  }

  return content;
}

function ActionButton({ button }: { button: EPortfolioButton }) {
  if (button.url) {
    return (
      <a
        href={button.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-accent-1 text-light-text hover:bg-dark-accent transition-colors duration-200"
      >
        <span>{button.label}</span>
        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
      </a>
    );
  }

  return (
    <span
      aria-disabled="true"
      title="PDF link coming soon"
      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border border-accent-1/40 text-dark-text/60 bg-primary-bg/50 cursor-not-allowed select-none"
    >
      <span>{button.label}</span>
      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
    </span>
  );
}

function EPortfolioCard({ item, isWide = false }: { item: EPortfolioItem; isWide?: boolean }) {
  const hasButtons = Boolean(item.buttons && item.buttons.length > 0);

  return (
    <article
      className={`group flex ${
        isWide ? "flex-col lg:flex-row" : "flex-col"
      } h-full bg-secondary-bg/45 border border-light-border/70 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden`}
    >
      <CardHeader item={item} isWide={isWide} />

      <div className="flex flex-col flex-1 p-5 sm:p-6 lg:p-7 gap-4">
        {/* Tag row for standard cards */}
        {item.tag && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-dark-text text-xs px-2.5 py-0.5 border border-dashed border-dark-text font-medium">
              {item.tag}
            </span>
          </div>
        )}

        {/* Intro paragraph */}
        <p className="text-sm sm:text-[15px] text-dark-text leading-relaxed">
          {item.intro}
        </p>

        {/* Vertical two-dot timeline for concentration cards */}
        {item.variant === "timeline" && item.timeline && item.timeline.length > 0 && (
          <div className="relative pl-6 space-y-5 pt-1">
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-2.5 bottom-2.5 w-px bg-accent-1/50"
            />
            {item.timeline.map((step) => (
              <div key={`${step.term}-${step.course}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-accent-1 border-2 border-primary-bg ring-1 ring-accent-1/40"
                />
                <p className="text-xs sm:text-sm font-semibold text-dark-accent tracking-wide">
                  {step.term} · {step.course}
                </p>
                <p className="mt-1 text-sm text-dark-text/90 leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Key insight for timeline cards */}
        {item.keyInsight && (
          <p className="text-sm text-dark-text leading-relaxed border-l-2 border-accent-1 pl-3.5 py-0.5">
            <span className="font-semibold text-dark-accent">Key insight: </span>
            {item.keyInsight}
          </p>
        )}

        {/* My part contribution line */}
        {item.myPart && (
          <p className="text-sm text-dark-text leading-relaxed pt-2 border-t border-light-border/60">
            <span className="font-semibold text-dark-accent">My part: </span>
            {item.myPart}
          </p>
        )}

        {/* Confidentiality / gray note */}
        {item.note && (
          <p className="text-xs sm:text-sm text-dark-accent/65 italic mt-auto pt-1">
            {item.note}
          </p>
        )}

        {/* PDF action buttons */}
        {hasButtons && (
          <div className="flex flex-wrap gap-3 mt-auto pt-2">
            {item.buttons!.map((button) => (
              <ActionButton key={button.label} button={button} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function GraduateEPortfolioSection() {
  return (
    <section
      id="eportfolio"
      className="py-20 mx-auto max-w-6xl px-6 scroll-mt-8"
    >
      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-4 sm:mb-6 text-dark-accent tracking-wider uppercase">
          {eportfolioIntro.heading}
        </h2>
        <p className="text-base sm:text-lg text-dark-text/90 leading-relaxed max-w-3xl">
          {eportfolioIntro.description}
        </p>
      </div>

      {/* Grouped Cards */}
      <div className="space-y-14 sm:space-y-16">
        {eportfolioGroups.map((group) => {
          const items = eportfolioItems.filter((item) => item.group === group.id);
          const isReflection = group.id === "reflection";

          return (
            <div key={group.id}>
              <h3 className="text-dark-text text-xs sm:text-sm font-bold mb-6 sm:mb-8 tracking-wider uppercase border-b border-light-border pb-3">
                {group.heading}
              </h3>

              {isReflection ? (
                <div className="space-y-6 lg:space-y-8">
                  {items.map((item) => (
                    <EPortfolioCard key={item.id} item={item} isWide />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {items.map((item) => (
                    <EPortfolioCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
