import Image from "next/image";
import { cn } from "@/lib/utils";

export function Wordmark({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const src =
    tone === "light" ? "/brand/githara-wordmark-light.svg" : "/brand/githara-wordmark.svg";
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src={src}
        alt="Githara Timber Co."
        width={210}
        height={36}
        priority
        className="h-auto w-[100px] min-[360px]:w-[120px] min-[400px]:w-[144px] sm:w-[168px] lg:w-[190px] xl:w-[210px]"
      />
    </span>
  );
}
