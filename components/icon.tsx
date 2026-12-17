export const iconNames = [
  "micro",
  "baby",
  "heart",
  "shield",
  "lock",
  "chat",
  "steth",
  "flask",
  "clip",
  "cal",
  "award",
  "trophy",
  "pin",
  "phone",
  "clock",
  "users",
  "act",
  "spark",
  "arrow",
  "arrowur",
  "check",
  "lang",
  "grad",
  "cut",
  "drop",
  "zap",
  "sun",
  "brain",
  "star",
  "plus",
  "file",
  "wa",
  "dna",
  "pill",
  "eye",
  "route",
  "building",
  "semen-dna",
  "sperm-retrieval",
  "cryo-bank",
  "couple-eval",
  "lab-analysis",
  "doppler-scan",
  "timer-control",
  "implant-device",
  "stapler-ring",
  "foreskin-plasty",
  "pelvic-shield",
  "hormone-low",
  "growth-up",
  "vein-ligation",
  "shockwave",
  "pelvic-chair",
  "prp-tube",
  "testis-implant",
  "hydrocele",
  "hernia-mesh",
  "nerve",
  "bolt-device",
] as const;

export type IconName = (typeof iconNames)[number];

type IconProps = {
  name: IconName;
  className?: string;
  label?: string;
};

export function Icon({ name, className = "ic", label }: IconProps) {
  return (
    <svg className={className} aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label}>
      <use href={`#i-${name}`} />
    </svg>
  );
}
