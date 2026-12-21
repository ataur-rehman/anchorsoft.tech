"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleCheck } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Button } from "./ui/button";
import { Input, Textarea } from "./ui/input";
import { Label } from "./ui/label";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";

const needs = ["AI agent or automation", "Document AI", "CRM or internal tool", "Commerce or mobile", "Not sure yet"];

/**
 * Project enquiry form. It does not send anywhere yet: connect `submit` to
 * an email service or API route before launch.
 */
export function ContactForm() {
  const [need, setNeed] = useState<string[]>(["AI agent or automation"]);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO: send { ...data, need } to the real endpoint.
    void data;
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5" aria-describedby="form-note">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name"><Input id="name" name="name" autoComplete="name" required /></Field>
        <Field id="email" label="Work email">
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
        </Field>
        <Field id="company" label="Company"><Input id="company" name="company" autoComplete="organization" /></Field>
        <Field id="budget" label="Budget">
          <select
            id="budget"
            name="budget"
            defaultValue=""
            className="h-[52px] w-full rounded-[14px] border border-stone bg-white px-3.5 text-base text-ink outline-none focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_rgba(255,90,54,.25)]"
          >
            <option value="" disabled>Choose a range</option>
            {site.contact.budgetRanges.map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>
      </div>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-2.5 p-0 text-[15px] font-medium">What do you need?</legend>
        <ToggleGroup type="multiple" value={need} onValueChange={setNeed} aria-label="What do you need?">
          {needs.map((n) => <ToggleGroupItem key={n} value={n}>{n}</ToggleGroupItem>)}
        </ToggleGroup>
      </fieldset>

      <Field id="msg" label="A few lines about the project">
        <Textarea id="msg" name="message" rows={5} placeholder="What should it do, who uses it, and when do you need it?" />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <span id="form-note" className="text-sm text-graphite">We never share your details.</span>
        <Button type="submit" variant="ink" size="lg">Send project details</Button>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="m-0 flex items-start gap-2.5 rounded-2xl bg-white p-4 text-[15px]"
          >
            <CircleCheck size={20} className="mt-px flex-none text-market" aria-hidden="true" />
            <span>
              {site.contact.email ? (
                <>
                  Thanks. This form is not connected yet, so nothing was sent. Please email{" "}
                  <b className="font-mono font-medium">{site.contact.email}</b>.
                </>
              ) : (
                "Thanks. This form goes live with our launch, so nothing was sent yet."
              )}
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
