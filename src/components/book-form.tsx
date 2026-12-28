"use client";

import { useState, type FormEvent } from "react";
import { business } from "@/lib/content";
import { ServicePicker, type ServiceChoice } from "./service-picker";
import { buttonClass } from "./ui";

const field =
  "w-full min-w-0 resize-y border-0 border-b border-line bg-transparent py-3.5 text-[15px] font-light text-ink outline-0 placeholder:text-[#7d786f] focus:border-sage";

// There is no backend: the form opens the visitor's email app with the
// booking details filled in, addressed to the studio.
export function BookForm() {
  const [choice, setChoice] = useState<ServiceChoice | null>(null);
  const [missing, setMissing] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!choice) {
      setMissing(true);
      document.getElementById("bs")?.focus();
      return;
    }
    const data = new FormData(e.currentTarget);
    const service = choice.option ? `${choice.service}, ${choice.option.name} (${choice.option.price})` : choice.service;
    const body = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nService: ${service}\n\n${data.get("message") ?? ""}`;
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent("Book an Appointment")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="grid gap-1" onSubmit={onSubmit}>
      <label htmlFor="bn" className="sr-only">Name</label>
      <input id="bn" name="name" placeholder="Name*" required autoComplete="name" className={field} />
      <label htmlFor="be" className="sr-only">Email</label>
      <input id="be" name="email" type="email" placeholder="Email*" required autoComplete="email" className={field} />
      <label htmlFor="bp" className="sr-only">Phone number</label>
      <input
        id="bp"
        name="phone"
        type="tel"
        placeholder="Phone number*"
        required
        maxLength={30}
        pattern="[^0-9]*([0-9][^0-9]*){7,}"
        title="Please enter a phone number with at least 7 digits"
        autoComplete="tel"
        className={field}
      />
      <ServicePicker
        value={choice}
        onChange={(c) => {
          setChoice(c);
          setMissing(false);
        }}
        error={missing ? "Please choose a service." : undefined}
      />
      <label htmlFor="bm" className="sr-only">Message</label>
      <textarea id="bm" name="message" rows={3} placeholder="Message" className={field} />
      <button type="submit" className={`${buttonClass} mt-[26px] justify-self-start`}>
        Send
      </button>
    </form>
  );
}
