import type { ComponentProps, ReactNode } from "react";

export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-[min(1200px,90vw)]", className)} {...props} />;
}

export function Section({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("border-t border-line py-20 sm:py-[100px] lg:py-[140px]", className)} {...props} />;
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("mb-[22px] block text-[11px] leading-[1.4] font-medium tracking-[0.24em] text-sage uppercase", className)}>
      {children}
    </span>
  );
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("text-[clamp(38px,5vw,64px)]", className)}>{children}</h2>;
}

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mt-[22px] max-w-[520px] text-muted", className)}>{children}</p>;
}

/** Small uppercase text link with a sliding arrow. */
export function TextLink({ className, children, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "group inline-flex items-center gap-2.5 border-b border-current pb-1.5 text-xs leading-none font-medium tracking-[0.2em] whitespace-nowrap uppercase no-underline transition-colors hover:text-sage",
        className,
      )}
      {...props}
    >
      {children}
      <span aria-hidden className="tracking-normal transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

export const buttonClass =
  "inline-block cursor-pointer border border-ink bg-ink px-[34px] py-[17px] text-xs leading-none font-medium tracking-[0.2em] text-cream uppercase no-underline transition-colors duration-300 hover:bg-transparent hover:text-ink";
