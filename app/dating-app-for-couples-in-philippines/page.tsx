import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dating App for Singles and Couples in the Philippines",
  description:
    "Vely is an Android dating app for singles and couples in the Philippines. Likes are private and chat opens only after a mutual match. Where to report scams and online harassment in the Philippines.",
  keywords: [
    "dating app for singles in the Philippines",
    "dating app for couples in the Philippines",
    "couples dating app Philippines",
    "dating app Manila",
    "open minded dating Philippines",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-couples-in-philippines/` },
  openGraph: {
    title: "Dating App for Singles and Couples in the Philippines | Vely",
    description:
      "Join alone or as a couple. Likes are private and chat opens only after a mutual match. Free on Android.",
    url: `${SITE_URL}/dating-app-for-couples-in-philippines/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Singles and Couples in the Philippines",
  slug: "dating-app-for-couples-in-philippines",
  eyebrow: "PHILIPPINES",
  heroHeading: "A dating app for singles",
  heroHighlight: "and couples in the Philippines.",
  heroSubtitle: "Vely lets you join alone or as a couple with one shared profile. Likes are private, and chat opens only after a mutual match, so nobody messages you out of the blue.",
  statValue: "18+",
  statLabel: "Adults only, with an age check at sign-up",
  whyHeading: "What Vely offers in the Philippines.",
  benefits: [
    {
      icon: "compass",
      title: "People near you first",
      text: "Discovery starts with people within 50 km. On a smaller island, widen the distance from the filters.",
    },
    {
      icon: "heart",
      title: "Singles and couples",
      text: "See singles, couples or both. Couples share one profile with both partners on it.",
    },
    {
      icon: "spark",
      title: "No unwanted messages",
      text: "Nobody can message you before you both like each other, and there is no paid way around that.",
    },
  ],
  steps: [
    {
      title: "Download on Android",
      text: "Vely is on Google Play in the Philippines. There is no iPhone version yet.",
    },
    {
      title: "Make your profile",
      text: "Add a clear photo, a short bio and the kind of connection you want.",
    },
    {
      title: "Match and chat",
      text: "When it is mutual, chat opens. Take your time before meeting.",
    },
  ],
  contentSections: [
    {
      heading: "Reporting scams and harassment in the Philippines",
      paragraphs: [
        "Report and block the profile in Vely first, and keep screenshots.",
        "Emergency: 911.",
        "Online scams, including romance scams: call the government's Inter-Agency Response Center on 1326, open 24/7. Watch out for fake pages that claim to be the CICC and ask for a fee to recover your money.",
        "Online sexual harassment, such as unwanted sexual remarks, threats or photos uploaded without consent, is covered by the Safe Spaces Act (Republic Act 11313). The PNP Anti-Cybercrime Group receives complaints, and the NBI Cybercrime Division takes reports too.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/dating-app-for-couples/",
      label: "Dating app for couples",
    },
    {
      href: "/safe-dating-app-for-women/",
      label: "Safe dating app for women",
    },
    {
      href: "/safety/",
      label: "Safety on Vely",
    },
  ],
  faqs: [
    {
      question: "Is Vely free in the Philippines?",
      answer: "Yes. Downloading, matching and chatting are free, with 30 likes a day. Premium is optional, and Google Play shows the price in pesos.",
    },
    {
      question: "Can I use Vely in Filipino?",
      answer: "The app is in English for now. You can write your bio in any language.",
    },
    {
      question: "Can couples join?",
      answer: "Yes. Two partners share one couple profile. When the second partner confirms, the profile shows a Couple verified badge.",
    },
    {
      question: "Who sees who liked them for free?",
      answer: "Single women and couples with a woman. Others can see their likes with Premium.",
    },
  ],
  ctaHeading: "Try Vely in the Philippines.",
  ctaText: "Free on Android. Meet people only when the interest is mutual.",
};

export default function DatingAppForCouplesInPhilippinesPage() {
  return <SeoPage config={config} />;
}
