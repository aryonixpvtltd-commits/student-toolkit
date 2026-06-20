import { Github } from "lucide-react";
import { LinkButton } from "./Button";

export function Footer() {
  const quickLinks = [
    ["All Tools", "#tools"],
    ["FAQ", "#faq"],
    ["About", "#about"],
    ["Contact", "mailto:aryanmandavgode@gmail.com"]
  ];
  const allTools = [
    ["CGPA Calculator", "#cgpa"],
    ["Attendance Calculator", "#attendance"],
    ["Percentage Calculator", "#percentage"],
    ["Study Time Planner", "#planner"],
    ["Exam Countdown Planner", "#countdown"]
  ];

  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1.1fr]">
        <div className="space-y-4">
          <p className="text-xl font-bold text-white">Student Toolkit</p>
          <p className="max-w-sm text-sm leading-6 text-mist/58">
            A clean academic productivity platform for calculations, attendance planning, study schedules, and exam countdowns.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkButton href="https://digitalheroesco.com/" target="_blank" rel="noreferrer">
              Built for Digital Heroes
            </LinkButton>
            <LinkButton
              href="https://github.com/aryanmandavgode/student-toolkit"
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              icon={<Github aria-hidden className="h-4 w-4" />}
            >
              GitHub Repository
            </LinkButton>
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-white">Quick Links</h2>
          <div className="mt-4 grid gap-3 text-sm text-mist/62">
            {quickLinks.map(([label, href]) => (
              <a key={label} className="hover:text-sea" href={href}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-white">All Tools</h2>
          <div className="mt-4 grid gap-3 text-sm text-mist/62">
            {allTools.map(([label, href]) => (
              <a key={label} className="hover:text-sea" href={href}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-white">Creator Information</h2>
          <div className="mt-4 grid gap-2 text-sm text-mist/62">
            <p className="font-semibold text-white">Aryan Mandavgode</p>
            <a className="hover:text-sea" href="mailto:aryanmandavgode@gmail.com">
              aryanmandavgode@gmail.com
            </a>
            <p>Founder of ARYONIX</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-mist/48">
        &copy; 2026 Student Toolkit. All rights reserved.
      </div>
    </footer>
  );
}
