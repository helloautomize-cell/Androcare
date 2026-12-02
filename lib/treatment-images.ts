/** Image placement metadata for treatment guides. */
export type PlacedImg = { base: string; w: number; h: number; alt: string; caption: string };

const doc = (base: string, w: number, h: number, alt: string): PlacedImg => ({
  base: `/images/doctors/${base}`, w, h, alt, caption: "AI-enhanced portrait",
});
const scene = (base: string, w: number, h: number, alt: string): PlacedImg => ({
  base: `/images/scenes/${base}`, w, h, alt, caption: "AI-generated illustration",
});

export const treatmentImages: Record<string, { hero?: PlacedImg; sections?: Record<string, PlacedImg> }> = {
  "semen-analysis": {
    hero: scene("andrology-lab-bench", 1672, 941, "Andrology lab bench with a microscope and sperm analysis screen"),
    sections: { procedure: doc("dr-rahul-lab", 1536, 1024, "Dr. G. Rahul Reddy examining a sample under a laboratory microscope in the andrology lab") },
  },
  "couple-fertility-evaluation": {
    hero: doc("dr-rahul-couple", 1672, 941, "Dr. G. Rahul Reddy explaining fertility test results to a couple"),
    sections: { procedure: scene("couple-consultation", 1672, 941, "A couple in a fertility consultation") },
  },
  "stapler-circumcision": {
    hero: scene("day-care-theatre", 1670, 942, "Day-care operating theatre"),
    sections: {
      procedure: doc("dr-rahul-daycare", 1536, 1024, "Dr. G. Rahul Reddy in surgical scrubs in the day-care ward"),
      what: scene("stapler-device", 1670, 942, "A sterile single-use circumcision stapler device in its packaging"),
    },
  },
  "sperm-banking": { hero: scene("sperm-freezing-tank", 1672, 941, "Liquid nitrogen tank used to freeze and store sperm") },
  "puberty-clinic": { hero: scene("father-and-son-waiting", 1670, 942, "A father and his teenage son in the clinic waiting area") },
  "andrology-lab": {
    hero: doc("dr-rahul-lab", 1536, 1024, "Dr. G. Rahul Reddy examining a sample under a laboratory microscope in the andrology lab"),
    sections: { tests: scene("andrology-lab-bench", 1672, 941, "Andrology lab bench with a microscope and sperm analysis screen") },
  },
  "erectile-dysfunction-penile-doppler": {
    sections: {
      tests: scene("consultation-tablet-anatomy", 1670, 941, "A doctor explaining male pelvic anatomy to a patient on a tablet"),
      procedure: scene("ultrasound-room", 1671, 941, "Ultrasound and Doppler room at Androcare"),
      compare: scene("vacuum-device", 1670, 941, "A vacuum erection device on a clinic tray"),
    },
  },
  "premature-delayed-ejaculation": {
    sections: {
      procedure: scene("consultation-tablet-anatomy", 1670, 941, "A doctor explaining male pelvic anatomy to a patient on a tablet"),
      compare: scene("pelvic-floor-room", 1670, 942, "A room for pelvic floor exercises"),
    },
  },
  "low-testosterone": {
    sections: {
      tests: scene("blood-test", 1671, 941, "A nurse placing a plaster after a blood test"),
      results: scene("report-review", 1671, 941, "A doctor going through a test report with a patient"),
    },
  },
  "prostatitis-clinic": { sections: { compare: scene("pelvic-floor-room", 1670, 942, "A room for pelvic floor exercises") } },
  "penile-implants": {
    sections: {
      fit: scene("vacuum-device", 1670, 941, "A vacuum erection device on a clinic tray"),
      recovery: scene("recovery-bed", 1670, 942, "Recovery bed in the day-care ward"),
    },
  },
  "azoospermia-sperm-retrieval": { sections: { procedure: scene("operating-microscope-theatre", 1671, 941, "Operating microscope in the day-care theatre") } },
  "cosmetic-circumcision-preputioplasty": { sections: { procedure: scene("examination-room", 1670, 942, "Examination room with a privacy screen") } },
};
