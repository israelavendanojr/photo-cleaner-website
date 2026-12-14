import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/** The landing page's one call to action: the TestFlight public link. */
export function BetaCta({ className }: { className?: string }) {
  return (
    <div className={className}>
      <a href={site.testflightUrl} className={buttonVariants()}>
        Join the public beta
      </a>
      <p className={cn("mt-hint ml-6 text-caption text-ink-muted")}>
        Opens in TestFlight, Apple&apos;s free app for testing betas.
      </p>
    </div>
  );
}
