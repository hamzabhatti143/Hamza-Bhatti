"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { sendMessage, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle", message: "" };

const inputClass =
  "w-full rounded-xl border bg-glass px-4 py-3 font-body text-sm text-ink placeholder:text-mute focus:outline-none transition-colors";

const inputStyle = { borderColor: "var(--line)" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-p inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
    >
      {pending ? "Sending…" : "Send Message"}
      {!pending && (
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      )}
    </button>
  );
}

export default function ContactForm({ email }: { email: string }) {
  const [state, formAction] = useFormState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
    if (state.status === "fallback" && state.values) {
      const { name, email: from, message } = state.values;
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`From: ${name} <${from}>\n\n${message}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    }
  }, [state, email]);

  const isError = state.status === "error";
  const isSuccess = state.status === "success";

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--a)";
    e.currentTarget.style.boxShadow = "0 0 0 1px var(--a)";
  };
  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--line)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <form ref={formRef} action={formAction} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-xs tracking-widest uppercase text-mute mb-2"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            style={inputStyle}
            onFocus={focusStyle}
            onBlur={blurStyle}
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block font-mono text-xs tracking-widest uppercase text-mute mb-2"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            style={inputStyle}
            onFocus={focusStyle}
            onBlur={blurStyle}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs tracking-widest uppercase text-mute mb-2"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className={`${inputClass} resize-y`}
          style={inputStyle}
          onFocus={focusStyle}
          onBlur={blurStyle}
          placeholder="Tell me about your project…"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton />
        {state.message && (
          <p
            role="status"
            aria-live="polite"
            className={`font-body text-sm ${
              isError
                ? "text-red-500 dark:text-red-400"
                : isSuccess
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-mute"
            }`}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
