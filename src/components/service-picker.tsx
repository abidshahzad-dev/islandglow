"use client";

import { useId, useState } from "react";
import { bookingServices, type PriceRow } from "@/lib/content";
import { cn } from "./ui";

export type ServiceChoice = { service: string; option?: PriceRow };

type ServicePickerProps = {
  value: ServiceChoice | null;
  onChange: (choice: ServiceChoice) => void;
  /** Shown under the box when the form was sent without a service. */
  error?: string;
};

function Arrow({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 12 8" className={cn("h-2 w-3 flex-none transition-transform duration-300", open && "rotate-180")}>
      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

const rowFocus = "cursor-pointer focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-sage";

/** Dropdown of services. Opening a service picks it and shows its prices; tapping a price picks that too. */
export function ServicePicker({ value, onChange, error }: ServicePickerProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<string | null>(null);

  return (
    <div>
      <button
        type="button"
        id="bs"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-line py-3.5 text-left text-[15px] font-light outline-0 focus-visible:border-sage"
      >
        {value ? (
          <span className="min-w-0">
            <span className="sr-only">Service: </span>
            {value.service}
            {value.option && (
              <small className="mt-0.5 block text-[13px] text-muted">
                {value.option.name} · {value.option.price}
              </small>
            )}
          </span>
        ) : (
          <span className="text-[#7d786f]">Choose a service*</span>
        )}
        <Arrow open={open} />
      </button>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2">
          {error}
        </p>
      )}

      <ul id={`${id}-list`} hidden={!open} className="mt-3 mb-2 overflow-hidden rounded-xl border border-gold/60">
        {bookingServices.map((s, i) => {
          const isShown = shown === s.name;
          const isPicked = value?.service === s.name;
          return (
            <li key={s.name} className="border-b border-line last:border-b-0">
              <button
                type="button"
                aria-expanded={isShown}
                aria-controls={`${id}-${i}`}
                onClick={() => {
                  setShown(isShown ? null : s.name);
                  if (!isPicked) onChange({ service: s.name });
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[15px] transition-colors duration-300 hover:bg-gold/10",
                  rowFocus,
                  isPicked && "bg-gold/15",
                )}
              >
                {s.name}
                <Arrow open={isShown} />
              </button>

              <div id={`${id}-${i}`} hidden={!isShown} className="border-t border-line bg-cream px-4 py-3">
                <p className="mb-1">{s.note}</p>
                {s.prices.map((row) => {
                  const on = isPicked && value?.option === row;
                  return (
                    <button
                      key={row.name}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        onChange({ service: s.name, option: row });
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-baseline justify-between gap-3 border-t border-line px-1 py-2.5 text-left text-sm transition-colors duration-300 hover:bg-gold/10",
                        rowFocus,
                        on && "bg-gold/15",
                      )}
                    >
                      <span className="min-w-0">{row.name}</span>
                      <span className="flex-none font-serif text-lg leading-none font-normal">{row.price}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
