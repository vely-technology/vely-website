import type { Metadata } from "next";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dating App for Singles in the Philippines | Meet People Nearby",
  description:
    "Vely is an open-minded dating app for singles in the Philippines. Meet singles and couples near you in Manila, Cebu, Davao and beyond, with mutual matching. Free on Android.",
  keywords: [
    "dating app for singles in the Philippines",
    "singles dating app Philippines",
    "dating app Manila",
    "dating app Cebu",
    "meet singles near me Philippines",
    "open minded dating app Philippines",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-singles-in-philippines/` },
  openGraph: {
    title: "Dating App for Singles in the Philippines | Vely",
    description:
      "Meet singles and couples near you in the Philippines. GPS discovery, mutual matching, private chat. Free on Android.",
    url: `${SITE_URL}/dating-app-for-singles-in-philippines/`,
  },
};

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Singles in the Philippines",
  slug: "dating-app-for-singles-in-philippines",
  eyebrow: "FOR SINGLES IN THE PHILIPPINES",
  heroHeading: "Open-minded dating for singles",
  heroHighlight: "in the Philippines.",
  heroSubtitle:
    "Vely is a GPS-based dating app for open-minded singles. Discover singles and couples near you in Metro Manila, Cebu, Davao, Baguio, Iloilo and wherever you are.",
  statValue: "18+",
  statLabel: "Adults-only dating with mutual matching",
  whyHeading: "Why singles in the Philippines use Vely.",
  benefits: [
    {
      icon: "compass",
      title: "People near you",
      text: "GPS discovery shows profiles in your area first, so you can meet people in your own city instead of scrolling past people far away.",
    },
    {
      icon: "heart",
      title: "Singles and couples",
      text: "Meet other singles, discover couples, or both. You choose who you see in your discovery settings.",
    },
    {
      icon: "spark",
      title: "Mutual matching only",
      text: "A chat opens only when you both like each other. Nobody can message you out of the blue, and your likes stay private until it is mutual.",
    },
  ],
  steps: [
    {
      title: "Download and create your profile",
      text: "Sign up free on Android. Add a photo, a short bio and what kind of connection you are looking for.",
    },
    {
      title: "Find people near you",
      text: "Set your distance and who you want to see, then browse nearby singles and couples.",
    },
    {
      title: "Match and start chatting",
      text: "When someone likes you back, start a private chat and move at your own pace.",
    },
  ],
  faqs: [
    {
      question: "Is Vely available in the Philippines?",
      answer:
        "Yes. Vely works anywhere in the Philippines on Android. Discovery is based on your location, so you see people near you first.",
    },
    {
      question: "Is Vely free?",
      answer:
        "Yes. Vely is free to download. Creating a profile, discovering people and matching are free. Premium adds extras such as unlimited likes.",
    },
    {
      question: "Can singles meet couples on Vely?",
      answer:
        "Yes. Vely supports single and couple profiles. You choose whether to see singles, couples or both.",
    },
    {
      question: "Is Vely safe to use?",
      answer:
        "Mutual matching prevents unsolicited messages, and you can block or report any profile in one tap. Vely is for adults 18+.",
    },
  ],
  relatedLinks: [
    { href: "/dating-app-for-couples-in-philippines/", label: "Dating app for couples in the Philippines" },
    { href: "/singles-and-couples-dating-app/", label: "Singles and couples dating app" },
    { href: "/safety/", label: "Safety on Vely" },
  ],
  ctaHeading: "Singles in the Philippines, Vely is here.",
  ctaText: "Download Vely free on Android and meet open-minded singles and couples near you.",
};

export default function DatingAppForSinglesInPhilippinesPage() {
  return <SeoPage config={config} />;
}
