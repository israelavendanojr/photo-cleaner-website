import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/**
 * The landing page's one call to action: the TestFlight public link.
 * Wide screens also get a QR code, since a desktop visitor can't open the
 * link themselves. It's decorative for assistive tech: the link carries the
 * meaning.
 */
export function BetaCta({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-8", className)}>
      <div>
        <a href={site.testflightUrl} className={buttonVariants()}>
          Join the public beta
        </a>
        <p className="mt-hint ml-6 text-caption text-ink-muted">
          Opens in TestFlight, Apple&apos;s free app for testing betas.
        </p>
      </div>
      <div
        aria-hidden="true"
        className="hidden w-26 shrink-0 flex-col items-center gap-2 text-center lg:flex"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimize */}
        <img
          src="/beta-qr.svg"
          alt=""
          width={104}
          height={104}
          className="size-26 rounded-qr border border-line shadow-input"
        />
        <p className="text-caption text-ink-muted">Or scan with your iPhone.</p>
      </div>
    </div>
  );
}
