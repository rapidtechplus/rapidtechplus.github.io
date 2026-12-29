"use client";

import { useEffect, useState, type FormEvent } from "react";
import { readBrief } from "@/lib/brief";

/**
 * Static, backend-free contact form. On submit it composes a mailto: link
 * with the message pre-filled and hands off to the visitor's email client —
 * no server or third-party service required. A brief started on the homepage
 * is picked up from session storage and fills the message field.
 */
export function ContactForm({ email: inbox }: { email: string }) {
  const [error, setError] = useState<string | null>(null);
  // Keys the error element so its shake animation replays on every failed
  // attempt, not just the first.
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState("");
  const [fromBrief, setFromBrief] = useState(false);

  useEffect(() => {
    const brief = readBrief();
    if (!brief) return;
    setMessage(`Project type: ${brief.type}\n\n${brief.text}`.trim());
    setFromBrief(true);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const text = message.trim();

    if (!name || !email || !text) {
      setError("Please fill in your name, email, and message.");
      setAttempt((n) => n + 1);
      return;
    }
    setError(null);

    const subject = encodeURIComponent(`New enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${text}`,
    );
    window.location.href = `mailto:${inbox}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your name"
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
        />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-describedby={fromBrief ? "message-note" : undefined}
          placeholder="Briefly describe your project or question…"
        />
        {fromBrief ? (
          <p id="message-note" className="field-note">
            Filled in from the brief you started. Edit anything you like.
          </p>
        ) : null}
      </div>
      {error ? (
        <p key={attempt} className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-primary btn-lg btn-block" type="submit">
        Send message
      </button>
      <p className="field-note">
        This opens your email app with the message pre-filled. You can also
        email us directly.
      </p>
    </form>
  );
}
