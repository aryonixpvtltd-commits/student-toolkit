import {
  AlarmClock,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Mail,
  ShieldCheck,
  Sparkles,
  Timer,
  Zap
} from "lucide-react";
import { LinkButton } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";
import { ToolCard } from "@/components/ToolCard";
import { AttendanceCalculator } from "@/components/calculators/AttendanceCalculator";
import { CGPACalculator } from "@/components/calculators/CGPACalculator";
import { ExamCountdownPlanner } from "@/components/calculators/ExamCountdownPlanner";
import { PercentageCalculator } from "@/components/calculators/PercentageCalculator";
import { StudyPlanner } from "@/components/calculators/StudyPlanner";

const tools = [
  {
    title: "CGPA Calculator",
    description: "Weighted semester CGPA with percentage and performance label.",
    href: "#cgpa",
    icon: GraduationCap,
    accent: "teal" as const
  },
  {
    title: "Attendance Calculator",
    description: "Track current attendance, safe misses, and recovery classes.",
    href: "#attendance",
    icon: CheckCircle2,
    accent: "green" as const
  },
  {
    title: "Percentage Calculator",
    description: "Convert marks into clean percentages and grade labels.",
    href: "#percentage",
    icon: BarChart3,
    accent: "amber" as const
  },
  {
    title: "Study Time Planner",
    description: "Plan available study hours across subjects before exams.",
    href: "#planner",
    icon: CalendarClock,
    accent: "teal" as const
  },
  {
    title: "Exam Countdown Planner",
    description: "Count down to exam day with daily study recommendations.",
    href: "#countdown",
    icon: AlarmClock,
    accent: "amber" as const
  }
];

const stats = [
  ["Total Tools Available", "5", "Academic utilities"],
  ["Instant Calculations", "0ms", "Local browser math"],
  ["Mobile Friendly", "100%", "Responsive UI"],
  ["No Login Required", "Free", "Start instantly"]
];

const trust = [
  ["Accurate Calculations", "Every formula is validated for reliable results.", CheckCircle2],
  ["Privacy First", "All calculations happen in your browser.", ShieldCheck],
  ["Fast Performance", "Instant results without waiting.", Zap],
  ["Modern Design", "Clean experience across all devices.", Sparkles]
];

const faqs = [
  [
    "How is CGPA calculated?",
    "CGPA is calculated as a weighted average: each semester SGPA is multiplied by its credits, then divided by total credits."
  ],
  [
    "How is attendance calculated?",
    "Attendance percentage is classes attended divided by total classes held, multiplied by 100. The planner also projects required future attendance."
  ],
  [
    "Is my data stored?",
    "Your inputs are saved only in your browser using localStorage so they can be restored after refresh. No server or database receives your data."
  ],
  ["Is Student Toolkit free?", "Yes. Student Toolkit is free to use, requires no login, and does not depend on paid APIs."]
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Student Toolkit",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description:
    "Free student toolkit featuring CGPA calculator, attendance tracker, percentage calculator, study planner and exam countdown tools.",
  author: {
    "@type": "Person",
    name: "Aryan Mandavgode",
    email: "aryanmandavgode@gmail.com",
    affiliation: "ARYONIX"
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD"
  },
  featureList: tools.map((tool) => tool.title)
};

