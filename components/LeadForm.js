"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageContext";

/**
 * Generic enquiry form. Posts to /api/lead.
 * fields: [{ name, label, type?, required?, options?, placeholder? }]
 */
export default function LeadForm({
  type,
  subject,
  fields,
  submitLabel,
  successText,
}) {
  const { locale, t } = useLanguage();
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries());
    body.type = type;
    body.subject = subject || "";
    body.locale = locale;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok || !json.ok)
        throw new Error(json.error || t("leadForm.errorGeneric"));
      setStatus("done");
      e.currentTarget.reset();
    } catch (err) {
      setError(err.message || t("leadForm.errorGeneric"));
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="form-success" role="status">
        <strong>{t("leadForm.thankYou")}</strong>
        <p>{successText || t("leadForm.defaultSuccess")}</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate={false}>
      {/* honeypot: hidden from people, bots fill it */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((f) => (
        <div className="field" key={f.name}>
          <label htmlFor={`f-${type}-${f.name}`}>
            {f.label}
            {f.required && <span aria-hidden="true"> *</span>}
          </label>
          {f.type === "textarea" ? (
            <textarea
              id={`f-${type}-${f.name}`}
              name={f.name}
              rows={4}
              required={f.required}
              placeholder={f.placeholder}
            />
          ) : f.type === "select" ? (
            <select
              id={`f-${type}-${f.name}`}
              name={f.name}
              required={f.required}
              defaultValue=""
            >
              <option value="" disabled>
                {t("leadForm.selectPlaceholder")}
              </option>
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`f-${type}-${f.name}`}
              name={f.name}
              type={f.type || "text"}
              required={f.required}
              placeholder={f.placeholder}
              inputMode={f.type === "tel" ? "tel" : undefined}
            />
          )}
        </div>
      ))}

      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="btn btn--primary btn--block"
        disabled={status === "sending"}
      >
        {status === "sending"
          ? t("leadForm.sending")
          : submitLabel || t("leadForm.defaultSubmit")}
      </button>
    </form>
  );
}
