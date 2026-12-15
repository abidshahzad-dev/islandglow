"use client";

import { useState } from "react";
import { business } from "@/lib/content";
import { Container, H2, Label, TextLink } from "./ui";

export function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <section aria-label="Newsletter" className="bg-sage py-20 text-[#f4f1ea] sm:py-[110px]">
      <Container className="grid items-end gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="min-w-0">
          <Label className="text-[#dce4d6]">Keep in touch</Label>
          <H2>Follow us</H2>
          <p className="mt-4 max-w-[420px] opacity-90">Be the first to hear about upcoming promotions and tanning tips!</p>
        </div>
        <div className="min-w-0">
          {done ? (
            <p className="py-3 font-serif text-[26px] leading-[1.3] font-normal italic" role="status">
              Thanks! You&apos;re on the list.
            </p>
          ) : (
            <form
              className="flex border-b border-[#f4f1ea]/70"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
            >
              <input
                type="email"
                required
                placeholder="Email"
                aria-label="Email address"
                className="min-w-0 flex-1 border-0 bg-transparent py-4 text-[17px] font-light text-white outline-0 placeholder:text-[#f4f1ea]/75 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
              />
              <button
                type="submit"
                className="flex-none cursor-pointer pl-5 text-xs leading-none font-medium tracking-[0.2em] text-white uppercase focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Sign up
              </button>
            </form>
          )}
          <div className="mt-7 flex flex-wrap gap-8">
            <TextLink href={business.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
              Facebook
            </TextLink>
            <TextLink href={business.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
              Instagram
            </TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
