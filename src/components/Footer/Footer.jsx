import { Link } from "@router";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Blog", "/blog"],
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-bg/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8 lg:py-16">
        <div>
          <Link to="/" className="font-mono text-xl font-bold text-text">Muhammad yousaf<span className="text-brand"></span></Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">Full Stack Developer &amp; AI Automation Expert</p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Explore</h2>
          <ul className="mt-4 space-y-3">
            {footerLinks.map(([label, href]) => <li key={href}><Link to={href} className="text-sm text-text/75 transition-colors hover:text-mint">{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Connect</h2>
          <ul className="mt-4 space-y-3">
            <li><a href="https://github.com/Muhammadyousaf54" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-text/75 transition-colors hover:text-mint">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a></li>
            <li><a href="mailto:muhammadyousaf5482@gmail.com" className="text-sm text-text/75 transition-colors hover:text-mint">Email</a></li>
            <li><Link to="/contact" className="text-sm text-text/75 transition-colors hover:text-mint">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted sm:px-6 lg:px-8">© {new Date().getFullYear()} Muhammad Yousaf. All rights reserved.</div>
      </div>
    </footer>
  );
}
