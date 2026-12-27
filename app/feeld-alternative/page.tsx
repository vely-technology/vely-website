import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";
import { competitorPages } from "@/lib/competitor-pages";
import { SITE_URL } from "@/lib/site";
export const metadata: Metadata = pageMetadata({ title: "Feeld Alternative: Vely vs Feeld Compared (2026)", description: "Vely vs Feeld side by side: couple profiles, who can message you, what is free, paid plans and safety. A free Feeld alternative for singles and couples on Android.", keywords: ["Feeld alternative", "apps like Feeld", "Vely vs Feeld", "Feeld alternative for couples"], alternates: { canonical: `${SITE_URL}/feeld-alternative/` } });
export default function Page() { return <SeoPage config={competitorPages.feeld} />; }
