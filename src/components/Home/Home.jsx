import { useState } from "react";
import { BarChart3, Code2, ArrowDown, ArrowRight, Download, TrendingUp, Zap, BriefcaseBusiness, MapPin, MessageCircle, PanelsTopLeft, ChartNoAxesCombined, Bot, Headset, Workflow, Megaphone, Mail, Search, Wallet, UsersRound, Database } from "lucide-react";
import { Link } from "@router";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";
import ProjectCard from "../ProjectCard/ProjectCard";

const services = [
  { id: "web-development", title: "Web Development", detail: "Responsive websites, dashboards, portals, and full stack applications.", Icon: Code2, tone: "brand" },
  { id: "ai-automation", title: "AI Automation & CRM", detail: "AI workflows, CRM automation, lead handling, and business process optimization.", Icon: Zap, tone: "teal" },
  { id: "digital-marketing", title: "Digital Marketing", detail: "SEO, campaign management, reporting dashboards, and growth support.", Icon: TrendingUp, tone: "lime" },
  { id: "data-analysis", title: "Data Analysis", detail: "Business intelligence, analytics dashboards, KPI reporting, and decision-ready insights.", Icon: BarChart3, tone: "warm" },
];

const projects = [
  { title: "Custom CRM Platform", description: "Pipeline management, follow-up reminders, reporting, and user roles.", link: "/contact?service=Web+Development&project=Custom+CRM+Platform", Icon: BriefcaseBusiness, service: "web-development" },
  { title: "Logistics App with Real-Time GPS", description: "Dispatch workflows with GPS tracking, shipment updates, and operations dashboards.", link: "/contact?service=Web+Development&project=Logistics+App+with+GPS", Icon: MapPin, service: "web-development" },
  { title: "WhatsApp Customer System", description: "Support, lead capture, follow-up automation, and customer engagement workflows.", link: "/contact?service=Web+Development&project=WhatsApp+Customer+System", Icon: MessageCircle, service: "web-development" },
  { title: "Business Portfolio Platform", description: "Responsive portfolio platform with services, admin features, and content sections.", link: "/contact?service=Web+Development&project=Business+Portfolio+Platform", Icon: PanelsTopLeft, service: "web-development" },
  { title: "Analytics Admin Dashboard", description: "Charts, KPIs, reporting filters, and business monitoring tools.", link: "/contact?service=Web+Development&project=Analytics+Admin+Dashboard", Icon: ChartNoAxesCombined, service: "web-development" },
  { title: "AI CRM Automation", description: "Lead routing, follow-up automations, status tracking, and customer lifecycle workflows.", link: "/contact?service=AI+Automation&project=AI+CRM+Automation", Icon: Bot, service: "ai-automation" },
  { title: "WhatsApp Lead Automation", description: "Qualification, auto-replies, team assignment, and inquiry management.", link: "/contact?service=AI+Automation&project=WhatsApp+Lead+Automation", Icon: MessageCircle, service: "ai-automation" },
  { title: "Intelligent Support Assistant", description: "AI-assisted customer question handling, classification, and response workflows.", link: "/contact?service=AI+Automation&project=Intelligent+Support+Assistant", Icon: Headset, service: "ai-automation" },
  { title: "Workflow Automation Suite", description: "Forms, CRM, notifications, and approvals connected across business workflows.", link: "/contact?service=AI+Automation&project=Workflow+Automation+Suite", Icon: Workflow, service: "ai-automation" },
  { title: "Social Media Campaign Manager", description: "Campaign planning, scheduling, and reporting support across channels.", link: "/contact?service=Digital+Marketing&project=Social+Media+Campaign+Manager", Icon: Megaphone, service: "digital-marketing" },
  { title: "Email Marketing Automation", description: "Automated email journeys, segmentation, and nurture flows.", link: "/contact?service=Digital+Marketing&project=Email+Marketing+Automation", Icon: Mail, service: "digital-marketing" },
  { title: "SEO Analytics Dashboard", description: "Rankings, technical fixes, performance analysis, and content opportunities.", link: "/contact?service=Digital+Marketing&project=SEO+Analytics+Dashboard", Icon: Search, service: "digital-marketing" },
  { title: "Performance Marketing Reports", description: "Traffic, conversions, ad spend, cost per lead, and campaign reporting.", link: "/contact?service=Digital+Marketing&project=Performance+Marketing+Reports", Icon: TrendingUp, service: "digital-marketing" },
  { title: "Sales Analytics Platform", description: "Sales dashboards with trend analysis, performance monitoring, and revenue reporting.", link: "/contact?service=Data+Analysis&project=Sales+Analytics+Platform", Icon: ChartNoAxesCombined, service: "data-analysis" },
  { title: "Financial Dashboard", description: "Financial dashboard for expenses, revenue, budgeting, and key business metrics.", link: "/contact?service=Data+Analysis&project=Financial+Dashboard", Icon: Wallet, service: "data-analysis" },
  { title: "Customer Behavior Analytics", description: "Behavior analysis, segmentation, and retention insights for product and marketing decisions.", link: "/contact?service=Data+Analysis&project=Customer+Behavior+Analytics", Icon: UsersRound, service: "data-analysis" },
  { title: "Business Intelligence Platform", description: "Interactive reporting with dashboard filters, KPI visibility, and executive summaries.", link: "/contact?service=Data+Analysis&project=Business+Intelligence+Platform", Icon: Database, service: "data-analysis" },
];

