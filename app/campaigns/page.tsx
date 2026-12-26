import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { CampaignList } from "@/components/organisms/CampaignList";

export default function CampaignsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Acquisition & ROI"
        title={
          <>
            Ad{" "}
            <span className="font-serif italic font-normal text-primary text-[1.1em]">
              Campaigns
            </span>
          </>
        }
        description="Monitor spend, CPL, qualified rate, and revenue return across Meta Lead Ads, Google Search, WhatsApp Broadcasts, and referrals."
      />
      <CampaignList />
    </AppShell>
  );
}
