interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-5 sm:mb-6 max-w-2xl">
      <p className="text-xs sm:text-sm font-medium text-blue-400 tracking-wide mb-1.5">{eyebrow}</p>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
