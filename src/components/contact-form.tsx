"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Button } from "./ui/button";
import { Input, Textarea } from "./ui/input";
import { Label } from "./ui/label";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";

const needs = ["AI agent or automation", "Document AI", "CRM or internal tool", "Commerce or mobile", "Not sure yet"];

/**
 * Public Web3Forms access key. It is safe to ship: it only lets the form
 * deliver to the inbox it was created for, and that address never appears
 * in this code or in the page. NEXT_PUBLIC_WEB3FORMS_KEY overrides it.
 */
const formKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "f1543934-bd6e-45a3-8fff-96262994d260";

type Status = "idle" | "sending" | "sent" | "error" | "offline";

/** Project enquiry form. Enquiries go by email through Web3Forms. */
export function ContactForm() {
  const [need, setNeed] = useState<string[]>(["AI agent or automation"]);
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!formKey) {
      setStatus("offline");
      return;
    }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.botcheck) return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: formKey,
          subject: `New enquiry from ${data.name || "the website"}`,
          from_name: "anchorsoft.tech",
          replyto: data.email,
          name: data.name,
          email: data.email,
          company: data.company || "-",
          budget: data.budget || "-",
          needs: need.join(", ") || "-",
          message: data.message || "-",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("not sent");
      setStatus("sent");
      form.reset();
      setNeed(["AI agent or automation"]);
    } catch {
      setStatus("error");
    }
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
        <Button type="submit" variant="ink" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send project details"}
        </Button>
      </div>

      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <AnimatePresence>
        {(status === "sent" || status === "error" || status === "offline") && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="m-0 flex items-start gap-2.5 rounded-2xl bg-white p-4 text-[15px]"
          >
            {status === "sent" ? (
              <CircleCheck size={20} className="mt-px flex-none text-market" aria-hidden="true" />
            ) : (
              <CircleAlert size={20} className="mt-px flex-none text-coral" aria-hidden="true" />
            )}
            <span>
              {status === "sent"
                ? "Thanks, your message reached us. An engineer will reply within one working day."
                : status === "error"
                  ? "Sorry, your message didn't go through. Please try again in a minute."
                  : "Sorry, the form can't take messages right now, so nothing was sent. Please try again later."}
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
