import type { ReactNode } from "react";

import { ArrowUpIcon, CheckIcon, TrashIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Delete / Later / Keep buttons under the card stack, as the app's CircleActionButton draws them. */
export function ActionBar() {
  return (
    <div className="absolute inset-x-0 top-146 flex items-start justify-center gap-7">
      <ActionButton label="Delete" className="size-17 bg-accent-soft text-accent">
        <TrashIcon size={26} />
      </ActionButton>
      <ActionButton
        label="Later"
        lowered
        className="size-13 border-control border-outline bg-surface text-ink"
      >
        <ArrowUpIcon size={20} strokeWidth={1.9} />
      </ActionButton>
      <ActionButton label="Keep" className="size-17 bg-ink text-white">
        <CheckIcon size={26} strokeWidth={1.9} />
      </ActionButton>
    </div>
  );
}

function ActionButton({
  label,
  className,
  lowered = false,
  children,
}: {
  label: string;
  /** Size and colors of the circle. */
  className: string;
  /** The smaller center button sits 8 px lower, as in the app. */
  lowered?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-1.5", lowered && "mt-2")}>
      <div className={cn("flex items-center justify-center rounded-pill", className)}>
        {children}
      </div>
      <span className="text-micro text-ink-muted">{label}</span>
    </div>
  );
}

/** Feed / Library pill tab bar: text only, as the app's PillTabBar draws it. */
export function TabBar() {
  return (
    <div className="absolute bottom-6.5 left-1/2 flex -translate-x-1/2 gap-1 rounded-pill border border-line bg-surface p-1.5 shadow-app-soft">
      <div className="flex h-12 items-center rounded-pill bg-ink px-5.5 text-body font-semibold text-white">
        Feed
      </div>
      <div className="flex h-12 items-center rounded-pill px-5.5 text-body font-semibold text-ink-muted">
        Library
      </div>
    </div>
  );
}
