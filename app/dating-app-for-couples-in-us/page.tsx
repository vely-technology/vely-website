import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dating App for Couples and Singles in the US",
  description:
    "Vely is an Android dating app for couples and singles in the US: one shared couple profile, private likes, and chat only after a mutual match. Plus who to contact in the US if something goes wrong.",
  keywords: [
    "dating app for couples in US",
    "couples dating app USA",
    "dating app for singles in US",
    "meet couples near me US",
    "open minded dating app US",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-couples-in-us/` },
  openGraph: {
    title: "Dating App for Couples and Singles in the US | Vely",
    description:
      "One shared profile for couples, a choice for singles, and chat only after a mutual match. Free on Android.",
    url: `${SITE_URL}/dating-app-for-couples-in-us/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Couples and Singles in the US",
  slug: "dating-app-for-couples-in-us",
  eyebrow: "UNITED STATES",
  heroHeading: "Couples and singles,",
  heroHighlight: "on the same app in the US.",
  heroSubtitle: "Vely gives a couple one shared profile and lets singles decide whether they want to meet singles, couples or both. Likes stay private, and a chat only opens when the interest goes both ways.",
  statValue: "0",
  statLabel: "Ways to pay to message someone before you match",
  whyHeading: "What US couples and singles get on Vely.",
  benefits: [
    {
      icon: "compass",
      title: "Distance in kilometres, not miles",
      text: "Vely measures distance in km. The default search covers 50 km, about 31 miles, and you can widen it when your area is quiet. Profiles show how far away someone is, never where they are.",
    },
    {
      icon: "heart",
      title: "One profile for two partners",
      text: "A couple signs up together, adds both partners and appears in discovery as one profile. A man and a woman, two men or two women: all three are supported.",
    },
    {
      icon: "spark",
      title: "Nobody can pay to message you first",
      text: "There is no paid message button. Every conversation starts after both people have liked each other.",
    },
  ],
  steps: [
    {
      title: "Install it from Google Play",
      text: "Vely is Android-only for now. An iPhone version is planned but not out yet.",
    },
    {
      title: "Pick single or couple",
      text: "Singles set who they want to see. Couples add both partners, and when the second partner confirms, the profile gets a Couple verified badge.",
    },
    {
      title: "Like, match, then talk",
      text: "When the like is mutual, the chat opens. A short video call before meeting is a good habit.",
    },
  ],
  contentSections: [
    {
      heading: "Singles in the US who are curious about couples",
      paragraphs: [
        "A single can turn couples on in discovery settings, or keep to singles only. A couple's profile shows both partners, so you know who you are talking to before you match.",
        "Single women see who liked them for free. So do couples that include a woman. Everyone else sees their likes with Premium.",
      ],
    },
    {
      heading: "If something goes wrong in the US",
      paragraphs: [
        "Block and report the profile in the app first. The person can no longer reach you, and our team reviews the report.",
        "If you are in danger, call 911.",
        "Romance scams: report them to the Federal Trade Commission at ReportFraud.ftc.gov. Never send money, gift cards or crypto to someone you have not met.",
        "Abuse from a partner or a date: the National Domestic Violence Hotline is free and open 24/7. Call 1-800-799-7233 or text START to 88788.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/dating-app-for-couples/",
      label: "Dating app for couples",
    },
    {
      href: "/app-for-couples-looking-for-a-third/",
      label: "App for couples looking for a third",
    },
    {
      href: "/dating-tips-for-introverts/",
      label: "Dating tips for introverts",
    },
    {
      href: "/safety/",
      label: "Safety on Vely",
    },
  ],
  faqs: [
    {
      question: "Does Vely work everywhere in the US?",
      answer: "Yes, anywhere you can install it from Google Play. How many people you see depends on how many members are near you, so in smaller towns you may need to widen your distance.",
    },
    {
      question: "What is free, and what does Premium add?",
      answer: "Downloading, discovery, matching and messaging are free, with 30 likes a day. Premium adds unlimited likes, see who liked you, priority matching and priority support, on 1-week, 1-month, 3-month or 6-month plans. Google Play shows the price in US dollars before you pay.",
    },
    {
      question: "Is Vely only for open relationships?",
      answer: "No. Vely is for adults who are open-minded about how they connect. You decide what you are looking for, and the app does not assume.",
    },
    {
      question: "How old do I have to be?",
      answer: "18 or older. Vely checks age at sign-up and is for adults only.",
    },
  ],
  ctaHeading: "Try Vely in the US.",
  ctaText: "Free on Android. Create a single or couple profile and see who is nearby.",
};

export default function DatingAppForCouplesInUSPage() {
  return <SeoPage config={config} />;
}
