import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";
import { competitorPages } from "@/lib/competitor-pages";
import { SITE_URL } from "@/lib/site";
export const metadata: Metadata = pageMetadata({ title: "Nymph Alternative: Vely vs Nymph Compared (2026)", description: "Vely vs Nymph side by side: couple profiles, who can message you, what is free, paid plans and safety. A free Nymph alternative for singles and couples on Android.", keywords: ["Nymph alternative", "apps like Nymph", "Vely vs Nymph", "Nymph dating app alternative"], alternates: { canonical: `${SITE_URL}/nymph-alternative/` } });
export default function Page() { return <SeoPage config={competitorPages.nymph} />; }
