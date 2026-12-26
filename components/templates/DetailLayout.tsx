import { type ReactNode } from "react";

export function DetailLayout({
  left,
  center,
  right,
}: {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <div className="space-y-5 xl:col-span-4">{left}</div>
      <div className="space-y-5 xl:col-span-5">{center}</div>
      <div className="space-y-5 xl:col-span-3">{right}</div>
    </div>
  );
}
