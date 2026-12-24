export type SiteValueStatus = "confirmed" | "pending";

export type SiteValue<T> = Readonly<{
  value: T | null;
  status: SiteValueStatus;
}>;

export const siteIdentity = {
  name: "Baizron Technology",
} as const;

export const siteNavigation = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceNavigation = [
  {
    label: "Website Development & Landing Pages",
    href: "/services/website-development",
  },
  {
    label: "Web Applications & E-Commerce",
    href: "/services/web-applications",
  },
  { label: "SEO", href: "/services/seo" },
  {
    label: "Website Redesign & Maintenance",
    href: "/services/website-maintenance",
  },
] as const;

export const siteQuoteCta = {
  label: "Request a Quote",
  href: "/request-a-quote",
} as const;

const pendingValue = <T>(): SiteValue<T> => ({
  value: null,
  status: "pending",
});

export const siteConfig = {
  phone: pendingValue<string>(),
  email: pendingValue<string>(),
  whatsappMessage: pendingValue<string>(),
  workingHours: pendingValue<string>(),
  firstReplyTarget: pendingValue<string>(),
  retentionPeriod: pendingValue<string>(),
  demoList: pendingValue<readonly string[]>(),
  confirmedServices: pendingValue<readonly string[]>(),
  heroContentApproval: pendingValue<string>(),
} satisfies Readonly<Record<string, SiteValue<unknown>>>;

export function getConfirmedValue<T>(setting: SiteValue<T>): T | null {
  return setting.status === "confirmed" ? setting.value : null;
}

export function getPendingSiteValues(
  config: Readonly<Record<string, SiteValue<unknown>>> = siteConfig,
): string[] {
  return Object.entries(config)
    .filter(
      ([, setting]) => setting.status === "pending" || setting.value === null,
    )
    .map(([key]) => key);
}
