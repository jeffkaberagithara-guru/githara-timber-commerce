import Image from "next/image";
import Link from "next/link";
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
    <Link
      href="/"
      className={cn("inline-flex items-center", className)}
      aria-label="Githara Timber Co. home"
    >
      <Image
        src={src}
        alt="Githara Timber Co."
        width={210}
        height={36}
        priority
        className="h-9 w-auto"
      />
    </Link>
  );
}
