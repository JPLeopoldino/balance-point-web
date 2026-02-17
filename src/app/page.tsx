import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  IconArrowRight,
  IconCoin,
  IconChartPie,
  IconTrendingUp,
  IconShieldLock,
} from "@tabler/icons-react";

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/50 to-background">
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Take control of your{" "}
          <span className="text-primary">finances</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Track your income, manage bills, and monitor your investments in one
          place. Simple, secure, and powerful financial management.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/register">
              Get started <IconArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Balance Point?
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={
              <IconCoin className="h-10 w-10 text-primary" />
            }
            title="Bill management"
            description="Never miss a payment with reminders and tracking for recurring and one-time bills."
          />
          <FeatureCard
            icon={
              <IconChartPie className="h-10 w-10 text-primary" />
            }
            title="Visual analytics"
            description="Clear charts and summaries to understand your money at a glance."
          />
          <FeatureCard
            icon={
              <IconTrendingUp className="h-10 w-10 text-primary" />
            }
            title="Investment tracking"
            description="Monitor accounts and watch your finances grow over time."
          />
          <FeatureCard
            icon={
              <IconShieldLock className="h-10 w-10 text-primary" />
            }
            title="Secure and private"
            description="Your data is protected with industry-standard security practices."
          />
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
        <p className="text-xl text-muted-foreground mb-8">
          Join others already managing their finances with Balance Point.
        </p>
        <Button asChild size="lg">
          <Link href="/register">Create free account</Link>
        </Button>
      </section>
    </div>
  );
}
