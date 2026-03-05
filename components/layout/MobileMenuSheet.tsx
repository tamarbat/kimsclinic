"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Schedule", href: "/schedule" },
  { label: "Services", href: "/services" },
  { label: "Education", href: "/education" },
  { label: "Doctor", href: "/doctor" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export const MobileMenuSheet = () => (
  <Sheet>
    <SheetTrigger asChild>
      <Button variant="outline" size="sm" className="md:hidden">
        <Menu className="h-4 w-4" />
        Menu
      </Button>
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
  <SheetTitle>Kim&apos;s Acupuncture</SheetTitle>
      </SheetHeader>
      <nav className="mt-6 flex flex-col gap-4">
        {navItems.map((item) => (
          <SheetClose asChild key={item.href}>
            <Link href={item.href} className="text-base font-medium">
              {item.label}
            </Link>
          </SheetClose>
        ))}
      </nav>
      <div className="mt-8">
        <SheetClose asChild>
          <Button asChild className="w-full">
            <Link href="/schedule">Schedule</Link>
          </Button>
        </SheetClose>
      </div>
    </SheetContent>
  </Sheet>
);
