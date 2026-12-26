import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { LeadsTable } from "@/components/organisms/LeadsTable";
import { Button } from "@/components/atoms/Button";

export default function LeadsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="CRM Inbox"
        title={
          <>
            Leads{" "}
            <span className="font-serif italic font-normal text-primary text-[1.1em]">
              Inbox
            </span>
          </>
        }
        description="Press / to search instantly. Filter by stage, channel, AI band, or rep — bulk assign or export CSV in one click."
        actions={
          <Link href="/capture">
            <Button>
              <Sparkles className="h-4 w-4" />
              Capture New Lead
            </Button>
          </Link>
        }
      />
      <LeadsTable />
    </AppShell>
  );
}
