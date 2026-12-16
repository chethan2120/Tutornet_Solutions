"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { contactHref, formEndpoint, partnerEmail, partnerHref, partnerOption, setupKey, site, whatsappHref } from "@/config/site";
import { scrollToElement, scrollToTop } from "@/lib/scroll";

export type Field =
  | { name: string; label: string; type: "name" | "email" | "phone" | "text" | "url"; required?: boolean; placeholder?: string; autoComplete?: string }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean }
  | { name: string; label: string; type: "textarea"; required?: boolean; placeholder?: string; rows?: number };

type Status = "idle" | "sending" | "sent" | "mailto" | "whatsapp" | "error";

/** Letters, spaces, apostrophes, hyphens and dots only: digits never appear in a name. */
const cleanName = (v: string) => v.replace(/[0-9]/g, "").replace(/[^\p{L}\p{M}\s'.-]/gu, "").replace(/\s{2,}/g, " ");
/** Digits only, at most 10. */
const cleanPhone = (v: string) => v.replace(/\D/g, "").slice(0, 10);

/**
 * Shared form for Contact and Careers. Careers applications always open a WhatsApp chat
 * with every field filled into the message. Contact posts JSON to the `send-enquiry` Edge
 * Function when NEXT_PUBLIC_FORM_ENDPOINT is set; otherwise it opens the visitor's email app.
 */
export function EnquiryForm({ kind, subject, fields, submitLabel }: { kind: "contact" | "careers"; subject: string; fields: Field[]; submitLabel: string }) {
  const id = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const root = useRef<HTMLFormElement>(null);
  const isPartner = kind === "contact" && values.enquiry === partnerOption;
  const inbox = isPartner ? partnerEmail : site.email;
  const mailSubject = isPartner ? "Partnership enquiry from tutornetsolution.com" : subject;

  // Links such as the Careers role rows fill in one field as they scroll down to the form.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLElement>("[data-prefill-field]");
      const name = link?.dataset.prefillField;
      if (!name || !fields.some((f) => f.name === name)) return;
      const value = link.dataset.prefillValue ?? "";
      setValues((prev) => ({ ...prev, [name]: value }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [fields]);

  useEffect(() => {
    if (kind !== "contact") return;
    // Options picked in the AI training project builder arrive already filled in.
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === "#partner") setValues((prev) => ({ enquiry: partnerOption, ...prev }));
      try {
        const saved = sessionStorage.getItem(setupKey);
        if (!saved) return;
        sessionStorage.removeItem(setupKey);
        const setup = JSON.parse(saved) as Record<string, string>;
        setValues((prev) => ({ ...setup, ...prev }));
      } catch {}
    });
    // These links already point at this page: "Get in touch" scrolls to the form, "Partner with us" to the top.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.(`a[href="${contactHref}"], a[href="${partnerHref}"]`);
      if (!link || !root.current) return;
      e.preventDefault();
      const form = root.current;
      // Next frame, so the mobile menu has closed and released the page scroll.
      requestAnimationFrame(() => requestAnimationFrame(() => (link.getAttribute("href") === partnerHref ? scrollToTop() : scrollToElement(form))));
    };
    document.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick, true);
    };
  }, [kind]);

  const set = (name: string, type: Field["type"], el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
    const raw = el.value;
    const v = type === "name" ? cleanName(raw) : type === "phone" ? cleanPhone(raw) : raw;
    // Write the cleaned value straight back: if it equals the previous state React
    // skips the re-render and the stray characters would otherwise stay visible.
    if (v !== raw) el.value = v;
    setValues((prev) => ({ ...prev, [name]: v }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // Honeypot: real people never see or fill this field.
    if ((form.elements.namedItem("company_website") as HTMLInputElement | null)?.value) return;
    const phoneField = fields.find((f) => f.type === "phone");
    if (phoneField && (values[phoneField.name] ?? "").length !== 10) {
      setError("Please enter a 10-digit phone number");
      setStatus("error");
      (form.elements.namedItem(phoneField.name) as HTMLInputElement | null)?.focus();
      return;
    }
    if (!form.reportValidity()) return;
    setError("");

    const rows = fields.map((f) => [f.label, (values[f.name] ?? "").trim()] as const);

    if (kind === "careers") {
      const filled = rows.filter(([, v]) => v).map(([label, v]) => `${label}: ${v}`);
      const url = whatsappHref([subject, "", ...filled].join("\n"));
      // Opened straight from the submit click so pop-up blockers allow it; same tab if one still does.
      const chat = window.open(url, "_blank");
      if (chat) chat.opener = null;
      else window.location.href = url;
      setStatus("whatsapp");
      return;
    }

    if (formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind, subject: mailSubject, fields: Object.fromEntries(rows), page: window.location.pathname }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        setValues({});
        form.reset();
      } catch {
        setError(`We couldn’t send that just now, please try again or email ${inbox}`);
        setStatus("error");
      }
      return;
    }

    const body = rows.map(([label, v]) => `${label}: ${v || "—"}`).join("\n");
    window.location.href = `mailto:${inbox}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  };

  if (status === "sent") {
    return (
      <div className="form-done card" role="status">
        <p className="label">Message received</p>
        <h2>Thank you, we&apos;ll be in touch</h2>
        <p>Our team will get back to you shortly</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={root} className="enquiry-form card" onSubmit={onSubmit} noValidate={false} aria-describedby={error ? `${id}-err` : undefined}>
      <div className="form-grid">
        {fields.map((f) => {
          const fid = `${id}-${f.name}`;
          const full = f.type === "textarea" || f.type === "select";
          return (
            <div key={f.name} className={`field${full ? " field-full" : ""}`}>
              <label htmlFor={fid}>
                {f.label}
                {f.required && <span aria-hidden="true"> *</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={fid}
                  name={f.name}
                  rows={f.rows ?? 5}
                  required={f.required}
                  placeholder={f.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => set(f.name, f.type, e.target)}
                />
              ) : f.type === "select" ? (
                <select id={fid} name={f.name} required={f.required} value={values[f.name] ?? ""} onChange={(e) => set(f.name, f.type, e.target)}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={fid}
                  name={f.name}
                  type={f.type === "name" || f.type === "text" ? "text" : f.type === "phone" ? "tel" : f.type}
                  inputMode={f.type === "phone" ? "numeric" : undefined}
                  pattern={f.type === "phone" ? "[0-9]{10}" : undefined}
                  title={f.type === "phone" ? "Enter a 10-digit mobile number" : undefined}
                  autoComplete={f.autoComplete ?? (f.type === "name" ? "name" : f.type === "email" ? "email" : f.type === "phone" ? "tel-national" : undefined)}
                  required={f.required}
                  placeholder={f.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => set(f.name, f.type, e.target)}
                />
              )}
            </div>
          );
        })}
        <div className="hp" aria-hidden="true">
          <label htmlFor={`${id}-hp`}>Leave this empty</label>
          <input id={`${id}-hp`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      {error && (
        <p id={`${id}-err`} className="form-error" role="alert">
          {error}
        </p>
      )}
      {status === "mailto" && (
        <p className="form-note" role="status">
          Your email app should now be open with the message ready, press send there to reach us
        </p>
      )}
      {status === "whatsapp" && (
        <p className="form-note" role="status">
          WhatsApp should now be open with your application ready, press send there to reach us
        </p>
      )}
      <div className="form-actions">
        <button type="submit" className="btn btn-cta" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending…" : submitLabel} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
