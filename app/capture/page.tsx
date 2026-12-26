import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { CaptureSimulator } from "@/components/organisms/CaptureSimulator";

export default function CapturePage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Interactive Hero Flow"
        title={
          <>
            Live Lead{" "}
            <span className="font-serif italic font-normal text-primary text-[1.1em]">
              Capture
            </span>
          </>
        }
        description="Submit a real-feeling Indian home-interior inquiry or generate one randomly, then watch AI score, assign, and send an instant WhatsApp reply."
      />
      <CaptureSimulator />
    </AppShell>
  );
}
