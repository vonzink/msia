export type NavigationItem = Readonly<{
  label: string;
  href: string;
}>;

export const publicNavigation = [
  { label: "Personal Insurance", href: "/personal-insurance" },
  { label: "Business Insurance", href: "/business-insurance" },
  { label: "Client Service", href: "/service" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
] as const satisfies readonly NavigationItem[];

export const serviceNavigation = [
  { label: "Client Service Center", href: "/service" },
  { label: "Claims guidance", href: "/service/claims" },
  { label: "Payment guidance", href: "/service/payments" },
  { label: "Policy changes", href: "/service/policy-changes" },
  { label: "Client Login", href: "/client-login" },
] as const satisfies readonly NavigationItem[];

export const legalNavigation = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
] as const satisfies readonly NavigationItem[];
