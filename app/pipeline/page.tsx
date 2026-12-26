import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { KanbanBoard } from "@/components/organisms/KanbanBoard";
import { Button } from "@/components/atoms/Button";

export default function PipelinePage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Deal Progression"
        title={
          <>
            Sales{" "}
            <span className="font-serif italic font-normal text-primary text-[1.1em]">
              Pipeline
            </span>
          </>
        }
        description="Drag leads across stages or use the quick dropdown on any card. Moving to Won triggers confetti and updates Dashboard revenue live."
        actions={
          <Link href="/capture">
            <Button>
              <Sparkles className="h-4 w-4" />
              Add Live Lead
            </Button>
          </Link>
        }
      />
      <KanbanBoard />
    </AppShell>
  );
}
