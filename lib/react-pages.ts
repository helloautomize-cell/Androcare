import type { ComponentType } from "react";
import PagePatientRights from "@/components/pages/patient-rights";
import PageAccessibility from "@/components/pages/accessibility";
import PageCookieSettings from "@/components/pages/cookie-settings";
import PageEditorialPolicy from "@/components/pages/editorial-policy";
import PageTerms from "@/components/pages/terms";
import PagePrivacyPolicy from "@/components/pages/privacy-policy";
import PageFaq from "@/components/pages/faq";
import PageClinicAndVisit from "@/components/pages/clinic-and-visit";
import PageContact from "@/components/pages/contact";
import PageDayCareSurgery from "@/components/pages/day-care-surgery";
import PageDrRahulReddy from "@/components/pages/dr-rahul-reddy";
import PageIndex from "@/components/pages/index";
import PageMaleInfertility from "@/components/pages/male-infertility";
import PageMensHealth from "@/components/pages/mens-health";
import PageMicrosurgery from "@/components/pages/microsurgery";
import PageSexualHealth from "@/components/pages/sexual-health";
import PageVaricoceleTreatment from "@/components/pages/varicocele-treatment";

const registry: Record<string, ComponentType> = {
  "patient-rights": PagePatientRights,
  "accessibility": PageAccessibility,
  "cookie-settings": PageCookieSettings,
  "editorial-policy": PageEditorialPolicy,
  "terms": PageTerms,
  "privacy-policy": PagePrivacyPolicy,
  "faq": PageFaq,
  "clinic-and-visit": PageClinicAndVisit,
  "contact": PageContact,
  "day-care-surgery": PageDayCareSurgery,
  "dr-rahul-reddy": PageDrRahulReddy,
  "index": PageIndex,
  "male-infertility": PageMaleInfertility,
  "mens-health": PageMensHealth,
  "microsurgery": PageMicrosurgery,
  "sexual-health": PageSexualHealth,
  "varicocele-treatment": PageVaricoceleTreatment,
};

export function getReactPage(slug: string): ComponentType | null {
  return registry[slug] ?? null;
}
