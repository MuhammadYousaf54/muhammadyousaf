export default function GlassCard({ as: Element = "div", children, className = "", ...props }) {
  return <Element className={`rounded-2xl border border-white/10 bg-surface/75 shadow-[0_16px_56px_rgba(0,0,0,.2)] backdrop-blur-xl ${className}`} {...props}>{children}</Element>;
}
