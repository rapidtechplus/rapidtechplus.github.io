"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Ico } from "@/components/icon";
import { CONTACT_HREF } from "@/config/site";
import type { BriefOutline } from "@/content/home";
import { saveBrief } from "@/lib/brief";

/**
 * The homepage hero's working part: pick what you are building, describe it,
 * and see the outline we would start from. Submitting hands the brief to the
 * contact form through `lib/brief` (session storage). The fields carry no
 * `name`, so a submit without JS opens /contact and leaks nothing into the URL.
 */
export function BriefBox({ outlines }: { outlines: BriefOutline[] }) {
  const router = useRouter();
  const [typeId, setTypeId] = useState(outlines[0].id);
  const [text, setText] = useState("");
  const outline = outlines.find((o) => o.id === typeId) ?? outlines[0];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    saveBrief({ type: outline.label, text: text.trim() });
    router.push(CONTACT_HREF);
  }

  return (
    <div className="brief">
      <form
        className="brief-form"
        action={`${CONTACT_HREF}/`}
        onSubmit={handleSubmit}
      >
        <fieldset className="brief-types">
          <legend>What are you building?</legend>
          <div className="brief-options">
            {outlines.map((o) => (
              <label key={o.id} className="brief-option">
                <input
                  type="radio"
                  checked={o.id === typeId}
                  onChange={() => setTypeId(o.id)}
                />
                <span>
                  <Ico name={o.icon} />
                  {o.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="brief-field">
          <label className="brief-label" htmlFor="brief-text">
            Describe it in a few sentences
          </label>
          <textarea
            id="brief-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`For example: ${outline.example}`}
            maxLength={2000}
          />
        </div>
        <div className="brief-foot">
          <button type="submit" className="btn btn-primary btn-lg">
            Continue to contact
          </button>
          <p>
            Your brief stays in this browser until you choose to send it. The
            first consultation is free.
          </p>
        </div>
      </form>

      <div className="brief-plan surface-dark surface-navy" aria-live="polite">
        <div className="brief-plan-body" key={outline.id}>
          <h2>{outline.heading}</h2>
          <div>
            <h3>What it usually involves</h3>
            <ul>
              {outline.services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Who would work on it</h3>
            <ul>
              {outline.roles.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Where we would start</h3>
            <ol>
              {outline.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
        <p className="brief-plan-note">
          A typical starting point. Your actual plan comes out of the first
          conversation.
        </p>
      </div>
    </div>
  );
}
