import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dating App for Couples and Singles in Canada",
  description:
    "Vely is an Android dating app for couples and singles in Canada. Couples share one profile, likes are private, and chat opens after a mutual match. Note: the app is in English only.",
  keywords: [
    "dating app for couples in Canada",
    "couples dating app Canada",
    "dating app for singles in Canada",
    "meet couples Canada",
    "open minded dating Canada",
  ],
  alternates: { canonical: `${SITE_URL}/dating-app-for-couples-in-canada/` },
  openGraph: {
    title: "Dating App for Couples and Singles in Canada | Vely",
    description:
      "Couples share one profile and singles choose who they see. A conversation starts only after both say yes. Free on Android.",
    url: `${SITE_URL}/dating-app-for-couples-in-canada/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Dating App for Couples and Singles in Canada",
  slug: "dating-app-for-couples-in-canada",
  eyebrow: "CANADA",
  heroHeading: "Dating for couples and singles",
  heroHighlight: "from Vancouver to Halifax.",
  heroSubtitle: "Vely is an Android app where couples share one profile and singles decide who they want to meet. A conversation only starts after both sides say yes.",
  statValue: "50 km",
  statLabel: "Default search distance, which you can widen",
  whyHeading: "How Vely fits dating in Canada.",
  benefits: [
    {
      icon: "compass",
      title: "Made for long distances",
      text: "Towns in Canada can be far apart. Start with the 50 km default, and expand the search from the filters once you have seen everyone close by.",
    },
    {
      icon: "heart",
      title: "Couples and singles together",
      text: "A couple gets one joint profile, whether they are a man and a woman, two men or two women. A single picks singles, couples or both.",
    },
    {
      icon: "spark",
      title: "No cold messages",
      text: "Likes stay hidden until they are mutual, and nobody can pay to message you before you match.",
    },
  ],
  steps: [
    {
      title: "Download on Android",
      text: "Vely is on Google Play in Canada. There is no iPhone app yet.",
    },
    {
      title: "Choose your profile type",
      text: "Sign up as a single or as a couple. In a couple profile, the second partner confirms it to get the Couple verified badge.",
    },
    {
      title: "Match, then message",
      text: "When you like each other, the chat opens in the app.",
    },
  ],
  contentSections: [
    {
      heading: "English only, for now",
      paragraphs: [
        "The Vely app is in English. French is not available yet, which matters if you live in Quebec or prefer to date in French.",
        "You can still write your bio in French. Other members see it exactly as you wrote it, so it tells them which language to use with you.",
      ],
    },
    {
      heading: "Getting help in Canada",
      paragraphs: [
        "Block and report the profile in Vely so our team can act on it.",
        "Emergency: 911.",
        "Romance and online fraud: the Canadian Anti-Fraud Centre takes reports on 1-888-495-8501 or through its online system, even when no money was lost. If you sent money, call your bank straight away too.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/dating-app-for-couples/",
      label: "Dating app for couples",
    },
    {
      href: "/dating-app-for-married-couples/",
      label: "Dating app for married couples",
    },
    {
      href: "/safety/",
      label: "Safety on Vely",
    },
  ],
  faqs: [
    {
      question: "Is Vely free in Canada?",
      answer: "Discovery, matching and messaging are free, with 30 likes a day. Premium, on 1-week, 1-month, 3-month or 6-month plans, adds unlimited likes and see who liked you, priced in Canadian dollars in Google Play.",
    },
    {
      question: "Can I use Vely in French?",
      answer: "Not yet. The app is in English only.",
    },
    {
      question: "Do singles and couples see each other?",
      answer: "Only if they choose to. Singles pick singles, couples or both in their settings.",
    },
    {
      question: "What if nobody is near me?",
      answer: "Widen the distance filter. When you reach the end of the nearby profiles, Vely offers to expand the search.",
    },
    {
      question: "How do I delete my account?",
      answer: "In the app, go to Settings, then Delete Account. Delete it straight away, or schedule deletion in 30 days and cancel any time before then.",
    },
  ],
  ctaHeading: "Try Vely in Canada.",
  ctaText: "Free on Android. Join as a single or as a couple.",
};

export default function DatingAppForCouplesInCanadaPage() {
  return <SeoPage config={config} />;
}
