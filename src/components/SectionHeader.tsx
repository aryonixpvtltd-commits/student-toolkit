type SectionHeaderProps = {
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeader({ title, description, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-mist/68">{description}</p>
    </div>
  );
}
