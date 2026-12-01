import { useNavigate, useParams } from "@router";
import { BarChart3, Code2, Mail, MessageCircle, Phone, TrendingUp, Zap } from "lucide-react";
import ProjectCard from "../ProjectCard/ProjectCard";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";

const serviceData = {
  "web-development": {
    title: "Web Development & Hosting", Icon: Code2, tone: "brand",
    description: "Build scalable, responsive websites and web applications with modern technologies. From business websites to CRM platforms and dashboards, everything is designed to work smoothly across mobile, tablet, and desktop.",
    techStack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Vite", "HTML5", "CSS3", "JavaScript", "TypeScript", "Webpack"],
    projects: [
      { title: "Custom CRM Platform", description: "Fully functional CRM with lead tracking, pipeline stages, reminders, reporting, and team permissions.", link: "/contact?service=Web+Development&project=Custom+CRM+Platform", icon: "CRM" },
      { title: "Logistics App with Real-Time GPS", description: "Logistics system with shipment updates, dispatch management, and real-time GPS tracking.", link: "/contact?service=Web+Development&project=Logistics+App+with+GPS", icon: "GPS" },
      { title: "WhatsApp Customer System", description: "Customer communication workflow with WhatsApp support, automation, and lead handling.", link: "/contact?service=Web+Development&project=WhatsApp+Customer+System", icon: "WA" },
    ], pricing: { starter: 500, growth: 1200, scale: 2500 },
  },
  "ai-automation": {
    title: "AI Automation & CRM Integration", Icon: Zap, tone: "teal",
    description: "Streamline operations with AI-powered automation, CRM integration, lead handling, and support systems that reduce manual work and improve customer response speed.",
    techStack: ["Python", "OpenAI API", "HubSpot", "Zapier", "Make.com", "Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "Webhooks", "Automation Flows"],
    projects: [
      { title: "AI CRM Automation", description: "Lead routing, follow-up triggers, task creation, and CRM lifecycle automation.", link: "/contact?service=AI+Automation&project=AI+CRM+Automation", icon: "AI" },
      { title: "WhatsApp Lead Automation", description: "WhatsApp auto-replies, qualification flows, and CRM sync for sales inquiries.", link: "/contact?service=AI+Automation&project=WhatsApp+Lead+Automation", icon: "BOT" },
      { title: "Workflow Automation Suite", description: "Business process automation using APIs, triggers, approvals, and reporting.", link: "/contact?service=AI+Automation&project=Workflow+Automation+Suite", icon: "API" },
    ], pricing: { starter: 800, growth: 1800, scale: 3500 },
  },
  "digital-marketing": {
    title: "Digital Marketing", Icon: TrendingUp, tone: "lime",
    description: "Boost online visibility with SEO, campaign planning, content support, reporting dashboards, and growth strategies focused on measurable results.",
    techStack: ["Google Analytics", "Google Ads", "Meta Ads", "SEO Tools", "Mailchimp", "Content Strategy", "Social Media", "A/B Testing", "Reporting Dashboards", "Performance Tracking"],
    projects: [
      { title: "Social Media Campaign Manager", description: "Campaign planning and scheduling support across multiple channels.", link: "/contact?service=Digital+Marketing&project=Social+Media+Campaign+Manager", icon: "SM" },
      { title: "Email Marketing Automation", description: "Automated campaign flows, segmentation, and nurture sequences.", link: "/contact?service=Digital+Marketing&project=Email+Marketing+Automation", icon: "EM" },
      { title: "SEO Analytics Dashboard", description: "Keyword tracking, performance reporting, and optimization insights.", link: "/contact?service=Digital+Marketing&project=SEO+Analytics+Dashboard", icon: "SEO" },
    ], pricing: { starter: 600, growth: 1500, scale: 3000 },
  },
  "data-analysis": {
    title: "Data Analysis", Icon: BarChart3, tone: "warm",
    description: "Turn raw data into decisions with clean dashboards, KPI tracking, reporting, forecasting support, and business intelligence systems.",
    techStack: ["Python", "Pandas", "NumPy", "Power BI", "Tableau", "SQL", "Excel", "Scikit-learn", "Jupyter", "Google Sheets", "Reporting", "Dashboards"],
    projects: [
      { title: "Sales Analytics Platform", description: "Sales performance tracking, forecasting, and operational insight reporting.", link: "/contact?service=Data+Analysis&project=Sales+Analytics+Platform", icon: "SQL" },
      { title: "Financial Dashboard", description: "Revenue, expenses, cash flow, and business metric visualization.", link: "/contact?service=Data+Analysis&project=Financial+Dashboard", icon: "FIN" },
      { title: "Business Intelligence Platform", description: "Interactive KPI dashboards and decision-support reporting systems.", link: "/contact?service=Data+Analysis&project=Business+Intelligence+Platform", icon: "BI" },
    ], pricing: { starter: 700, growth: 1600, scale: 2800 },
  },
};

const plans = [
  { key: "starter", name: "Starter", description: "Best for smaller websites and simple launches." },
  { key: "growth", name: "Growth", description: "Perfect for CRM systems and integrated products.", featured: true },
  { key: "scale", name: "Scale", description: "Built for advanced apps, automation, and support." },
];

const toneClasses = {
  brand: "border-brand/20 bg-brand/10 text-mint",
  teal: "border-teal/20 bg-teal/10 text-teal",
  lime: "border-lime/20 bg-lime/10 text-lime",
  warm: "border-warm/20 bg-warm/10 text-warm",
};

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = serviceData[serviceId];
  if (!service) {
    return <main className="relative z-10 flex min-h-[60vh] items-center justify-center bg-transparent px-4 text-center"><div><p className="font-mono text-xs uppercase tracking-widest text-brand">404 / Service</p><h1 className="mt-4 text-3xl font-semibold text-text">Service not found</h1><Button to="/services" variant="ghost" className="mt-6">Browse services</Button></div></main>;
  }
  const { Icon } = service;
  const handleGetStarted = (planName, price) => {
    const query = new URLSearchParams({ service: service.title, plan: planName, price: String(price) });
    navigate(`/contact?${query.toString()}`);
  };

  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section className="pb-8 pt-12 sm:pt-16">
        <GlassCard className="relative overflow-hidden border-brand/20 bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,151,.13),transparent_55%)] p-6 sm:p-10 lg:p-14">
          <div className="max-w-3xl">
            <Badge tone={service.tone} className="mb-5">Service overview</Badge>
            <div className="mb-5 flex items-center gap-4"><span className={`rounded-2xl border p-3 ${toneClasses[service.tone]}`}><Icon size={28} aria-hidden="true" /></span><h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl lg:text-5xl">{service.title}</h1></div>
            <p className="text-sm leading-7 text-muted sm:text-base">{service.description}</p>
            <div className="mt-7 flex flex-wrap gap-3"><Button to="/contact">Discuss this service</Button><Button href="#projects" variant="ghost">View project examples</Button></div>
          </div>
        </GlassCard>
      </Section>

      <Section eyebrow="Toolkit" title="Technology stack" description="Tools associated with this service area." className="pt-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
          {service.techStack.map((tech, index) => <Reveal3D key={tech} index={index} className="h-full"><GlassCard className="flex h-full min-h-14 items-center justify-center p-3 text-center font-mono text-xs text-text transition-colors hover:border-brand/35 hover:text-mint sm:text-sm">{tech}</GlassCard></Reveal3D>)}
        </div>
      </Section>

      <Section id="projects" eyebrow="Examples" title="Related projects" description="Project examples for this service, with an inquiry link prefilled for each one." className="pt-6">
        <div className="stacking-cards-list">
          {service.projects.map((project, index) => <ProjectCard key={project.title} {...project} index={index} stacked />)}
        </div>
      </Section>

      <Section eyebrow="Pricing" title="Service pricing" description="Monthly prices listed for this service. The project scope can be discussed before you start." className="pt-6">
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan, index) => {
            const price = service.pricing[plan.key];
            return <Reveal3D key={plan.key} index={index}><GlassCard className={`flex h-full flex-col p-6 sm:p-7 ${plan.featured ? "border-brand/40 bg-surface-2/80" : ""}`}>
              {plan.featured && <Badge className="mb-5 self-start">Popular</Badge>}
              <h3 className="text-2xl font-semibold text-text">{plan.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{plan.description}</p>
              <p className="mt-6"><span className="text-4xl font-semibold text-mint">${price}</span><span className="ml-2 text-sm text-muted">/ month</span></p>
              <Button onClick={() => handleGetStarted(plan.name, price)} className="mt-7 w-full">Get started</Button>
            </GlassCard></Reveal3D>;
          })}
        </div>
      </Section>

      <Section eyebrow="Contact" title="Get in touch" description="Choose the contact method that works for you." className="pt-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Email", detail: "muhammadyousaf5482@gmail.com", href: "mailto:muhammadyousaf5482@gmail.com", Icon: Mail },
            { title: "Phone", detail: "+92 333 6005482", href: "tel:+923336005482", Icon: Phone },
            { title: "WhatsApp", detail: "+92 333 6005482", href: "https://wa.me/923336005482", Icon: MessageCircle, external: true },
          ].map(({ title, detail, href, Icon: ContactIcon, external }, index) => (
            <Reveal3D key={title} index={index}>
              <GlassCard as="a" href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="block h-full p-6 text-center transition-colors hover:border-brand/35">
                <ContactIcon size={25} className="mx-auto mb-4 text-mint" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-text">{title}</h3>
                <p className="mt-2 break-words text-sm text-muted">{detail}</p>
              </GlassCard>
            </Reveal3D>
          ))}
        </div>
      </Section>
    </main>
  );
}
