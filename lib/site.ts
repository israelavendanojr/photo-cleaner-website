export const site = {
  name: "Bristle",
  tagline: "Lighten your library.",
  description:
    "Clear the photos and videos you don't need, one easy swipe at a time. Bristle finds duplicates, similar shots, screenshots and big videos on your iPhone. Now in public beta.",
  url: "https://getbristle.app",
  testflightUrl: "https://testflight.apple.com/join/pY3we6xZ",
  supportEmail: "support@getbristle.app",
  status: "Public beta on iPhone",
  footerNote: "",
  // Static so pages stay fully prerendered; bump yearly.
  copyrightYear: 2026,
} as const;

/** Footer links. `external` ones open in a new tab. */
export const navLinks: readonly { href: string; label: string; external?: boolean }[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/support", label: "Support" },
  { href: site.testflightUrl, label: "Join the beta", external: true },
];
