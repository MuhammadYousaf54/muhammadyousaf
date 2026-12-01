import { useParams } from "@router";
import Badge from "../ui/Badge";
import GlassCard from "../ui/GlassCard";
import Section from "../ui/Section";

export default function User() {
  const { userid } = useParams();
  return (
    <main className="relative z-10 min-h-[65vh] bg-transparent text-text">
      <Section className="flex min-h-[65vh] items-center justify-center py-12">
        <GlassCard className="w-full max-w-xl p-8 text-center sm:p-12">
          <Badge className="mb-4">User profile</Badge>
          <h1 className="text-3xl font-semibold text-text">User: {userid}</h1>
          <p className="mt-3 text-sm text-muted">This profile page is a placeholder.</p>
        </GlassCard>
      </Section>
    </main>
  );
}
