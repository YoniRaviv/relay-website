import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { RevealItem } from "../../../components/motion/RevealItem";
import { SectionReveal } from "../../../components/motion/SectionReveal";
import { AppLink } from "../../../components/ui/AppLink";

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CommandBox({ command, primary }) {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(command).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.div
      className={`flex items-center justify-between gap-4 rounded-2xl px-5 py-4 ${primary ? "bg-surface" : "bg-surface-low"}`}
      whileHover={reduceMotion ? undefined : { scale: primary ? 1.008 : 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <code className="flex items-center gap-3 font-mono overflow-x-auto whitespace-nowrap text-text-primary" style={{ fontSize: primary ? "clamp(1.05rem,2.6vw,1.45rem)" : "0.95rem" }}>
        <span className="text-brand select-none">$</span>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy "${command}" to clipboard`}
        className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3.5 font-bold text-[0.85rem] transition-colors ${primary ? "min-h-[42px] text-brand-ink bg-gradient-to-br from-brand-deep to-brand" : "min-h-[38px] text-text-primary bg-secondary hover:bg-surface-high"}`}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied ? "Copied" : "Copy"}
      </button>
    </motion.div>
  );
}

export function InstallSection({ content }) {
  return (
    <SectionReveal
      className="w-[min(calc(100%-2rem),1180px)] mx-auto pb-20 relative z-[1]"
      id="install"
    >
      <RevealItem>
        <div className="py-[clamp(2.5rem,5vw,4rem)] px-[clamp(1.4rem,4vw,3rem)] rounded-[20px] bg-surface-low">
          <div className="max-w-[640px] mx-auto text-center">
            <div className="eyebrow">{content.eyebrow}</div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] tracking-[-0.05em] leading-[0.95] m-0 mx-auto max-w-[16ch]">
              {content.title}
            </h2>
            <p className="text-muted leading-7 text-base mt-5">{content.description}</p>
          </div>

          <div className="max-w-[680px] mx-auto mt-9 flex flex-col gap-3">
            <CommandBox command={content.command} primary />
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-1">
              <span className="text-muted text-[0.85rem] shrink-0">{content.alt.label}</span>
              <div className="flex-1">
                <CommandBox command={content.alt.command} />
              </div>
            </div>
          </div>

          <p className="max-w-[680px] mx-auto mt-5 text-muted text-[0.85rem] text-center leading-6">
            {content.note}
          </p>

          <div className="max-w-[680px] mx-auto mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {content.platforms.map((platform) => (
              <div key={platform.name} className="rounded-xl bg-surface px-4 py-3.5 text-center">
                <div className="font-display text-[1.05rem] tracking-[-0.02em]">{platform.name}</div>
                <div className="text-muted text-[0.78rem] mt-1 leading-5">{platform.note}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-7">
            <AppLink
              className="text-brand text-[0.9rem] font-semibold hover:underline"
              href={content.downloadCta.href}
              target={content.downloadCta.external ? "_blank" : undefined}
              rel={content.downloadCta.external ? "noreferrer" : undefined}
            >
              {content.downloadCta.label} →
            </AppLink>
          </div>
        </div>
      </RevealItem>
    </SectionReveal>
  );
}