const pricing = [
  { name: "Starter", price: "500", description: "Ideal for landing pages and small business websites.", features: ["Responsive design", "Up to 5 core pages", "Contact form setup", "Basic deployment support"], plan: "Starter" },
  { name: "Growth", price: "1200", description: "Best for CRM systems, portals, and integrated workflows.", features: ["Advanced responsive UI", "CRM or admin dashboard", "API integrations", "Priority support"], plan: "Growth", featured: true },
  { name: "Scale", price: "2500", description: "For custom products, automation systems, and long-term support.", features: ["Full custom development", "AI and WhatsApp automation", "Real-time reporting systems", "Ongoing optimization support"], plan: "Scale" },
];

const technologies = ["MongoDB", "Express", "React", "Node", "Next.js", "TypeScript", "Python", "Django", "FastAPI", "PHP", "Laravel", "Vue"];

function ServiceStack() {
  return (
    <section id="services" className="relative mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brand">What I do</p>
        <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">Services built around your goals</h2>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">From a clear first release to connected systems, choose the area that fits your next step.</p>
      </div>
      <div className="stacking-cards-list">
        {services.map(({ id, title, detail, Icon, tone }, index) => (
          <Reveal3D key={id} stacked index={index}>
            <Link to={`/service/${id}`} className="group block">
              <GlassCard className="p-5 transition duration-300 group-hover:border-brand/40 group-hover:bg-surface-2/90 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className={`rounded-xl border p-3 ${tone === "teal" ? "border-teal/20 bg-teal/10 text-teal" : tone === "lime" ? "border-lime/20 bg-lime/10 text-lime" : tone === "warm" ? "border-warm/20 bg-warm/10 text-warm" : "border-brand/20 bg-brand/10 text-mint"}`}><Icon size={22} aria-hidden="true" /></span>
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-text">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-mint">Explore service <ArrowRight size={14} aria-hidden="true" /></span>
              </GlassCard>
            </Link>
          </Reveal3D>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted"><ArrowDown size={13} aria-hidden="true" /> Scroll to explore services</p>
    </section>
  );
}

export default function Home() {
  const [selectedService, setSelectedService] = useState(services[0].id);
  const selectedProjects = projects.filter((project) => project.service === selectedService);
  return (
    <main className="relative z-10 w-full overflow-x-clip bg-transparent text-text">
      <section className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl scroll-mt-20 items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="relative z-10 grid w-full items-center gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="order-2 text-center lg:order-1 lg:max-w-3xl lg:text-left">
            <Badge className="mb-5">Available for select projects</Badge>
            <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl">
              I build digital systems that <span className="bg-gradient-to-r from-brand via-mint to-teal bg-clip-text text-transparent">move work forward.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base lg:mx-0 lg:text-lg">
              I&apos;m Muhammad Yousaf, a Full Stack Developer and AI Automation Expert. I build scalable web applications, CRM systems, dashboards, and business workflows.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button href="https://wa.me/923336005482">Let&apos;s talk <ArrowRight size={16} aria-hidden="true" /></Button>
              <Button href="/Muhammad_Yousaf_Resume.pdf" variant="ghost" download="Muhammad_Yousaf_Resume.pdf"><Download size={16} aria-hidden="true" /> Download resume</Button>
            </div>
            <div className="mt-9 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 text-left sm:max-w-xl sm:gap-5">
              {[[services.length, "service areas"], [projects.length, "project outlines"], [pricing.length, "pricing tiers"]].map(([value, label]) => (
                <div key={label}><p className="font-mono text-2xl font-semibold text-mint sm:text-3xl">{value}</p><p className="mt-1 text-[10px] text-muted sm:text-xs">{label}</p></div>
              ))}
            </div>
          </div>
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative block h-44 w-44 sm:h-56 sm:w-56 lg:h-[28rem] lg:w-[28rem]">
              <div className="absolute -inset-3 rounded-[2rem] bg-brand/15 blur-2xl" />
              <img src="/images/yousaf.jpeg" alt="Muhammad Yousaf" className="relative h-full w-full rounded-[2rem] border border-brand/30 object-cover shadow-[0_0_50px_rgba(61,220,151,.18)]" />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[.18em] text-muted lg:flex"><span className="h-8 w-px bg-gradient-to-b from-brand to-transparent" /> Scroll to explore</div>
      </section>

      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-surface/50 py-4" aria-label="Technology stack">
        <div className="tech-marquee flex w-max items-center gap-8 sm:gap-12" aria-hidden="true">
          {[...technologies, ...technologies].map((technology, index) => <span key={`${technology}-${index}`} className="whitespace-nowrap font-mono text-xs text-muted sm:text-sm">{technology}<span className="ml-8 text-brand/70 sm:ml-12">/</span></span>)}
        </div>
      </div>

      <ServiceStack />

      <Section id="projects" eyebrow="Selected work" title="Project concepts, shaped for real workflows" description="Explore examples across development, automation, marketing, and analytics. Each project links to a prefilled inquiry." className="z-20">
        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by service">
          {services.map((service) => <button key={service.id} type="button" role="tab" aria-selected={selectedService === service.id} onClick={() => setSelectedService(service.id)} className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${selectedService === service.id ? "border-brand/40 bg-brand/10 text-mint" : "border-white/10 text-muted hover:border-white/20 hover:text-text"}`}>{service.title}</button>)}
        </div>
        <div className="stacking-cards-list">
          {selectedProjects.slice(0, 6).map((project, index) => <ProjectCard key={project.title} title={project.title} description={project.description} link={project.link} image={project.image} Icon={project.Icon} index={index} stacked />)}
        </div>
      </Section>

      <Section id="pricing" eyebrow="Engagement" title="A clear place to start" description="These existing monthly tiers outline the kinds of work each engagement can include.">
        <div className="grid gap-4 lg:grid-cols-3">
          {pricing.map((plan, index) => (
            <Reveal3D key={plan.name} index={index}>
              <GlassCard className={`relative flex h-full flex-col p-6 sm:p-8 ${plan.featured ? "border-brand/40 bg-surface-2/90 shadow-[0_0_36px_rgba(61,220,151,.08)]" : ""}`}>
                {plan.featured && <Badge className="mb-5 self-start">Most popular</Badge>}
                <h3 className="text-2xl font-semibold text-text">{plan.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{plan.description}</p>
                <p className="mt-6"><span className="text-4xl font-semibold tracking-tight text-mint">${plan.price}</span><span className="ml-2 text-sm text-muted">/ month</span></p>
                <ul className="my-7 flex-1 space-y-3 text-sm text-text/80">{plan.features.map((feature) => <li key={feature} className="flex gap-3"><span className="text-brand">+</span>{feature}</li>)}</ul>
                <Button href={`/contact?service=Service+Plan&plan=${plan.plan}&price=${plan.price}`} variant={plan.featured ? "primary" : "ghost"} className="w-full">Choose {plan.name}</Button>
              </GlassCard>
            </Reveal3D>
          ))}
        </div>
      </Section>

      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <GlassCard className="flex flex-col items-start justify-between gap-6 overflow-hidden border-brand/20 bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,151,.13),transparent_50%)] p-6 sm:p-10 md:flex-row md:items-center">
          <div><p className="mb-3 font-mono text-[11px] uppercase tracking-[.2em] text-brand">Have a project in mind?</p><h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-text sm:text-4xl">Let&apos;s make your next system simpler.</h2></div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-bg transition hover:bg-mint">Start a conversation <ArrowRight size={16} aria-hidden="true" /></Link>
        </GlassCard>
      </section>
    </main>
  );
}
