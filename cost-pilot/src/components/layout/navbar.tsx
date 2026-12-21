"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/home/BrandMark";

const links = [
  { href: "/calculator", label: "Analyze Cost", route: "/calculator" },
  { href: "/report/demo", label: "Sample report", route: "/report/demo" },
  { href: "/#how-it-works", label: "How it works", route: "#how-it-works" },
  { href: "/#optimisation", label: "Optimisation", route: "#optimisation" },
  { href: "/#faq", label: "FAQ", route: "#faq" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  function isActive(route: (typeof links)[number]["route"]) {
    return route.startsWith("#") ? pathname === "/" && hash === route : pathname === route || (route === "/calculator" && pathname.startsWith("/calculator/"));
  }

  function linkClass(active: boolean) {
    return `rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors ${active ? "bg-[#edf5e5] text-[#385329]" : "text-[#68756c] hover:bg-[#f2f5ef] hover:text-[#1c2a21]"}`;
  }

  return <header className="sticky top-0 z-50 border-b border-[#e9ede7] bg-[#fbfcf9]/95 backdrop-blur-md">
    <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 sm:px-8 lg:px-10">
      <BrandMark />
      <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
        {links.map((link) => <Link key={link.href} href={link.href} aria-current={isActive(link.route) ? "page" : undefined} className={linkClass(isActive(link.route))}>{link.label}</Link>)}
      </nav>
      <div className="flex items-center gap-2">
        <Button href="/calculator" className="h-10 rounded-full bg-[#1d2b22] px-4 text-[12px] font-semibold text-white shadow-sm hover:bg-[#314337] sm:px-5">Analyze spend <ArrowRight size={14} aria-hidden="true" /></Button>
        <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-full border border-[#e2e9df] text-[#344138] md:hidden">{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </div>
    {menuOpen && <nav aria-label="Mobile navigation" className="border-t border-[#e9ede7] bg-[#fbfcf9] px-5 py-3 md:hidden"><div className="mx-auto flex max-w-[1180px] flex-col gap-1">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} aria-current={isActive(link.route) ? "page" : undefined} className={linkClass(isActive(link.route))}>{link.label}</Link>)}</div></nav>}
  </header>;
}
