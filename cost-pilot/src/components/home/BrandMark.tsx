import Link from "next/link";
import { Workflow } from "lucide-react";

export function BrandMark() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 text-[#17231f]"
      aria-label="Cost Pilot home"
    >
      <span className="relative grid size-9 place-items-center rounded-xl bg-[#c8f36a] text-[#17231f] shadow-[0_4px_14px_rgba(137,190,53,0.2)]">
        <Workflow size={19} strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.04em]">
        Cost<span className="font-normal"> Pilot</span>
      </span>
    </Link>
  );
}
