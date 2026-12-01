import { BarChart3, Bot, Code2 } from "lucide-react";
import Badge from "../ui/Badge";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";
import Button from "../ui/Button";

const skills = [
  "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL",
  "Tailwind CSS", "TypeScript", "Python", "JavaScript", "AI/ML", "Data Analysis",
  "REST APIs", "GraphQL", "Git", "Docker", "AWS", "Firebase", "Vite", "Webpack",
  "Figma", "Postman", "Zapier", "CRM Integration",
];

const experience = [
  { title: "Web Development", duration: "5+ Years", text: "Full stack applications with React, Node.js, MongoDB, and modern frameworks.", Icon: Code2, tone: "brand" },
  { title: "Data Analysis", duration: "2+ Years", text: "Data visualization, analysis, and actionable insights using Python and BI tools.", Icon: BarChart3, tone: "warm" },
  { title: "AI Automation", duration: "1+ Year", text: "AI powered automation, CRM integration, and intelligent business solutions.", Icon: Bot, tone: "teal" },
];

const achievements = [["50+", "Projects"], ["40+", "Clients"], ["5+", "Years experience"]];

export default function About() {
  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section className="grid items-center gap-10 pt-12 sm:pt-16 md:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="relative mx-auto max-w-sm md:mx-0">
          <div className="absolute -inset-5 rounded-[2rem] bg-brand/10 blur-3xl" />
          <img src="/images/yousaf.jpeg" alt="Muhammad Yousaf" className="relative aspect-[4/5] w-full rounded-[2rem] border border-brand/20 object-cover shadow-[0_24px_80px_rgba(0,0,0,.4)]" />
          <Badge className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap sm:left-auto sm:right-4 sm:translate-x-0">Full Stack Developer</Badge>
        </div>
        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[.2em] text-brand">About me</p>
          <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl lg:text-5xl">Professional Full Stack Developer &amp; AI Automation Expert</h1>
          <p className="mt-5 text-sm leading-7 text-muted sm:text-base">I&apos;m Muhammad Yousaf with 5+ years of professional experience in web development. I specialize in building modern, scalable web applications using the MERN stack (MongoDB, Express.js, React.js, and Node.js). My expertise extends to data analysis, AI automation, and digital marketing solutions. I&apos;m passionate about creating efficient, user-friendly applications and staying at the forefront of technology trends.</p>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">I have successfully delivered 50+ projects for 40+ satisfied clients, combining technical excellence with business acumen to drive real results.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Button to="/services">Explore services</Button><Button to="/contact" variant="ghost">Get in touch</Button></div>
        </div>
      </Section>

      <Section eyebrow="Experience" title="Professional experience" description="Experience across application development, data work, and automation." className="pt-4">
        <div className="stacking-cards-list">
          {experience.map(({ title, duration, text, Icon, tone }, index) => (
            <Reveal3D key={title} stacked index={index}>
              <GlassCard className="h-full p-5 transition-colors hover:border-brand/30 sm:p-7">
                <div className={`mb-6 inline-flex rounded-xl border p-3 ${tone === "warm" ? "border-warm/20 bg-warm/10 text-warm" : tone === "teal" ? "border-teal/20 bg-teal/10 text-teal" : "border-brand/20 bg-brand/10 text-mint"}`}><Icon size={22} aria-hidden="true" /></div>
                <h3 className="text-xl font-semibold text-text">{title}</h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-wider text-brand">{duration}</p>
                <p className="mt-4 text-sm leading-6 text-muted">{text}</p>
              </GlassCard>
            </Reveal3D>
          ))}
        </div>
      </Section>

      <Section eyebrow="Capabilities" title="Technical skills" description="Tools and technologies represented across my development and consulting work." className="pt-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
          {skills.map((skill, index) => <Reveal3D key={skill} index={index} className="h-full"><GlassCard className="flex h-full min-h-16 items-center justify-center p-3 text-center font-mono text-xs text-text transition-colors hover:border-brand/35 hover:text-mint sm:text-sm">{skill}</GlassCard></Reveal3D>)}
        </div>
      </Section>

      <Section eyebrow="Milestones" title="Achievements" className="pt-4">
        <GlassCard className="grid gap-6 border-brand/20 bg-[radial-gradient(ellipse_at_top,rgba(61,220,151,.1),transparent_70%)] p-6 text-center sm:grid-cols-3 sm:p-10">
          {achievements.map(([value, label], index) => <Reveal3D key={label} index={index} className="h-full"><div className="py-3 sm:border-r sm:border-white/10 sm:last:border-0"><p className="font-mono text-4xl font-semibold text-mint sm:text-5xl">{value}</p><p className="mt-2 text-sm text-muted">{label}</p></div></Reveal3D>)}
        </GlassCard>
      </Section>
    </main>
  );
}
