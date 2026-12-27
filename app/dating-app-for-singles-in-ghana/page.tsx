import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dating App for Singles and Couples in Ghana",
  description:
    "Vely is an Android dating app for singles and couples in Ghana. Likes are private and chat opens only after a mutual match. Where to get help in Ghana, and what to know before you share.",
  keywords: [
    "dating app for singles in Ghana",
    "dating app Ghana",
    "dating app Accra",
    "couples dating app Ghana",
    "safe dating app Ghana",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-singles-in-ghana/` },
  openGraph: {
    title: "Dating App for Singles and Couples in Ghana | Vely",
    description:
      "Join alone or as a couple. Likes are private and chat opens only after a mutual match. Free on Android.",
    url: `${SITE_URL}/dating-app-for-singles-in-ghana/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Singles and Couples in Ghana",
  slug: "dating-app-for-singles-in-ghana",
  eyebrow: "GHANA",
  heroHeading: "Dating in Ghana,",
  heroHighlight: "for singles and couples.",
  heroSubtitle: "Join Vely alone or as a couple, like people privately and chat only when the interest is mutual. Here is how it works in Ghana and where to get help.",
  statValue: "Free",
  statLabel: "Discovery, matching and chat",
  whyHeading: "How Vely works in Ghana.",
  benefits: [
    {
      icon: "compass",
      title: "Nearby first",
      text: "Discovery starts with people within 50 km of you. Outside the big cities, widen the search from the filters.",
    },
    {
      icon: "heart",
      title: "Singles and couples",
      text: "Singles choose to see singles, couples or both. Couples share one profile.",
    },
    {
      icon: "shield",
      title: "Private likes",
      text: "Your like stays hidden unless it is returned, and nobody can pay to message you first.",
    },
  ],
  steps: [
    {
      title: "Get it on Google Play",
      text: "Vely is for Android. There is no iPhone app yet.",
    },
    {
      title: "Create your profile",
      text: "Add photos and say what you are looking for. The app is in English.",
    },
    {
      title: "Match before you talk",
      text: "Chat opens after a mutual like.",
    },
  ],
  contentSections: [
    {
      heading: "Getting help in Ghana",
      paragraphs: [
        "Report and block the profile in Vely, and keep screenshots of what happened.",
        "Emergency (police, fire or ambulance): 112. Police: 191 or 18555.",
        "Online fraud, impersonation or sextortion: the Cyber Security Authority runs a 24-hour line. Call or text 292, WhatsApp 0501603111, or email report@csa.gov.gh.",
        "If someone you met online asks for money, the Cyber Security Authority advises calling 292 before you send anything.",
      ],
    },
    {
      heading: "Know the law before you share",
      paragraphs: [
        "Consensual same-sex sexual activity is a criminal offence in Ghana, and the Supreme Court upheld that law in July 2024. In December 2026 Parliament passed a bill with harsher penalties, including for promoting LGBTQ+ activity. When this page was written it was waiting for the President's decision.",
        "Think carefully about what you put in your photos, bio and chats, and only meet people you have got to know and trust.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/safety/",
      label: "Safety on Vely",
    },
    {
      href: "/safe-dating-app-for-women/",
      label: "Safe dating app for women",
    },
    {
      href: "/dating-app-for-couples/",
      label: "Dating app for couples",
    },
  ],
  faqs: [
    {
      question: "Is Vely free in Ghana?",
      answer: "Yes. Discovery, matching and chat are free, with 30 likes a day. Premium is optional, and Google Play shows the price in your local currency before you pay.",
    },
    {
      question: "Can couples join?",
      answer: "Yes. Two partners can share one couple profile.",
    },
    {
      question: "Someone I matched with asked me for money. What should I do?",
      answer: "Do not send it. Report the profile in Vely, and call or text the Cyber Security Authority on 292.",
    },
    {
      question: "How do I delete my account?",
      answer: "In the app, go to Settings, then Delete Account. Delete it straight away, or schedule deletion in 30 days and cancel any time before then.",
    },
  ],
  ctaHeading: "Try Vely in Ghana.",
  ctaText: "Free on Android, for singles and couples.",
};

export default function DatingAppForSinglesInGhanaPage() {
  return <SeoPage config={config} />;
}
