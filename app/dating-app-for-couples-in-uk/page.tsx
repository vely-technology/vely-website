import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dating App for Couples and Singles in the UK",
  description:
    "Vely is an Android dating app for couples and singles in the UK. Couples share one profile, likes stay private, and chat opens only after a mutual match. UK reporting contacts included.",
  keywords: [
    "dating app for couples in UK",
    "couples dating app UK",
    "dating app for singles in UK",
    "meet couples UK",
    "open minded dating UK",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-couples-in-uk/` },
  openGraph: {
    title: "Dating App for Couples and Singles in the UK | Vely",
    description:
      "Couples share one profile, singles choose who they see, and chat opens only after a mutual match. Free on Android.",
    url: `${SITE_URL}/dating-app-for-couples-in-uk/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Couples and Singles in the UK",
  slug: "dating-app-for-couples-in-uk",
  eyebrow: "UNITED KINGDOM",
  heroHeading: "A UK dating app where couples",
  heroHighlight: "and singles share one feed.",
  heroSubtitle: "Use Vely on your own or as a couple with a joint profile. You only chat with people who liked you back, and you can block or report anyone from their profile or the chat.",
  statValue: "1",
  statLabel: "Shared profile per couple, run by both partners",
  whyHeading: "Why UK members pick Vely.",
  benefits: [
    {
      icon: "compass",
      title: "Distances in km",
      text: "Vely shows distance in kilometres. The default search of 50 km is roughly 31 miles. If you live somewhere rural, widen it from the filters.",
    },
    {
      icon: "heart",
      title: "Couples of every make-up",
      text: "A couple can be a man and a woman, two men or two women. Singles choose whether to see singles, couples or both.",
    },
    {
      icon: "shield",
      title: "Private until it is mutual",
      text: "Nobody sees your like unless they like you too, and there is no way to pay to message first.",
    },
  ],
  steps: [
    {
      title: "Get it on Google Play",
      text: "Vely is on Android in the UK. The iPhone app is planned, not released.",
    },
    {
      title: "Set up your profile",
      text: "Add photos, interests and what you want. Couples add both partners; when the partner confirms, the profile gets a Couple verified badge.",
    },
    {
      title: "Match and chat",
      text: "A chat opens after a mutual like. Many people do a quick video call before they meet.",
    },
  ],
  contentSections: [
    {
      heading: "Where to report problems in the UK",
      paragraphs: [
        "Report and block the profile in Vely first. Then use the right service for what happened.",
        "Immediate danger: 999. Non-emergency police: 101, which is also the number for fraud in Scotland.",
        "Fraud and romance scams in England, Wales and Northern Ireland: Report Fraud, which replaced Action Fraud in December 2025, at reportfraud.police.uk or 0300 123 2040.",
        "Intimate images shared, or threatened, without consent: the Revenge Porn Helpline on 0345 6000 459, for adults 18 and over.",
        "Domestic abuse: the National Domestic Abuse Helpline, free and open 24 hours, on 0808 2000 247.",
      ],
    },
    {
      heading: "Looking at Feeld or 3Fun as well?",
      paragraphs: [
        "We have written plain comparisons of Vely with Feeld and with 3Fun, with features and prices checked in December 2026. Read them before you choose, and check each app's current prices before you pay.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/feeld-alternative/",
      label: "Vely as a Feeld alternative",
    },
    {
      href: "/3fun-alternative/",
      label: "Vely as a 3Fun alternative",
    },
    {
      href: "/dating-app-for-married-couples/",
      label: "Dating app for married couples",
    },
    {
      href: "/dating-tips-for-introverts/",
      label: "Dating tips for introverts",
    },
  ],
  faqs: [
    {
      question: "Is Vely free in the UK?",
      answer: "Yes to download and use. Discovery, matching and chat cost nothing, and free members get 30 likes a day. Premium plans run for 1 week, 1 month, 3 months or 6 months, and Google Play shows the price in pounds before you buy.",
    },
    {
      question: "Can singles in the UK meet couples?",
      answer: "Yes. In discovery settings a single can show singles, couples or both.",
    },
    {
      question: "Does Vely work outside London?",
      answer: "Yes, anywhere in the UK you can install it. In quieter areas, widen the distance filter. When you run out of profiles, the app offers to expand the search.",
    },
    {
      question: "Who can see who liked them for free?",
      answer: "Single women and couples that include a woman. Everyone else sees their likes with Premium.",
    },
  ],
  ctaHeading: "Try Vely in the UK.",
  ctaText: "Free on Android, for singles and couples. Chat only after a mutual match.",
};

export default function DatingAppForCouplesInUKPage() {
  return <SeoPage config={config} />;
}
