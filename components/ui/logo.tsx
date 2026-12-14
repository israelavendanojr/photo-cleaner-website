import Image from "next/image";

import { cn } from "@/lib/cn";
import appIcon from "@/public/bristle-icon.png";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      {/* Decorative: the wordmark beside it, and the link's label, name the app. */}
      <Image
        src={appIcon}
        alt=""
        width={34}
        height={34}
        priority
        className="size-8.5 rounded-app-icon"
      />
      <span className="font-serif text-wordmark font-medium">Bristle</span>
    </span>
  );
}
