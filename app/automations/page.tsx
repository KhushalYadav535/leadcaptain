import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { AutomationList } from "@/components/organisms/AutomationList";

export default function AutomationsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Workflow Engine"
        title={
          <>
            Smart{" "}
            <span className="font-serif italic font-normal text-primary text-[1.1em]">
              Automations
            </span>
          </>
        }
        description="Toggle rules on or off and edit message templates — changes immediately affect every new lead submitted in Live Capture."
      />
      <AutomationList />
    </AppShell>
  );
}
