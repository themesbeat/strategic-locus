import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
  separator?: "chevron" | "slash";
  className?: string;
}

export function Breadcrumbs({
  items,
  light = false,
  separator = "chevron",
  className = "mb-4",
}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
          light ? "text-white/75" : "text-[var(--color-text-secondary)]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors hover:underline ${
              light ? "hover:text-white" : "hover:text-foreground"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {separator === "slash" ? (
                <span aria-hidden="true" className="opacity-50">
                  /
                </span>
              ) : (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 opacity-60"
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors hover:underline ${
                    light ? "hover:text-white" : "hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast
                      ? light
                        ? "font-medium text-[#D5B982]"
                        : "font-medium text-foreground"
                      : undefined
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
