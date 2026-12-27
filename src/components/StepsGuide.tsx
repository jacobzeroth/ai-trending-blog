"use client";

import { useId, useState } from "react";
import type { Tool } from "@/lib/tools";
import { toolUrl } from "@/lib/tools";

interface StepsGuideProps {
  title: string;
  freeSteps: string[];
  paidSteps: string[];
  tools: Tool[];
}

/** Split "Lead — detail" into a bold lead and the remaining detail. */
function splitStep(step: string): [string, string] {
  const match = step.match(/^(.*?)(?:\s[—-]\s)(.+)$/);
  if (!match) return [step, ""];
  return [match[1], match[2]];
}

/**
 * Luxury "Steps" button shown under every video.
 * Clicking it reveals the complete step-by-step guide: free method
 * ("without money") and pro method ("with money"), plus the AI tools used.
 */
export default function StepsGuide({
  title,
  freeSteps,
  paidSteps,
  tools,
}: StepsGuideProps) {
  const [open, setOpen] = useState(false);
  const panelId = `steps-panel-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const total = freeSteps.length + paidSteps.length;

  return (
    <div className={`steps-dock${open ? " is-open" : ""}`}>
      <div className="steps-cta-halo" aria-hidden="true" />

      <button
        type="button"
        className="steps-cta"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="steps-cta-icon" aria-hidden="true">
          ✦
        </span>
        <span className="steps-cta-copy">
          <span className="steps-cta-title">Steps</span>
          <span className="steps-cta-sub">
            How to make it · {freeSteps.length} free · {paidSteps.length} with money
          </span>
        </span>
        <span className="steps-cta-arrow" aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      <div id={panelId} className="steps-panel" hidden={!open}>
        <div className="steps-panel-head">
          <div className="steps-panel-heading">
            <div className="steps-eyebrow">
              <span className="steps-eyebrow-line" aria-hidden="true" />
              Make it yourself
            </div>
            <h2 className="steps-title">How to make this video</h2>
            <p className="steps-lead">
              {total} steps for “{title}” — choose the free route{" "}
              <em>without money</em> or the pro route <em>with money</em>.
            </p>
          </div>
          <button
            type="button"
            className="steps-close"
            aria-label="Close steps guide"
            onClick={() => setOpen(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="guide-grid">
          <section
            className="guide-col guide-col--free"
            aria-label="Free method — without money"
          >
            <div className="guide-col-head">
              <div className="guide-col-top">
                <span className="guide-badge guide-badge--free">
                  <span className="guide-badge-dot" aria-hidden="true" />
                  Without money
                </span>
                <span className="guide-count">{freeSteps.length} steps</span>
              </div>
              <h3 className="guide-col-title">Free method</h3>
            </div>
            <ol className="guide-steps">
              {freeSteps.map((step, i) => {
                const [lead, rest] = splitStep(step);
                return (
                  <li
                    key={i}
                    className="guide-step"
                    style={{ animationDelay: `${Math.min(i * 40, 420)}ms` }}
                  >
                    <span className="guide-step-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="guide-step-text">
                      <strong>{lead}</strong>
                      {rest ? (
                        <>
                          {" "}
                          <span className="guide-step-dash">—</span> {rest}
                        </>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>

          <section
            className="guide-col guide-col--paid"
            aria-label="Paid method — with money"
          >
            <div className="guide-col-head">
              <div className="guide-col-top">
                <span className="guide-badge guide-badge--paid">
                  <span className="guide-badge-dot" aria-hidden="true" />
                  With money
                </span>
                <span className="guide-count">{paidSteps.length} steps</span>
              </div>
              <h3 className="guide-col-title">Pro method</h3>
            </div>
            <ol className="guide-steps">
              {paidSteps.map((step, i) => {
                const [lead, rest] = splitStep(step);
                return (
                  <li
                    key={i}
                    className="guide-step"
                    style={{ animationDelay: `${Math.min(i * 40, 420)}ms` }}
                  >
                    <span className="guide-step-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="guide-step-text">
                      <strong>{lead}</strong>
                      {rest ? (
                        <>
                          {" "}
                          <span className="guide-step-dash">—</span> {rest}
                        </>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        {tools.length > 0 && (
          <div className="guide-tools">
            <span className="guide-tools-label">AI tools used</span>
            <div className="guide-tools-row">
              {tools.map((tool) => (
                <a
                  key={tool.key}
                  href={toolUrl(tool)}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="tool-pill"
                  title={tool.description}
                >
                  {tool.name}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <p className="guide-note">
              Some links may be referral links — they support the site at no
              extra cost to you.{" "}
              <a href="/tools">See all AI tools →</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
