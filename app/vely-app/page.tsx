import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage, type SeoPageConfig } from "@/components/seo-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Vely App: What It Is, Pricing, Premium and How It Works",
  description:
    "Vely is a free Android dating app for singles and couples. Key facts in one place: what is free, Vely Premium plans, the invite-a-friend free week, safety and how to download it.",
  keywords: [
    "Vely",
    "Vely app",
    "what is Vely",
    "download Vely app",
    "Vely dating app",
    "Vely dating",
    "join Vely",
    "joinvely",
    "Vely Google Play",
    "open minded dating app",
    "dating app for singles and couples",
  ],
  alternates: { canonical: `${SITE_URL}/vely-app/` },
  openGraph: {
    title: "Vely App Download - Dating for Singles & Couples",
    description:
      "Download Vely on Google Play for open-minded dating, GPS discovery, mutual matching, and real-time chat.",
    url: `${SITE_URL}/vely-app/`,
  },
});

const config: SeoPageConfig = {
  breadcrumb: "Vely App",
  slug: "vely-app",
  eyebrow: "VELY APP DOWNLOAD",
  heroHeading: "Download Vely for",
  heroHighlight: "open-minded dating.",
  heroSubtitle:
    "Vely is an Android dating app for singles and couples who want nearby, mutual connections. Create your profile, discover people around you, match when interest is mutual, and chat in the app.",
  statValue: "Android",
  statLabel: "Available now on Google Play",
  whyHeading: "What you can do in the Vely app.",
  benefits: [
    {
      icon: "compass",
      title: "Meet people nearby",
      text: "Use GPS-based discovery to find singles and couples around your city, with preferences that keep the feed relevant.",
    },
    {
      icon: "heart",
      title: "Create a single or couple profile",
      text: "Vely supports individual profiles and joint couple profiles, so you can show up in the app the way you actually date.",
    },
    {
      icon: "shield",
      title: "Control every connection",
      text: "Likes stay private until both sides are interested. Blocking, reporting, and adults-only rules help keep the experience safer.",
    },
  ],
  contentSections: [
    {
      heading: "What is Vely?",
      paragraphs: [
        "Vely is a dating and social discovery app for singles and couples, made by MettaAi and available on Android through Google Play (package name com.vely.app). It is free to download and free to use for discovery, matching and chat. The official website is joinvely.com, and the app is sometimes written as Vely Dating or Join Vely.",
        "What makes Vely different from a standard dating app is that it treats couples as first-class users. Two partners can create one joint profile, discover other couples or singles together, and chat from the same account. Singles choose whether they want to meet singles, couples or both, so everyone you see has opted in to the same kind of connection.",
      ],
    },
    {
      heading: "How Vely works",
      paragraphs: [
        "Discovery is location-based: you set a distance and Vely shows people inside it. Likes are private. A chat opens only when both sides have liked each other, which keeps unsolicited messages out of your inbox. Profiles are for adults only, couple profiles can verify the partner, and blocking and reporting are one tap away. Free members get 30 likes a day. An optional Premium subscription adds unlimited likes, priority matching and lets you see who liked you; single women and couples with a woman see who liked them free.",
        "Vely is strongest today in India, the United States, Canada, the United Kingdom, Australia, the Philippines and Ghana, and works anywhere you can install it from Google Play. An iOS version is planned but not yet available.",
      ],
    },
  ],
  comparisonTable: {
    "heading": "Vely at a glance",
    "intro": "Facts about the Vely app, checked against the current app (version 1.0.31) in December 2026. Prices are shown in Google Play in your local currency.",
    "columns": [
      "",
      "Details"
    ],
    "rows": [
      [
        "What it is",
        "A dating and social discovery app for singles and couples, made by MettaAi"
      ],
      [
        "Who it is for",
        "Adults 18+: singles, and couples (man and woman, two men, or two women) who share one profile"
      ],
      [
        "Phones",
        "Android, on Google Play (package com.vely.app). iPhone: planned, not available yet"
      ],
      [
        "Price",
        "Free to download. Discovery, matching and messaging are free"
      ],
      [
        "Free likes",
        "30 likes a day on the free plan"
      ],
      [
        "How chat starts",
        "Likes are private. A chat opens only after both people like each other; nobody can pay to message you first"
      ],
      [
        "See who liked you",
        "Free for single women and couples with a woman. Everyone else needs Premium"
      ],
      [
        "Vely Premium",
        "See who liked you, like them back instantly, unlimited likes, priority matching (shown higher in discovery) and priority support"
      ],
      [
        "Premium plans",
        "1 week, 1 month, 3 months or 6 months. Weekly and monthly plans renew until you cancel in Google Play"
      ],
      [
        "Boost",
        "A one-time purchase that shows your profile first to people nearby for 3 hours"
      ],
      [
        "Invite friends",
        "You and a friend you invite each get your first week of Premium free on a weekly or monthly plan, once per person. Google Play bills the plan after 7 days unless you cancel"
      ],
      [
        "Safety",
        "18+ age check at sign-up, partner confirmation for couple profiles (Couple verified badge), block and report on every profile and chat"
      ],
      [
        "Delete your account",
        "In the app: Settings, Delete Account. Delete now, or schedule deletion in 30 days and cancel any time before then"
      ],
      [
        "Support",
        "hello@joinvely.com or the form at joinvely.com/support"
      ]
    ]
  },
  relatedLinks: [
    { href: "/dating-app-for-couples/", label: "Vely for couples" },
    { href: "/singles-and-couples-dating-app/", label: "Vely for singles and couples" },
    { href: "/safety/", label: "Safety on Vely" },
    { href: "/about/", label: "About Vely" },
    { href: "/support/", label: "Vely support" },
  ],
  steps: [
    {
      title: "Install Vely from Google Play",
      text: "Use the Google Play download button on this page to install the official Vely Android app.",
    },
    {
      title: "Set up your profile",
      text: "Choose a single or couple profile, add photos and interests, and set your discovery preferences.",
    },
    {
      title: "Match and chat",
      text: "Browse nearby profiles, like privately, and start a chat only when the interest is mutual.",
    },
  ],
  faqs: [
    {
      question: "What is the Vely app?",
      answer:
        "Vely is a free Android dating app for singles and couples. It offers joint couple profiles, GPS-based discovery, private likes, chat after a mutual match, and built-in safety tools. It is made by MettaAi and its website is joinvely.com.",
    },
    {
      question: "Where can I download the Vely app?",
      answer:
        "You can download Vely on Android from Google Play. The official package is com.vely.app.",
    },
    {
      question: "Is Vely available on Android?",
      answer:
        "Yes. Vely is currently available for Android through Google Play.",
    },
    {
      question: "Is Vely available on iPhone?",
      answer:
        "Vely for iOS is planned, but the current public app download is for Android.",
    },
    {
      question: "Is Vely for singles or couples?",
      answer:
        "Vely is built for both singles and couples. Couples can create a joint profile, and singles can discover people based on their preferences.",
    },
    {
      question: "Is Vely free to download?",
      answer:
        "Yes. Vely is free to download on Android. Core discovery, matching, and messaging features are free, with optional premium features available.",
    },
    {
      question: "What does Vely Premium include and how much does it cost?",
      answer:
        "Vely Premium adds see who liked you, like them back instantly, unlimited likes, priority matching and priority support. You can choose a 1-week, 1-month, 3-month or 6-month plan; Google Play shows the price in your local currency. Weekly and monthly plans renew until you cancel in Google Play.",
    },
    {
      question: "How does the invite-a-friend free week work?",
      answer:
        "Share your invite link from the Invite friends screen in the app. When your friend joins with it, you and your friend each get your first week of Premium free on a weekly or monthly plan. The free week is once per person. Google Play bills the plan when the 7 days end unless you cancel before then.",
    },
    {
      question: "Who can see who liked them for free?",
      answer:
        "Single women and couples with a woman see who liked them free. Everyone else can see their likes with Vely Premium.",
    },
    {
      question: "How many likes do I get for free?",
      answer:
        "Free members get 30 likes a day. Premium members get unlimited likes.",
    },
    {
      question: "What is a Boost on Vely?",
      answer:
        "A Boost is a one-time purchase that shows your profile first to people nearby for 3 hours. If you buy another while one is running, it starts when the first one ends.",
    },
    {
      question: "Can someone message me before we match?",
      answer:
        "No. Likes are private, and a chat opens only when both people have liked each other. There is no paid way to message someone first.",
    },
    {
      question: "How do I delete my Vely account?",
      answer:
        "In the app, go to Settings, then Delete Account. You can delete it straight away, or schedule deletion in 30 days and cancel any time before then. You can also follow the steps at joinvely.com/delete-account.",
    },
  ],
  ctaHeading: "Get the Vely app on Android.",
  ctaText:
    "Download Vely from Google Play and start discovering open-minded singles and couples nearby.",
};

export default function VelyAppPage() {
  return <SeoPage config={config} />;
}
