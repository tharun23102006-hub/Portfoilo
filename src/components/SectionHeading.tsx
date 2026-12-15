interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12 max-w-2xl">
      <p className="text-sm font-medium text-blue-400 tracking-wide mb-2">{eyebrow}</p>
      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-400 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
