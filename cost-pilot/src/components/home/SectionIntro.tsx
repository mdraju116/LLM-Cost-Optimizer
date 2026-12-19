type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionIntroProps) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-[610px]`}>
      <p className="mb-3 text-[10px] font-bold tracking-[0.19em] text-[#789254] uppercase">
        {eyebrow}
      </p>
      <h2 className="text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.065em] text-[#1c2a21]">
        {title}
      </h2>
      <p className="mt-4 text-[14px] leading-7 text-[#758178]">{description}</p>
    </div>
  );
}
