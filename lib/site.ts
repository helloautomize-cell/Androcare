// lib/site.ts: the single source of facts (kit v3, M7 phase S2).
// Pages, schema, llms.txt, the footer and the sitemap must all read from this file.
// Unknown values are left empty or undefined on purpose: never fill them with a guess.

export const site = {
  url: "https://www.androcare.in", // canonical host; apex redirects to www
  brand: "Androcare",
  legalName: "Androcare Hospitals Private Limited",
  tradeName: "Androcare Andrology and Men's Health Institute",
  corporate: {
    cin: "U86100TS2026PTC209177",
    companyNumber: "209177",
    registeredIn: "Telangana",
  },
  since: "2014",
  person: [
    {
      slug: "dr-g-rahul-reddy",
      name: "Dr. G. Rahul Reddy",
      fullName: "Dr. G. Rahul Kumar Reddy",
      title: "Consultant Microsurgical Andrologist",
      qualifications: "MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health",
      registration: "Telangana State Medical Council Reg. No. 58330",
      registrationNumber: "58330",
      reviewerLine:
        "Medically reviewed by Dr. G. Rahul Reddy, MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health. TSMC Reg. No. 58330.",
      languages: ["en", "te"],
      photo: {
        src: "/images/doctors/dr-g-rahul-reddy-andrologist-hyderabad.jpg",
        width: 1122,
        height: 1402,
        alt: "Dr. G. Rahul Reddy, andrologist in Hyderabad",
        caption: "Dr. G. Rahul Reddy, Consultant Microsurgical Andrologist",
      },
    },
  ],
  address: {
    streetAddress:
      "67-A, Journalist Colony-A, Andhra Jyothi Office Road, Road No. 70, Jubilee Hills",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500033",
    addressCountry: "IN",
  },
  addressDisplay:
    "67-A, Journalist Colony-A, Andhra Jyothi Office Road, Road No. 70, Jubilee Hills, Hyderabad 500033",
  geo: { lat: 17.421542, lng: 78.409582 },
  phones: [{ e164: "+918332850090", display: "+91 83328 50090", whatsapp: true }],
  email: "info.androcare@gmail.com",
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
    closedDays: ["Sunday"],
  },
  hoursDisplay: "Monday to Saturday, 8 AM to 6 PM; Sunday closed",
  languages: ["English", "Telugu"],
  profiles: {
    googleBusiness: "https://maps.app.goo.gl/ggpCXCK7mxu3F4Az8",
    practo: "https://www.practo.com/hyderabad/clinic/androcare-andrology-men-s-health-institute-jubilee-hills",
    practoDoctor: "https://www.practo.com/hyderabad/doctor/dr-rahul-reddy-urologist-1",
    youtube: "https://www.youtube.com/@androcareandrologyclinic",
    instagram: "https://www.instagram.com/androcareandrologyinstitute/",
    facebook: "https://www.facebook.com/androcare",
    justdial: "",
    linkedin: "",
  },
  areasServed: ["Hyderabad", "Secunderabad", "Telangana", "Andhra Pradesh"],
  localWords: {} as Record<string, string>, // ask the clinic for Telugu words patients use
  privateFacts: {
    consultationFee: "Shared at the time of booking",
    procedureCost: "Depends on the procedure; explained with a written estimate after the consultation",
  },
  priceLevel: "", // relative only, never a number; empty means omit
  emergencyLine: "Medical emergency? Call 108 or 112, or go to the nearest emergency department.",
  agency: { name: "Automize Media Labs", url: "https://www.automizemedialabs.com/" },
  indexNowKey: "bad41a8795aefdc9a21231b2210fe724", // served from public/<key>.txt
} as const;
