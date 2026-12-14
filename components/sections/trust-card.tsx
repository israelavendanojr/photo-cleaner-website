import type { ComponentType } from "react";

import { Card } from "@/components/ui/card";
import { LockIcon, TagIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type TrustPoint = {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: string;
};

const points: TrustPoint[] = [
  {
    icon: LockIcon,
    title: "Private by design",
    body: "Your photos never leave your iPhone. No account needed. We only collect anonymous usage counts, and you can turn those off.",
  },
  {
    icon: TagIcon,
    title: "Free to try",
    body: "Unlock everything with a one-time purchase, or monthly.",
  },
];

export function TrustCard({ className }: { className?: string }) {
  return (
    <Card className={cn("max-w-lead", className)}>
      <ul className="flex flex-col gap-4">
        {points.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex items-start gap-4">
            <Icon size={22} className="mt-px shrink-0 text-ink" />
            <div className="flex flex-col gap-1">
              <p className="text-title font-semibold text-ink">{title}</p>
              <p className="text-body text-ink-muted">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
