import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { cn, frameClass, liftClass } from "./ui";

type PanelProps = {
  children: ReactNode;
  /** Wait before fading in, in ms: staggers panels that sit side by side. */
  delay?: number;
  /** Lift on hover. Turn off for large panels such as tables. */
  lift?: boolean;
  /** Classes for the outer wrapper: position in a grid. */
  className?: string;
  /** Classes for the panel itself: padding and layout. */
  inner?: string;
};

/** Card-style box for text, prices and forms that fades up as it scrolls into view. */
export function Panel({ children, delay, lift = true, className, inner }: PanelProps) {
  return (
    <Reveal delay={delay} className={cn("group min-w-0", className)}>
      <div className={cn("h-full bg-paper", frameClass, lift && liftClass, inner)}>{children}</div>
    </Reveal>
  );
}
