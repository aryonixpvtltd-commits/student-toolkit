import type { LucideIcon } from "lucide-react";

type ToolCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: "teal" | "amber" | "green";
};

const accents = {
  teal: "text-sea bg-sea/12 border-sea/20",
  amber: "text-ember bg-ember/12 border-ember/20",
  green: "text-moss bg-moss/12 border-moss/20"
};

export function ToolCard({ title, description, href, icon: Icon, accent }: ToolCardProps) {
  return (
    <a
      href={href}
      className="group glass focus-ring block rounded-2xl p-5 transition duration-200 hover:-translate-y-1 hover:border-white/22"
    >
      <div className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accents[accent]}`}>
        <Icon aria-hidden className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-mist/60">{description}</p>
      <p className="mt-4 text-sm font-semibold text-sea transition group-hover:text-[#7df3e7]">Open tool</p>
    </a>
  );
}
