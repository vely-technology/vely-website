import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";
import { competitorPages } from "@/lib/competitor-pages";
import { SITE_URL } from "@/lib/site";
export const metadata: Metadata = pageMetadata({ title: "3Fun Alternative: Vely vs 3Fun Compared (2026)", description: "Vely vs 3Fun side by side: couple profiles, who can message you, what is free, paid plans and safety. A free 3Fun alternative for singles and couples on Android.", keywords: ["3Fun alternative", "apps like 3Fun", "Vely vs 3Fun", "3Fun alternative for couples"], alternates: { canonical: `${SITE_URL}/3fun-alternative/` } });
export default function Page() { return <SeoPage config={competitorPages.threefun} />; }
