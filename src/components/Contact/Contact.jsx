import { useEffect, useState } from "react";
import { useSearchParams } from "@router";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import Badge from "../ui/Badge";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";

const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";
emailjs.init(PUBLIC_KEY);
const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID_HERE",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
  receiverEmail: process.env.NEXT_PUBLIC_RECEIVER_EMAIL || "your-email@example.com",
};

const inputClass = "w-full rounded-xl border border-white/10 bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-muted/70 transition focus:border-brand/50 focus:outline-none focus:ring-2 focus:ring-brand/20";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: "", email: "", tel: "", service: searchParams.get("service") || "",
    plan: searchParams.get("plan") || "", price: searchParams.get("price") || "", message: "",
  });

  useEffect(() => {
    setFormData((prev) => ({ ...prev, service: searchParams.get("service") || "", plan: searchParams.get("plan") || "", price: searchParams.get("price") || "" }));
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setSubmitStatus(null);
    try {
      if (EMAILJS_CONFIG.serviceId === "YOUR_SERVICE_ID_HERE") {
        const subject = `Service Inquiry: ${formData.service} - ${formData.plan} Plan ($${formData.price}/month)`;
        const body = `Hi,\n\nI am interested in your ${formData.service} service.\n\nPlan: ${formData.plan}\nPrice: $${formData.price}/month\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.tel}\n\nMessage: ${formData.message}\n\nPlease get back to me with more details.\n\nThank you!`;
        window.location.href = `mailto:${EMAILJS_CONFIG.receiverEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
      }
      const templateParams = {
        to_email: EMAILJS_CONFIG.receiverEmail,
        user_name: formData.name,
        user_email: formData.email,
        user_phone: formData.tel,
        user_service: formData.service || "General Inquiry",
        user_plan: formData.plan || "Not specified",
        user_price: formData.price || "N/A",
        user_message: formData.message,
        reply_to: formData.email,
      };
      const response = await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams);
      if (response.status === 200) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", tel: "", service: searchParams.get("service") || "", plan: searchParams.get("plan") || "", price: searchParams.get("price") || "", message: "" });
        setTimeout(() => setSubmitStatus(null), 5000);
      }
    } catch (error) {
      console.error("EmailJS error details:", { name: error.name, message: error.message, status: error.status || error.statusCode, text: error.text || error.response?.text });
      setSubmitStatus("error");
      try {
        const subject = `Service Inquiry: ${formData.service} - ${formData.plan} Plan ($${formData.price}/month)`;
        const body = `Hi,\n\nI am interested in your ${formData.service} service.\n\nPlan: ${formData.plan}\nPrice: $${formData.price}/month\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.tel}\n\nMessage: ${formData.message}\n\nPlease get back to me with more details.\n\nThank you!`;
        window.location.href = `mailto:${EMAILJS_CONFIG.receiverEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      } catch (mailtoError) {
        console.error("Fallback mailto failed:", mailtoError);
      }
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const contacts = [
    { title: "Location", detail: "E11/2, Islamabad, Pakistan - 44000", Icon: MapPin },
    { title: "Phone", detail: "+92 333 6005482", Icon: Phone, href: "tel:+923336005482" },
    { title: "Email", detail: "muhammadyousaf5482@gmail.com", Icon: Mail, href: "mailto:muhammadyousaf5482@gmail.com" },
  ];

  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section className="pb-6 pt-12 sm:pt-16">
        <div className="mb-10 text-center sm:mb-12">
          <Badge className="mb-4">Contact</Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-text sm:text-5xl">Get in touch</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">Have a question or project idea? Send a note and share what you&apos;re looking to build.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {contacts.map(({ title, detail, Icon, href }, index) => <Reveal3D key={title} index={index} className="h-full"><GlassCard as={href ? "a" : "div"} href={href} className="flex h-full items-start gap-4 p-5 transition-colors hover:border-brand/30"><span className="rounded-xl border border-brand/20 bg-brand/10 p-3 text-mint"><Icon size={20} aria-hidden="true" /></span><span className="min-w-0"><span className="block font-semibold text-text">{title}</span><span className="mt-1 block break-words text-sm text-muted">{detail}</span></span></GlassCard></Reveal3D>)}
        </div>
      </Section>

      <Section className="pt-5">
        <GlassCard className="mx-auto max-w-4xl p-5 sm:p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-text">Send a message</h2>
          <p className="mt-2 text-sm text-muted">Fill in your details and I&apos;ll follow up about your inquiry.</p>
          <div aria-live="polite" className="mt-5">
            {submitStatus === "success" && <p className="rounded-xl border border-brand/20 bg-brand/10 p-4 text-sm text-mint">Message sent successfully! I&apos;ll get back to you soon.</p>}
            {submitStatus === "error" && <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">There was an issue sending the message. Your email app may open as a fallback.</p>}
          </div>
          {formData.service && <div className="mt-5 rounded-xl border border-brand/20 bg-brand/5 p-4"><p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-brand">Selected inquiry</p><div className="grid gap-2 text-sm text-text sm:grid-cols-3"><p><span className="text-muted">Service:</span> {formData.service}</p><p><span className="text-muted">Plan:</span> {formData.plan || "Not specified"}</p><p><span className="text-muted">Price:</span> {formData.price ? `$${formData.price}/month` : "Not specified"}</p></div></div>}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="name" className="mb-2 block text-sm font-medium text-text">Full name</label><input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name" value={formData.name} onChange={handleChange} required className={inputClass} /></div>
              <div><label htmlFor="email" className="mb-2 block text-sm font-medium text-text">Email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required className={inputClass} /></div>
            </div>
            <div><label htmlFor="tel" className="mb-2 block text-sm font-medium text-text">Phone number</label><input id="tel" name="tel" type="tel" autoComplete="tel" placeholder="+92 xxxxxxxxxx" value={formData.tel} onChange={handleChange} required className={inputClass} /></div>
            <div><label htmlFor="message" className="mb-2 block text-sm font-medium text-text">Message</label><textarea id="message" name="message" placeholder="Tell me more about your project or question..." value={formData.message} onChange={handleChange} rows={5} className={`${inputClass} resize-y`} /></div>
            <button type="submit" disabled={isLoading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-bg transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">{isLoading ? "Sending…" : <><Send size={17} aria-hidden="true" /> Send message</>}</button>
          </form>
        </GlassCard>
      </Section>
    </main>
  );
}
