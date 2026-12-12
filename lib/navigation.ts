import type { IconName } from "@/components/icon";

export type CareArea = {
  href: string;
  title: string;
  description: string;
  icon: IconName;
};

export const careAreas: CareArea[] = [
  { href: "/male-infertility/", title: "Male infertility", description: "Semen tests, azoospermia, sperm retrieval", icon: "baby" },
  { href: "/sexual-health/", title: "Sexual health", description: "Erections, ejaculation, Peyronie's", icon: "heart" },
  { href: "/microsurgery/", title: "Microsurgery", description: "Varicocele and fine reproductive surgery", icon: "micro" },
  { href: "/day-care-surgery/", title: "Day-care surgery", description: "Circumcision and foreskin care", icon: "cut" },
  { href: "/mens-health/", title: "Men's health", description: "Prostate, hormones, puberty clinic", icon: "steth" },
];

export const treatmentGuides = [
  { href: "/semen-analysis/", title: "Semen analysis and DNA fragmentation" },
  { href: "/azoospermia-sperm-retrieval/", title: "Azoospermia and sperm retrieval" },
  { href: "/sperm-banking/", title: "Sperm banking" },
  { href: "/couple-fertility-evaluation/", title: "Couple fertility evaluation" },
  { href: "/varicocele-treatment/", title: "Varicocele and microsurgical ligation" },
  { href: "/erectile-dysfunction-penile-doppler/", title: "Erectile dysfunction and penile Doppler" },
  { href: "/premature-delayed-ejaculation/", title: "Premature and delayed ejaculation" },
  { href: "/penile-implants/", title: "Penile implants" },
  { href: "/stapler-circumcision/", title: "Stapler circumcision" },
  { href: "/cosmetic-circumcision-preputioplasty/", title: "Tight foreskin and preputioplasty" },
  { href: "/prostatitis-clinic/", title: "Prostatitis and pelvic pain" },
  { href: "/low-testosterone/", title: "Low testosterone" },
  { href: "/puberty-clinic/", title: "Puberty clinic for boys" },
  { href: "/andrology-lab/", title: "Andrology lab" },
] as const;

export type TreatmentGroup = {
  group: string;
  icon: "baby" | "heart" | "micro" | "cut" | "steth";
  items: { href: string; label: string; icon: IconName }[];
};

/** Treatments menu: three columns per the approved nav structure. */
export const treatmentColumns: TreatmentGroup[][] = [
  [
    {
      group: "Male fertility",
      icon: "baby",
      items: [
        { href: "/semen-analysis/", label: "Semen analysis and DNA fragmentation", icon: "semen-dna" },
        { href: "/azoospermia-sperm-retrieval/", label: "Azoospermia and sperm retrieval", icon: "sperm-retrieval" },
        { href: "/sperm-banking/", label: "Sperm banking", icon: "cryo-bank" },
        { href: "/couple-fertility-evaluation/", label: "Couple fertility evaluation", icon: "couple-eval" },
        { href: "/andrology-lab/", label: "Andrology lab", icon: "lab-analysis" },
      ],
    },
  ],
  [
    {
      group: "Sexual health",
      icon: "heart",
      items: [
        { href: "/erectile-dysfunction-penile-doppler/", label: "Erectile dysfunction and penile Doppler", icon: "doppler-scan" },
        { href: "/premature-delayed-ejaculation/", label: "Premature and delayed ejaculation", icon: "timer-control" },
        { href: "/penile-implants/", label: "Penile implants", icon: "implant-device" },
      ],
    },
    {
      group: "Microsurgery",
      icon: "micro",
      items: [{ href: "/varicocele-treatment/", label: "Varicocele and microsurgical ligation", icon: "vein-ligation" }],
    },
  ],
  [
    {
      group: "Day-care surgery",
      icon: "cut",
      items: [
        { href: "/stapler-circumcision/", label: "Stapler circumcision", icon: "stapler-ring" },
        { href: "/cosmetic-circumcision-preputioplasty/", label: "Tight foreskin and preputioplasty", icon: "foreskin-plasty" },
      ],
    },
    {
      group: "Men's health",
      icon: "steth",
      items: [
        { href: "/prostatitis-clinic/", label: "Prostatitis and pelvic pain", icon: "pelvic-shield" },
        { href: "/low-testosterone/", label: "Low testosterone", icon: "hormone-low" },
        { href: "/puberty-clinic/", label: "Puberty clinic for boys", icon: "growth-up" },
      ],
    },
  ],
];

export const treatmentGroupsFlat: TreatmentGroup[] = treatmentColumns.flat();

export const mainLinks = [
  { href: "/dr-rahul-reddy/", label: "The doctor" },
  { href: "/clinic-and-visit/", label: "Your visit" },
  { href: "/answers/", label: "Answers" },
  { href: "/patient-guides/", label: "Guides" },
  { href: "/contact/", label: "Contact" },
] as const;

export const clinicLinks = [
  { href: "/dr-rahul-reddy/", label: "The doctor" },
  { href: "/dr-rahul-reddy/#recognition", label: "Recognition" },
  { href: "/clinic-and-visit/", label: "Your visit" },
  { href: "/#concerns", label: "Concerns" },
  { href: "/faq/", label: "FAQ" },
  { href: "/answers/", label: "Answers" },
  { href: "/patient-guides/", label: "Patient guides" },
  { href: "/contact/", label: "Contact" },
] as const;

export const whatsappQuestionUrl = "https://wa.me/918332850090?text=Hello%20Androcare%2C%20I%20have%20a%20question.";
export const whatsappBookingUrl = "https://wa.me/918332850090?text=Hello%20Androcare%2C%20I%20would%20like%20to%20book%20a%20consultation.";
