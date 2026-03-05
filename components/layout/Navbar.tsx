import Link from "next/link";

import { Button } from "@/components/ui/button";
import { MobileMenuSheet } from "@/components/layout/MobileMenuSheet";

const navItems = [
  { label: "Schedule", href: "/schedule" },
  { label: "Services", href: "/services" },
  { label: "Education", href: "/education" },
  { label: "Doctor", href: "/doctor" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export const Navbar = () => (
  <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur">
    <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
      <Link href="/" className="text-lg font-semibold">
        Kim&apos;s Acupuncture
      </Link>
      <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="text-slate-600 hover:text-foreground">
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <Button asChild className="hidden md:inline-flex">
          <Link href="/schedule">Schedule</Link>
        </Button>
        <MobileMenuSheet />
      </div>
    </div>
  </header>
);
