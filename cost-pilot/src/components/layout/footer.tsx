import { BrandMark } from "../home/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#e6ebe3] bg-white">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <BrandMark />
        <p className="text-[10px] text-[#8b968e]">Transparent estimates for teams building with language models.</p>
        <p className="text-[10px] text-[#9ba49c]">© {new Date().getFullYear()} Cost Pilot</p>
      </div>
    </footer>
  );
}
