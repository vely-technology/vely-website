import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

const SLUG = "app-for-couples-looking-for-a-third";

export const metadata: Metadata = pageMetadata({
  title: "Best App for Couples Looking for a Third (2026)",
  description:
    "Looking for a third as a couple? Compare Vely, Feeld and 3Fun on couple profiles, who can message you, what is free and verification.",
  keywords: [
    "app for couples looking for a third",
    "best app for couples looking for a third",
    "couples looking for a third",
    "safest app to find a third",
    "app for couples and singles",
  ],
  alternates: { canonical: `${SITE_URL}/${SLUG}/` },
  openGraph: {
    title: "App for Couples Looking for a Third | Vely",
    description:
      "One shared couple profile, chat only after a mutual match, and partner-confirmed couple profiles. How Vely compares with Feeld and 3Fun.",
    url: `${SITE_URL}/${SLUG}/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "App for Couples Looking for a Third",
  slug: SLUG,
  eyebrow: "FOR COUPLES",
  heroHeading: "An app for couples looking for a third,",
  heroHighlight: "built around consent.",
  heroSubtitle:
    "On Vely, a couple shares one profile and meets singles and couples nearby. Likes stay private and a chat opens only when both sides like each other, so nobody is messaged without wanting it.",
  statValue: "1",
  statLabel: "Shared profile per couple",
  whyHeading: "Why couples use Vely to meet a third",
  benefits: [
    {
      icon: "heart",
      title: "One profile for both of you",
      text: "A couple (man and woman, two men or two women) creates one shared profile and discovers together, so a single person always knows they are talking to both partners.",
    },
    {
      icon: "shield",
      title: "No messages before a match",
      text: "Nobody can message you first, and there is no paid way to do it. A conversation opens only after a mutual like.",
    },
    {
      icon: "spark",
      title: "Partner-confirmed couple profiles",
      text: "Your partner can confirm the couple profile, and confirmed couples show a Couple verified badge. Everyone passes an 18+ age check at sign-up.",
    },
  ],
  contentSections: [
    {
      heading: "What to look for in an app when you are looking for a third",
      paragraphs: [
        "The best app for a couple looking for a third is one where the other person can see clearly that you are a couple, where nobody gets messages they did not ask for, and where you can tell whether a couple profile is real. Size matters too: the bigger apps have more people, especially in large cities.",
        "Vely is built around those first three points. A couple shares one profile, likes are private until they are mutual, and partners can confirm the couple profile to get a Couple verified badge. It is smaller and newer than Feeld or 3Fun, and it is Android only for now.",
      ],
    },
    {
      heading: "Respect comes first",
      paragraphs: [
        "A third person is an equal, not an add-on. Say early what kind of connection you are open to, from friendship to dating, and let the other person set their own pace and boundaries. Agree on privacy between the two of you before you match with anyone.",
        "Keep the first conversations in the app, meet in a public place, and make sure everyone can leave comfortably. On Vely you can block or report any profile or chat at any time.",
      ],
    },
    {
      heading: "When another app may suit you better",
      paragraphs: [
        "Choose Feeld if you use an iPhone, want the largest community, or want each partner to keep a separate profile and link them. Choose 3Fun if you want group chats or a web version. Choose Vely if you want one shared couple profile, no messages before a match, and core features free on Android.",
      ],
    },
  ],
  comparisonTable: {
    heading: "Vely vs Feeld vs 3Fun for couples looking for a third",
    intro:
      "Facts from each app's own website, help pages and app store listing, checked in December 2026. Features and prices change, so check the app before you pay.",
    columns: ["", "Vely", "Feeld", "3Fun"],
    rows: [
      ["Couple profile", "One shared profile", "Separate profiles, linked as a Constellation (up to 5)", "Share one couple account or link two"],
      ["Messages before a match", "Not possible", "Paid Pings to get noticed", "VIP can send 5 Pokes a week before matching"],
      ["See who liked you", "Free for single women and couples with a woman; Premium for others", "Paid Majestic membership", "Not stated by 3Fun"],
      ["Verification", "18+ age check; partner confirmation with Couple verified badge", "Biometric verification and Verified badge", "Photo verification and manual review"],
      ["Group chats", "No", "Yes", "Yes"],
      ["Platforms", "Android (iPhone planned)", "iPhone and Android", "iPhone, Android and web"],
    ],
  },
  relatedLinks: [
    { href: "/blog/how-to-find-a-third-partner-respectfully/", label: "How to find a third partner respectfully" },
    { href: "/feeld-alternative/", label: "Vely vs Feeld" },
    { href: "/3fun-alternative/", label: "Vely vs 3Fun" },
    { href: "/blog/what-is-unicorn-hunting/", label: "What is unicorn hunting?" },
    { href: "/vely-app/", label: "Vely at a glance: pricing and features" },
  ],
  steps: [
    {
      title: "Create your couple profile",
      text: "Sign up, choose couple, and add your partner's details. Invite your partner to confirm the profile.",
    },
    {
      title: "Discover singles and couples nearby",
      text: "Set a distance and say what kind of connection you are open to. Like the profiles that fit.",
    },
    {
      title: "Chat after a mutual match",
      text: "When they like you back, the chat opens. Take it at a pace that works for all of you.",
    },
  ],
  // Guide page: Article schema. datePublished = first commit, dateModified = sitemap lastmod.
  article: { headline: "Best App for Couples Looking for a Third (2026)", datePublished: "2026-12-19", dateModified: "2026-12-19" },
  faqs: [
    {
      question: "What is the best app for couples looking for a third?",
      answer:
        "It depends on what matters to you. Feeld has the largest community and works on iPhone and Android. 3Fun focuses on couples and singles and has group chats. Vely is a free Android app where a couple shares one profile and chat opens only after a mutual match.",
    },
    {
      question: "Can a couple share one profile on Vely?",
      answer:
        "Yes. A couple (man and woman, two men or two women) creates one shared profile. Your partner can confirm it, and confirmed couples show a Couple verified badge.",
    },
    {
      question: "Can someone message us before we match?",
      answer:
        "No. Likes are private, and a chat opens only when both sides have liked each other. There is no paid way to message first.",
    },
    {
      question: "Is Vely free for couples?",
      answer:
        "Discovery, matching and messaging are free, with 30 likes a day. Couples with a woman can see who liked them for free. Vely Premium adds unlimited likes and priority matching, with plans from one week to six months.",
    },
    {
      question: "Is Vely available outside India?",
      answer:
        "Yes. Vely isn't limited to India: discovery shows singles and couples near you, wherever you use it. It is on Google Play now, and an iPhone version is planned.",
    },
  ],
  ctaHeading: "Meet a third, on your terms.",
  ctaText: "Download Vely free on Android: one shared couple profile and chat only after a mutual match.",
};

export default function AppForCouplesLookingForAThirdPage() {
  return <SeoPage config={config} />;
}
