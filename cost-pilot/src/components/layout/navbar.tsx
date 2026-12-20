import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "../home/BrandMark";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e9ede7] bg-[#fbfcf9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-19 max-w-295 items-center justify-between px-5 sm:px-8 lg:px-10">
        <BrandMark />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <Link href="/calculator" className="text-[13px] font-medium text-[#68756c] transition-colors hover:text-[#1c2a21]">Calculator</Link>
          <Link href="/report/demo" className="text-[13px] font-medium text-[#68756c] transition-colors hover:text-[#1c2a21]">Sample report</Link>
          <Link href="/#how-it-works" className="text-[13px] font-medium text-[#68756c] transition-colors hover:text-[#1c2a21]">How it works</Link>
          <Link href="/#optimisation" className="text-[13px] font-medium text-[#68756c] transition-colors hover:text-[#1c2a21]">Optimisation</Link>
          <Link href="/#faq" className="text-[13px] font-medium text-[#68756c] transition-colors hover:text-[#1c2a21]">FAQ</Link>
        </nav>
        <Button
          href="/calculator"
          className="h-10 rounded-full bg-[#1d2b22] px-5 text-[12px] font-semibold text-white shadow-sm hover:bg-[#314337]"
        >
          Get started <ArrowRight size={14} aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}
