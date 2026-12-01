export default function Section({ id, eyebrow, title, description, className = "", children, as: Element = "section" }) {
  return (
    <Element id={id} className={`relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 ${className}`}>
      {(eyebrow || title || description) && (
        <div className="mb-10 max-w-2xl sm:mb-12">
          {eyebrow && <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brand">{eyebrow}</p>}
          {title && <h2 className="text-balance text-3xl font-semibold tracking-tight text-text sm:text-4xl">{title}</h2>}
          {description && <p className="mt-4 text-base leading-7 text-muted">{description}</p>}
        </div>
      )}
      {children}
    </Element>
  );
}
