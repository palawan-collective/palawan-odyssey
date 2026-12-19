import type { Metadata } from "next";
import { EditorialStudio } from "@/components/editorial-studio";
import { getAgentConfig } from "@/lib/agent-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editorial Research Studio",
  description: "Private research and review workspace for Palawan Collective editorial notes.",
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  const agent = await getAgentConfig();
  return (
    <EditorialStudio
      adminConfigured={Boolean(process.env.EDITORIAL_ADMIN_TOKEN && process.env.EDITORIAL_ADMIN_TOKEN.length >= 24)}
      openRouterConfigured={Boolean(agent.openRouterApiKey)}
      openRouterModel={agent.model}
      localConfigured={Boolean(agent.localBaseUrl)}
      localBaseUrl={agent.localBaseUrl}
      localModel={agent.localModel}
      defaultProvider={agent.provider}
      agentEnabled={agent.enabled}
      agentPaused={agent.paused}
    />
  );
}
