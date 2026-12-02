import Image from "next/image";

export default function BrandLogo({
  size = "md",
  theme = "light",
  showTagline = true,
  subtitle = "YOUR GOODS, OUR RESPONSIBILITY.",
}) {
  const isDark = theme === "dark";
  const imgSize =
    size === "lg"
      ? "h-12 w-12"
      : size === "sm"
      ? "h-9 w-9"
      : "h-11 w-11";

  return (
    <span className="inline-flex items-center gap-3 text-left">
      <span
        className={`relative shrink-0 overflow-hidden rounded-full shadow-sm ring-2 ${
          isDark ? "ring-white/20" : "ring-red-100"
        } ${imgSize}`}
      >
        <Image
          src="/images/logo-circle.png"
          alt="Trans V Relocation logo"
          fill
          preload={true}
          sizes="56px"
          className="object-contain"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`text-sm font-extrabold uppercase tracking-tight sm:text-base ${
            isDark ? "text-white" : "text-[#111827]"
          }`}
        >
          Trans V <span className={isDark ? "text-[#ff4d5a]" : "text-[#d90416]"}>Relocation</span>
        </span>
        {showTagline ? (
          <span
            className={`text-[10px] font-bold tracking-wider uppercase ${
              isDark ? "text-slate-300" : "text-slate-500"
            }`}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