export default function Home() {
  return (
    <main className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="subtle-grid relative px-4 pb-14 pt-4 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <SiteHeader />

          <div className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_0.86fr] lg:py-20">
            <div>
              <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Your Academic Success Dashboard
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-mist/78 sm:text-xl">
                Calculate CGPA, track attendance, analyze percentages, and plan study schedules from one beautifully
                designed platform.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(([label, value, helper]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.07]">
                    <p className="text-2xl font-bold text-white">{value}</p>
                    <p className="mt-2 text-sm font-semibold text-mist/86">{label}</p>
                    <p className="mt-1 text-xs text-mist/48">{helper}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <LinkButton href="#tools">Explore tools</LinkButton>
                <LinkButton href="https://digitalheroesco.com/" target="_blank" rel="noreferrer" variant="secondary">
                  Built for Digital Heroes
                </LinkButton>
              </div>
              <div className="mt-8 flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm text-mist/70 sm:max-w-md">
                <span className="font-semibold text-white">Aryan Mandavgode</span>
                <a className="inline-flex items-center gap-2 hover:text-sea" href="mailto:aryanmandavgode@gmail.com">
                  <Mail aria-hidden className="h-4 w-4" />
                  aryanmandavgode@gmail.com
                </a>
              </div>
            </div>

            <div className="glass rounded-3xl p-4 shadow-glow">
              <div className="rounded-2xl border border-white/10 bg-ink/65 p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Academic dashboard preview</p>
                    <p className="mt-1 text-xs text-mist/48">Five tools, one focused workspace</p>
                  </div>
                  <Timer aria-hidden className="h-5 w-5 text-ember" />
                </div>
                <div className="mt-5 grid gap-3">
                  {[
                    ["CGPA", "8.42", "Excellent pace"],
                    ["Attendance", "81.25%", "4 safe misses"],
                    ["Percentage", "86.40%", "Grade A"],
                    ["Study Plan", "42 hrs", "8.4 hrs / subject"],
                    ["Countdown", "14 days", "3.5 hrs / day"]
                  ].map(([label, value, helper]) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.045] p-4 transition duration-200 hover:bg-white/[0.07]">
                      <div>
                        <p className="text-sm font-medium text-white">{label}</p>
                        <p className="mt-1 text-xs text-mist/46">{helper}</p>
                      </div>
                      <p className="text-2xl font-bold text-sea">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="All tools"
            description="A distraction-free academic toolkit with instant result cards, insights, copy actions, PDF export, and reset controls."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {tools.map((tool) => (
              <ToolCard key={tool.title} {...tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass space-y-5 rounded-3xl p-3 sm:p-5 lg:p-6">
            <CGPACalculator />
            <AttendanceCalculator />
            <PercentageCalculator />
            <StudyPlanner />
            <ExamCountdownPlanner />
          </div>
        </div>
      </section>

      <section id="trust" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Why Students Love Student Toolkit"
            description="Built around the everyday academic calculations students repeat most, with privacy, speed, and clarity at the center."
            align="center"
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map(([title, text, Icon]) => (
              <div key={title as string} className="glass rounded-2xl p-5 transition duration-200 hover:-translate-y-1 hover:border-white/24">
                <Icon aria-hidden className="mb-5 h-6 w-6 text-sea" />
                <h3 className="font-semibold text-white">{title as string}</h3>
                <p className="mt-2 text-sm leading-6 text-mist/60">{text as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.085] to-white/[0.025] p-5 sm:p-8 lg:grid-cols-[1fr_0.8fr] lg:p-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">About Student Toolkit</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-mist/68">
              Student Toolkit was built to solve everyday academic calculations and planning challenges students face.
              Instead of visiting multiple websites, students can access all essential tools from one clean and
              distraction-free platform.
            </p>
          </div>
          <div className="rounded-2xl border border-sea/18 bg-ink/45 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sea">Creator</p>
            <h3 className="mt-4 text-2xl font-bold text-white">Designed &amp; Developed by Aryan Mandavgode</h3>
            <div className="mt-5 grid gap-3 text-sm text-mist/68">
              <p>Computer Engineering Student</p>
              <p>Founder of ARYONIX</p>
              <a className="text-sea hover:text-[#7df3e7]" href="mailto:aryanmandavgode@gmail.com">
                aryanmandavgode@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="FAQ"
            description="Clear answers for the academic formulas, privacy model, and free access behind Student Toolkit."
            align="center"
          />
          <div className="mx-auto mt-9 grid max-w-4xl gap-4">
            {faqs.map(([question, answer]) => (
              <details key={question} className="glass group rounded-2xl p-5">
                <summary className="focus-ring cursor-pointer list-none rounded-xl text-base font-semibold text-white">
                  <span className="inline-flex w-full items-center justify-between gap-4">
                    {question}
                    <span className="text-sea transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-mist/66">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
