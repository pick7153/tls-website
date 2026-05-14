import React from "react";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Target,
  BarChart3,
  Lightbulb,
  ShieldCheck,
  Handshake,
  Compass,
  TrendingUp,
  RefreshCcw,
  Phone,
  MapPin,
  CalendarDays,
  Sparkles,
  Building2,
  Award,
  MessageCircle,
  Mail,
  ClipboardCheck,
  LineChart,
  GraduationCap
} from "lucide-react";

const TLS_LOGO = "/tls-logo.png";
const PHONE = "832-710-7079";
const CITY = "Houston, Texas";
const BOOKING_LINK = "https://calendly.com/your-link/consultation";
const EMAIL = "info@transformativeleadershipsolutions.com";

export default function Home() {
  const services = [
    {
      icon: Users,
      title: "Customized Leadership Training",
      text: "Practical, engaging workshops built around your organization’s goals, culture, leadership gaps, and growth priorities."
    },
    {
      icon: Target,
      title: "Executive Coaching",
      text: "Focused coaching that helps leaders communicate clearly, lead with confidence, strengthen accountability, and improve team outcomes."
    },
    {
      icon: BarChart3,
      title: "Organizational Assessments",
      text: "Leadership and culture assessments that identify strengths, gaps, risks, and opportunities for measurable improvement."
    },
    {
      icon: Lightbulb,
      title: "Strategy and Culture Support",
      text: "Hands-on support to move leadership insight into action through structure, accountability, and sustainable practices."
    }
  ];

  const values = [
    { icon: ShieldCheck, title: "Integrity in Action", text: "Leaders model honesty, transparency, accountability, and ethical decision-making." },
    { icon: Handshake, title: "Respect for People", text: "Leaders create environments where people feel heard, valued, included, and empowered." },
    { icon: Compass, title: "Purpose-Driven Leadership", text: "Leaders connect daily actions to mission, vision, values, and meaningful results." },
    { icon: TrendingUp, title: "Growth and Accountability", text: "Leaders take ownership of results while developing themselves and their teams." },
    { icon: RefreshCcw, title: "Adaptive Leadership", text: "Leaders navigate change, embrace innovation, and remain future-ready." }
  ];

  const audiences = [
    "Nonprofit organizations",
    "Executive teams",
    "Emerging leaders",
    "Supervisors and managers",
    "Faith-based organizations",
    "Public and community-serving agencies"
  ];

  const process = [
    { icon: ClipboardCheck, title: "Assess", text: "We identify leadership gaps, culture needs, communication patterns, and growth opportunities." },
    { icon: GraduationCap, title: "Develop", text: "We design practical training, coaching, and tools that connect directly to your organization’s goals." },
    { icon: LineChart, title: "Sustain", text: "We help leaders apply what they learn through accountability, follow-up, and measurable action steps." }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-4">
            <img src={TLS_LOGO} alt="Transformative Leadership Solutions logo" className="h-14 w-14 rounded-full bg-white object-contain p-1 shadow-lg" />
            <div>
              <p className="text-base font-bold tracking-wide text-white md:text-lg">Transformative Leadership Solutions</p>
              <p className="text-[11px] uppercase tracking-[0.24em] text-amber-300 md:text-xs">Developing Leaders. Driving Results.</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 lg:flex">
            <a href="#services" className="hover:text-amber-300">Services</a>
            <a href="#results" className="hover:text-amber-300">Results</a>
            <a href="#process" className="hover:text-amber-300">Process</a>
            <a href="#booking" className="hover:text-amber-300">Book</a>
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <div className="text-right text-sm text-slate-300">
              <p className="flex items-center justify-end gap-2"><MapPin className="h-4 w-4 text-amber-300" />{CITY}</p>
              <p className="mt-1 flex items-center justify-end gap-2"><Phone className="h-4 w-4 text-amber-300" />{PHONE}</p>
            </div>
            <a href={BOOKING_LINK} target="_blank" rel="noreferrer" className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300">
              Book a Call
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.23),transparent_33%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.18),transparent_34%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-200">
              <Sparkles className="h-4 w-4" /> Leadership development built for measurable results
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Build leaders who inspire people, strengthen teams, and drive performance.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Transformative Leadership Solutions helps organizations develop leaders who do more than manage tasks. We equip leaders with the clarity, confidence, and practical tools to lead people, improve communication, and create lasting impact.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={BOOKING_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-amber-400 px-7 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-amber-400/20 transition hover:bg-amber-300">
                Book a Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="#services" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/10">
                Explore Services
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-300" />Customized leadership training</span>
              <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-300" />Executive coaching</span>
              <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-300" />Organizational assessments</span>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-slate-900/90 p-8">
              <div className="flex items-center gap-5">
                <img src={TLS_LOGO} alt="TLS logo" className="h-24 w-24 rounded-3xl bg-white object-contain p-2 shadow-xl" />
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-amber-300">TLS Advantage</p>
                  <h2 className="mt-2 text-3xl font-bold">Practical. Engaging. Results focused.</h2>
                </div>
              </div>
              <p className="mt-6 leading-7 text-slate-300">
                Founded on more than two decades of leadership and operational experience, our work is grounded in real-world application and designed to help leaders move from insight to action.
              </p>
              <div className="mt-8 grid gap-4">
                {["Leadership tools that can be used immediately", "Training aligned to organizational goals", "Support for stronger communication and accountability", "Strategies that help teams grow and adapt"].map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-white/5 p-4 text-slate-200">
                    <CheckCircle className="mt-1 h-5 w-5 flex-none text-amber-300" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="bg-white py-20 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-xl">
            <Award className="h-8 w-8 text-amber-300" />
            <p className="mt-5 text-4xl font-bold">20+</p>
            <p className="mt-2 text-slate-300">Years of leadership and operational experience</p>
          </div>
          <div className="rounded-3xl bg-slate-100 p-8 shadow-lg">
            <Building2 className="h-8 w-8 text-amber-600" />
            <p className="mt-5 text-4xl font-bold">Every Level</p>
            <p className="mt-2 text-slate-600">Support for executives, managers, supervisors, and emerging leaders</p>
          </div>
          <div className="rounded-3xl bg-slate-100 p-8 shadow-lg">
            <MessageCircle className="h-8 w-8 text-amber-600" />
            <p className="mt-5 text-4xl font-bold">Real Results</p>
            <p className="mt-2 text-slate-600">Stronger communication, accountability, trust, and team performance</p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-100 py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Services</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Leadership solutions designed to move people and performance forward.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              TLS partners with organizations to create customized development strategies that are practical, relevant, and focused on measurable progress.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-3xl bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-amber-300">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{service.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Who We Help</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Built for organizations that want stronger leaders and healthier teams.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((audience) => (
              <div key={audience} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <CheckCircle className="h-5 w-5 flex-none text-amber-600" />
                <p className="font-medium text-slate-700">{audience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">Our Process</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">A clear path from leadership challenge to measurable progress.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {process.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                  <Icon className="h-9 w-9 text-amber-300" />
                  <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="values" className="bg-white py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Core Values</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Five pillars that guide how we develop leaders.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-slate-950">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="booking" className="bg-slate-100 py-24 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Book a Consultation</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Let’s discuss how TLS can support your leaders and your organization.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Schedule a consultation to explore your leadership goals, training needs, coaching priorities, or organizational challenges.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-md">
                <MapPin className="h-6 w-6 text-amber-600" />
                <p className="mt-3 font-semibold">Location</p>
                <p className="mt-1 text-slate-600">{CITY}</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-md">
                <Phone className="h-6 w-6 text-amber-600" />
                <p className="mt-3 font-semibold">Phone</p>
                <p className="mt-1 text-slate-600">{PHONE}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl">
            <CalendarDays className="h-10 w-10 text-amber-300" />
            <h3 className="mt-5 text-3xl font-bold">Schedule Your Strategy Call</h3>
            <p className="mt-4 leading-7 text-slate-300">
              Replace the booking link in the code with your Calendly, TidyCal, or Google Calendar appointment link. Visitors will be able to book directly from this section.
            </p>
            <a href={BOOKING_LINK} target="_blank" rel="noreferrer" className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-7 py-4 text-base font-semibold text-slate-950 transition hover:bg-amber-300">
              Book a Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="font-semibold text-white">Prefer to contact TLS directly?</p>
              <p className="mt-3 flex items-center gap-3 text-slate-300"><Phone className="h-5 w-5 text-amber-300" />{PHONE}</p>
              <p className="mt-3 flex items-center gap-3 text-slate-300"><Mail className="h-5 w-5 text-amber-300" />{EMAIL}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-10 text-center text-slate-400">
        <img src={TLS_LOGO} alt="TLS logo" className="mx-auto mb-4 h-20 w-20 rounded-full bg-white object-contain p-1" />
        <p className="font-semibold text-white">Transformative Leadership Solutions</p>
        <p className="mt-2 text-sm">Developing Leaders. Driving Results.</p>
        <p className="mt-3 text-sm">{CITY} | {PHONE}</p>
        <p className="mt-6 text-xs">© {new Date().getFullYear()} Transformative Leadership Solutions. All rights reserved.</p>
      </footer>
    </main>
  );
}
