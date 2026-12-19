import type { Metadata } from "next";
import { SiteAdmin } from "@/components/site-admin";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Site Administration",
  description: "Private content-management workspace for Palawan Collective.",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const initialContent = await getSiteContent();
  return (
    <SiteAdmin
      adminConfigured={Boolean(process.env.EDITORIAL_ADMIN_TOKEN && process.env.EDITORIAL_ADMIN_TOKEN.length >= 24)}
      initialContent={initialContent}
      updated={{}}
    />
  );
}
