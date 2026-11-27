"use client";

import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { classes } from "@/data/classes";
import { siteData } from "@/data/siteData";
import { ENQUIRY_PREFILL_EVENT } from "@/lib/enquiry";
import Button from "./Button";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  preferredClass: "",
  preferredDate: "",
  message: "",
  website: "", // honeypot: real visitors never see or fill this
};

function validate(values, minDate) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.phone.trim() && !/^[+\d\s().-]{7,20}$/.test(values.phone.trim()))
    errors.phone = "Please enter a valid phone number.";
  if (values.preferredDate && minDate && values.preferredDate < minDate)
    errors.preferredDate = "Please choose today or a future date.";
  if (values.message.length > 1000)
    errors.message = "Please keep your message under 1000 characters.";
  return errors;
}

const fieldClass =
  "block w-full border border-forest/25 bg-ivory/60 px-4 py-3.5 text-charcoal transition-colors duration-300 placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-red-700";

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2 block text-charcoal/75">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function EnquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    setMinDate(
      `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    );
  }, []);

  useEffect(() => {
    const onPrefill = (event) => {
      const { className, message } = event.detail ?? {};
      setValues((prev) => ({
        ...prev,
        preferredClass: className ?? prev.preferredClass,
        message: message ?? prev.message,
      }));
      setStatus((prev) => (prev === "success" ? "idle" : prev));
    };
    window.addEventListener(ENQUIRY_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(ENQUIRY_PREFILL_EVENT, onPrefill);
  }, []);

  const bind = (key) => ({
    id: key,
    name: key,
    value: values[key],
    "aria-invalid": errors[key] ? "true" : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (event) => {
      const { value } = event.target;
      setValues((prev) => ({ ...prev, [key]: value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
  });

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;

    const found = validate(values, minDate);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    if (values.website) return; // honeypot tripped: silently ignore bots

    if (!siteData.enquiryEndpoint) {
      setErrorMessage(
        "Online enquiries are not connected yet, so your message was not sent. Please contact the studio directly using the details on this page.",
      );
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const { website: _honeypot, ...payload } = values;
      const response = await fetch(siteData.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setValues(initialValues);
      setStatus("success");
    } catch {
      setErrorMessage(
        "Something went wrong and your message was not sent. Please try again, or contact the studio directly.",
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <output className="block py-10 text-center">
        <CheckCircle2
          aria-hidden="true"
          size={40}
          strokeWidth={1.2}
          className="mx-auto text-forest"
        />
        <h4 className="text-h3 mt-5 text-forest">Thank you.</h4>
        <p className="mx-auto mt-3 max-w-sm text-charcoal/75">
          Your enquiry has been sent. We will be in touch soon.
        </p>
        <Button
          variant="outline"
          arrow={false}
          className="mt-8"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </Button>
      </output>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field id="name" label="Full name" required error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            className={fieldClass}
            {...bind("name")}
          />
        </Field>
      </div>
      <Field id="email" label="Email" required error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          className={fieldClass}
          {...bind("email")}
        />
      </Field>
      <Field id="phone" label="Phone" error={errors.phone}>
        <input
          type="tel"
          autoComplete="tel"
          className={fieldClass}
          {...bind("phone")}
        />
      </Field>
      <Field id="preferredClass" label="Preferred class">
        <select className={fieldClass} {...bind("preferredClass")}>
          <option value="">Not sure yet</option>
          {classes.map((cls) => (
            <option key={cls.id} value={cls.name}>
              {cls.name}
            </option>
          ))}
        </select>
      </Field>
      <Field
        id="preferredDate"
        label="Preferred date"
        error={errors.preferredDate}
      >
        <input
          type="date"
          min={minDate || undefined}
          className={fieldClass}
          {...bind("preferredDate")}
        />
      </Field>
      <div className="sm:col-span-2">
        <Field id="message" label="Message" error={errors.message}>
          <textarea
            rows={5}
            className={`${fieldClass} resize-y`}
            {...bind("message")}
          />
        </Field>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this field empty</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, website: event.target.value }))
          }
        />
      </div>

      <div className="sm:col-span-2">
        {status === "error" ? (
          <p
            role="alert"
            className="mb-6 flex gap-3 border border-red-800/30 bg-red-50 p-4 text-sm text-red-900"
          >
            <TriangleAlert
              aria-hidden="true"
              size={18}
              className="mt-0.5 shrink-0"
            />
            {errorMessage}
          </p>
        ) : null}
        <Button
          type="submit"
          disabled={submitting}
          arrow={!submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? (
            <span className="inline-flex items-center gap-3">
              <Loader2 aria-hidden="true" size={16} className="animate-spin" />
              Sending…
            </span>
          ) : (
            "Send Enquiry"
          )}
        </Button>
        <output className="sr-only" aria-live="polite">
          {submitting ? "Sending your enquiry" : ""}
        </output>
      </div>
    </form>
  );
}
