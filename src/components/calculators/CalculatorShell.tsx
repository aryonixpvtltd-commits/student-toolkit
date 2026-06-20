import type { ReactNode } from "react";

type CalculatorShellProps = {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function CalculatorShell({ id, title, description, children }: CalculatorShellProps) {
  return (
    <section id={id} className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/[0.035] p-4 sm:p-6 lg:p-7">
      <div className="mb-6">
        <h3 className="text-2xl font-bold tracking-tight text-white">{title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-mist/62">{description}</p>
      </div>
      {children}
    </section>
  );
}
