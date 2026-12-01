import { Link } from "@router";

const styles = {
  primary: "border border-brand bg-brand text-bg hover:border-mint hover:bg-mint",
  ghost: "border border-white/15 bg-white/[0.03] text-text hover:border-brand/50 hover:bg-brand/10",
};

export default function Button({ children, href, to, variant = "primary", className = "", type = "button", ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${styles[variant] || styles.primary} ${className}`;
  if (to || href) {
    const destination = to || href;
    return destination.startsWith("/") ? <Link to={destination} className={classes} {...props}>{children}</Link> : <a href={destination} className={classes} {...props}>{children}</a>;
  }
  return <button type={type} className={classes} {...props}>{children}</button>;
}
