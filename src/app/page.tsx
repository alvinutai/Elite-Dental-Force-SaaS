import Link from "next/link";
import {
  Calendar,
  Users,
  CreditCard,
  FileText,
  Shield,
  Zap,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">Elite Dental Force</span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">
            Features
          </a>
          <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">
            Pricing
          </a>
          <a href="#about" className="text-sm text-muted-foreground hover:text-foreground">
            About
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Modern dental practice management,{" "}
            <span className="text-primary">simplified</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Elite Dental Force gives your practice the tools to manage patients, schedule
            appointments, handle billing, and grow your business — all in one platform.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-6 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Users,
    title: "Patient Management",
    description:
      "Complete patient records with medical history, insurance info, and treatment plans in one place.",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description:
      "Intuitive appointment calendar with automated reminders, waitlist management, and conflict detection.",
  },
  {
    icon: CreditCard,
    title: "Billing & Insurance",
    description:
      "Streamlined invoicing, payment processing, and insurance claim management for faster revenue cycles.",
  },
  {
    icon: FileText,
    title: "Treatment Planning",
    description:
      "Create detailed treatment plans, track progress, and share visual treatment presentations with patients.",
  },
  {
    icon: Shield,
    title: "HIPAA Compliant",
    description:
      "Enterprise-grade security with encrypted data, role-based access, and full audit trails.",
  },
  {
    icon: Zap,
    title: "Multi-Practice Support",
    description:
      "Manage multiple office locations from one account with centralized reporting and shared patient records.",
  },
];

function Features() {
  return (
    <section id="features" className="border-t py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything your practice needs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From scheduling to billing, Elite Dental Force has you covered with powerful tools
            designed specifically for dental professionals.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-lg border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "For solo practitioners getting started.",
    features: [
      "1 practitioner",
      "Up to 500 patients",
      "Appointment scheduling",
      "Basic billing",
      "Email support",
    ],
  },
  {
    name: "Professional",
    price: "$149",
    period: "/month",
    description: "For growing practices with a team.",
    popular: true,
    features: [
      "Up to 5 practitioners",
      "Unlimited patients",
      "Advanced scheduling",
      "Insurance claims",
      "Treatment planning",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "$349",
    period: "/month",
    description: "For multi-location practices.",
    features: [
      "Unlimited practitioners",
      "Unlimited patients",
      "Multi-location support",
      "Custom integrations",
      "Dedicated account manager",
      "API access",
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="border-t bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that fits your practice. All plans include a 14-day free trial.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-lg border bg-card p-8 ${
                plan.popular ? "border-primary shadow-lg ring-1 ring-primary" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className={`mt-8 flex h-10 w-full items-center justify-center rounded-md text-sm font-medium ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                Start Free Trial
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built for dental professionals
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We understand the unique challenges of running a dental practice. Elite Dental Force
            was built from the ground up with input from dentists, hygienists, and office managers
            to create the platform that dental teams actually want to use.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <div className="text-4xl font-bold text-primary">500+</div>
              <div className="mt-1 text-sm text-muted-foreground">Dental practices</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">1M+</div>
              <div className="mt-1 text-sm text-muted-foreground">Appointments managed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">99.9%</div>
              <div className="mt-1 text-sm text-muted-foreground">Uptime guaranteed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">Elite Dental Force</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Elite Dental Force. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <About />
      <Footer />
    </div>
  );
}
