export default function Badge({ children, className = "", tone = "brand" }) {
  const tones = {
    brand: "border-brand/20 bg-brand/10 text-mint",
    teal: "border-teal/20 bg-teal/10 text-teal",
    lime: "border-lime/20 bg-lime/10 text-lime",
    warm: "border-warm/20 bg-warm/10 text-warm",
  };
  return <span className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${tones[tone] || tones.brand} ${className}`}>{children}</span>;
}
