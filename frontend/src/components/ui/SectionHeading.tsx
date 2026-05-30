interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

const SectionHeading = ({ eyebrow, title, subtitle, align = "center" }: Props) => (
  <div className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : "text-left"}`}>
    {eyebrow && (
      <div
        className={`flex items-center gap-2 sm:gap-3 mb-3 md:mb-4 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-6 sm:w-8 bg-clay-400" />
        <p className="text-clay-500 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-xs font-medium">
          {eyebrow}
        </p>
        <span className="h-px w-6 sm:w-8 bg-clay-400" />
      </div>
    )}
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ink-900 leading-[1.05] text-balance">
      {title}
    </h2>
    {subtitle && (
      <p
        className={`mt-3 md:mt-5 text-ink-500 leading-relaxed max-w-2xl text-sm sm:text-base md:text-lg ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionHeading;
