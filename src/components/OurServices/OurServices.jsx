import { BarChart3, Code2, TrendingUp, Zap, ArrowRight } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";

const services = [
  { id: "web-development", Icon: Code2, title: "Web Development & Hosting", description: "Scalable, responsive websites and web applications from design to deployment.", pricing: { starter: 500, growth: 1200, scale: 2500 }, tone: "brand" },
  { id: "ai-automation", Icon: Zap, title: "AI Automation & CRM Integration", description: "AI-powered workflows, CRM automation, and operational efficiency systems.", pricing: { starter: 800, growth: 1800, scale: 3500 }, tone: "teal" },
  { id: "digital-marketing", Icon: TrendingUp, title: "Digital Marketing", description: "Campaign strategy, SEO, social media growth, and reporting support.", pricing: { starter: 600, growth: 1500, scale: 3000 }, tone: "lime" },
  { id: "data-analysis", Icon: BarChart3, title: "Data Analysis", description: "Actionable analytics, dashboards, visualizations, and business intelligence.", pricing: { starter: 700, growth: 1600, scale: 2800 }, tone: "warm" },
];

const plans = [
  { name: "Starter", features: ["Core service delivery", "Email support", "Responsive setup", "Fast launch"] },
  { name: "Growth", popular: true, features: ["Full service scope", "Priority support", "CRM and dashboard features", "Growth-focused delivery"] },
  { name: "Scale", features: ["End-to-end execution", "24/7 support", "Custom architecture", "Long-term optimization"] },
];

export default function OurServices() {
  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section eyebrow="Services" title="Complete solutions for modern businesses" description="Practical digital work, designed to support teams from first release to connected systems." className="pt-14 sm:pt-20">
        <div className="stacking-cards-list">
          {services.map(({ id, Icon, title, description, tone }, index) => (
            <Reveal3D key={id} stacked index={index}>
              <GlassCard as="a" href={`/service/${id}`} className="group block h-full p-5 transition duration-300 hover:border-brand/35 hover:bg-surface-2/80 sm:p-6">
                <div className={`mb-5 inline-flex rounded-xl border p-3 ${tone === "teal" ? "border-teal/20 bg-teal/10 text-teal" : tone === "lime" ? "border-lime/20 bg-lime/10 text-lime" : tone === "warm" ? "border-warm/20 bg-warm/10 text-warm" : "border-brand/20 bg-brand/10 text-mint"}`}><Icon size={24} aria-hidden="true" /></div>
                <h2 className="text-lg font-semibold leading-snug text-text group-hover:text-mint">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-brand">Explore <ArrowRight size={13} aria-hidden="true" /></span>
              </GlassCard>
            </Reveal3D>
          ))}
        </div>
      </Section>

      <Section eyebrow="Service pricing" title="Options across each service" description="Monthly starting prices currently listed for each service area. Final scope can be discussed before work begins." className="pt-2">
        <div className="stacking-cards-list">
          {services.map((service, index) => (
            <Reveal3D key={service.id} stacked index={index}>
              <GlassCard className="h-full p-5 sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-4"><h3 className="text-base font-semibold text-text sm:text-lg">{service.title}</h3><Badge tone={service.tone}>{service.id.replaceAll("-", " ")}</Badge></div>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(service.pricing).map(([name, price]) => <div key={name} className={`rounded-xl border p-3 text-center ${name === "growth" ? "border-brand/25 bg-brand/5" : "border-white/10 bg-bg/50"}`}><p className="font-mono text-[10px] uppercase tracking-wider text-muted">{name}</p><p className="mt-1 text-lg font-semibold text-text sm:text-xl">${price}</p><p className="text-[10px] text-muted">/ month</p></div>)}
                </div>
              </GlassCard>
            </Reveal3D>
          ))}
        </div>
      </Section>

      <Section eyebrow="Engagement levels" title="Choose how to get started" className="pt-2">
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal3D key={plan.name} index={index}>
              <GlassCard className={`flex h-full flex-col p-6 sm:p-8 ${plan.popular ? "border-brand/40 bg-surface-2/80" : ""}`}>
                {plan.popular && <Badge className="mb-5 self-start">Most popular</Badge>}
                <h3 className="text-2xl font-semibold text-text">{plan.name} plan</h3>
                <ul className="my-7 flex-1 space-y-3 text-sm text-muted">{plan.features.map((feature) => <li key={feature} className="flex gap-3"><span className="text-brand">+</span>{feature}</li>)}</ul>
                <Button to="/contact" variant={plan.popular ? "primary" : "ghost"} className="w-full">Discuss {plan.name}</Button>
              </GlassCard>
            </Reveal3D>
          ))}
        </div>
      </Section>
    </main>
  );
}
