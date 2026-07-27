import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "ink",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "ink" | "paper";
}) {
  const isCenter = align === "center";
  const textColor = tone === "paper" ? "text-paper" : "text-ink";
  const subColor = tone === "paper" ? "text-paper/70" : "text-slate";

  return (
    <div className={isCenter ? "text-center" : "text-left"}>
      {eyebrow && (
        <Reveal>
          <span
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
              tone === "paper" ? "text-gold" : "text-ember"
            }`}
          >
            <span className="h-px w-6 bg-current" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={`font-display mt-4 text-3xl leading-[1.1] sm:text-4xl md:text-5xl ${textColor}`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14}>
          <p
            className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${subColor} ${
              isCenter ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
