import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dating App for Singles and Couples in Australia",
  description:
    "Vely is an Android dating app for singles and couples in Australia. Join alone or with a shared couple profile, like privately and chat only when it is mutual. Australian help contacts included.",
  keywords: [
    "dating app for singles in Australia",
    "dating app for couples in Australia",
    "couples dating app Australia",
    "meet couples Australia",
    "open minded dating Australia",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-couples-in-australia/` },
  openGraph: {
    title: "Dating App for Singles and Couples in Australia | Vely",
    description:
      "Join alone or as a couple, like privately and chat only when it is mutual. Free on Android.",
    url: `${SITE_URL}/dating-app-for-couples-in-australia/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Singles and Couples in Australia",
  slug: "dating-app-for-couples-in-australia",
  eyebrow: "AUSTRALIA",
  heroHeading: "Meet singles and couples",
  heroHighlight: "near you in Australia.",
  heroSubtitle: "Vely is an Android dating app for open-minded adults. Join on your own or as a couple with a shared profile, like people privately, and chat only when it is mutual.",
  statValue: "30",
  statLabel: "Free likes every day",
  whyHeading: "Why Australians try Vely.",
  benefits: [
    {
      icon: "compass",
      title: "Distance you control",
      text: "Discovery starts at 50 km and you can expand it. That helps in regional areas, where the next town can be a long drive away.",
    },
    {
      icon: "heart",
      title: "Singles who want to meet couples, and the reverse",
      text: "Singles choose singles, couples or both. Couples join as one profile, whether they are a man and a woman, two men or two women.",
    },
    {
      icon: "shield",
      title: "Mutual or nothing",
      text: "A like stays private until it is returned. No paid messages and no surprise inbox.",
    },
  ],
  steps: [
    {
      title: "Install on Android",
      text: "Get Vely from Google Play in Australia. An iPhone app is planned but not available.",
    },
    {
      title: "Build an honest profile",
      text: "Recent photos and one clear line about what you want get better matches. Couples add both partners and can earn the Couple verified badge.",
    },
    {
      title: "Chat after a match",
      text: "Get to know each other in the app, and video call before you meet.",
    },
  ],
  contentSections: [
    {
      heading: "Who to contact in Australia",
      paragraphs: [
        "Report and block the profile in Vely first.",
        "Emergency: 000.",
        "Dating and romance scams: report them to Scamwatch, which tracks scams and warns others, and to the police if you lost money.",
        "Intimate images shared, or threatened, without consent: report it to eSafety at esafety.gov.au/report. eSafety can investigate image-based abuse.",
        "Sexual, domestic or family violence: 1800RESPECT on 1800 737 732, or text 0458 737 732, 24/7.",
      ],
    },
    {
      heading: "Being blackmailed after a match?",
      paragraphs: [
        "If someone threatens to share images of you unless you pay, stop replying and do not pay. Keep screenshots, report the profile in Vely, then contact eSafety.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/feeld-alternative/",
      label: "Vely as a Feeld alternative",
    },
    {
      href: "/nymph-alternative/",
      label: "Vely as a Nymph alternative",
    },
    {
      href: "/dating-app-for-couples/",
      label: "Dating app for couples",
    },
    {
      href: "/safety/",
      label: "Safety on Vely",
    },
  ],
  faqs: [
    {
      question: "Is Vely free in Australia?",
      answer: "Yes. Free members get discovery, matching, chat and 30 likes a day. Premium adds unlimited likes, see who liked you, priority matching and priority support, and Google Play shows the price in Australian dollars.",
    },
    {
      question: "Is Vely for singles or only for couples?",
      answer: "Both. Vely was built for singles and couples, and each person chooses who they see.",
    },
    {
      question: "Is Vely an alternative to Feeld in Australia?",
      answer: "It is one option. Our Feeld comparison sets out the differences, with features and prices checked in December 2026.",
    },
    {
      question: "What is a Boost?",
      answer: "A one-time purchase that shows your profile first to people nearby for 3 hours.",
    },
  ],
  ctaHeading: "Try Vely in Australia.",
  ctaText: "Free on Android, for singles and couples.",
};

export default function DatingAppForCouplesInAustraliaPage() {
  return <SeoPage config={config} />;
}
