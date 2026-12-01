import Image from "next/image";

type BrandLogoProps = {
  size?: "header" | "footer";
};

export function BrandLogo({ size = "header" }: BrandLogoProps) {
  const isFooter = size === "footer";
  return (
    <Image
      src="/images/cunnectit-rounded-orange-logo.png"
      alt="Cunnect IT"
      width={2172}
      height={724}
      priority={!isFooter}
      sizes={isFooter ? "300px" : "220px"}
      className={isFooter
        ? "h-auto w-[260px] object-contain sm:w-[300px]"
        : "h-auto w-[170px] object-contain sm:w-[220px]"}
    />
  );
}
