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

/** The site's card look: gold border, rounded corners, soft shadow. */
export const frameClass = "rounded-2xl border-2 border-gold/60 shadow-[0_10px_30px_rgb(90_60_30/0.12)]";
/** Lifts a card when its wrapper (class "group") is hovered. */
export const liftClass =
  "transition-[translate,border-color,box-shadow] duration-500 ease-out group-hover:-translate-y-2 group-hover:border-gold group-hover:shadow-[0_24px_50px_rgb(90_60_30/0.24)]";

/** Bordered photo card that lifts on hover. Its wrapper needs the "group" class. */
export function Card({ children }: { children: ReactNode }) {
  return (
    <article className={cn("flex h-full flex-col overflow-hidden bg-paper", frameClass, liftClass)}>{children}</article>
  );
}

/** Gold line that draws across under a card's photo on hover. */
export function CardRule() {
  return (
    <span aria-hidden className="block h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-700 ease-out group-hover:scale-x-100" />
  );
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
