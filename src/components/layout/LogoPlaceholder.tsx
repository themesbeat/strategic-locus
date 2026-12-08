import Image from "next/image";
import Link from "next/link";

interface LogoPlaceholderProps {
  variant?: "light" | "dark";
}

/**
 * Official Strategic Locus logo (/public/logo/Strategic Locus.png).
 * Preserves original colours and proportions. On dark surfaces, rendered
 * inside a clean white badge so the original light-ground asset is never
 * recoloured or distorted.
 */
export function LogoPlaceholder({ variant = "light" }: LogoPlaceholderProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      aria-label="Strategic Locus Home"
    >
      <span
        className={
          isDark
            ? "inline-flex items-center rounded-lg bg-white px-3 py-1.5 shadow-xs"
            : "inline-flex items-center"
        }
      >
        <Image
          src="/logo/Strategic Locus.jpg"
          alt="Strategic Locus"
          width={290}
          height={156}
          priority
          className="h-14 w-auto object-contain sm:h-16"
        />
      </span>
    </Link>
  );
}
