"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type PrivacyDecision = "accepted" | "declined";

const policyVersion = "2026-08-12";
const choiceKey = "cunnectit-privacy-choice";
const idKey = "cunnectit-privacy-id";

type StoredChoice = {
  decision: PrivacyDecision;
  policyVersion: string;
};

function currentConsentId() {
  const existing = localStorage.getItem(idKey);
  if (existing) return existing;
  const created = crypto.randomUUID();
  localStorage.setItem(idKey, created);
  return created;
}

export function PrivacyConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const explicitlyOpened = params.get("privacy-settings") === "open";
    try {
      const stored = localStorage.getItem(choiceKey)
        || decodeURIComponent(document.cookie.split("; ")
          .find((cookie) => cookie.startsWith("cunnectit_privacy_preference="))
          ?.split("=").slice(1).join("=") || "");
      const choice = stored ? JSON.parse(stored) as StoredChoice : null;
      setVisible(
        explicitlyOpened
        || !choice
        || choice.policyVersion !== policyVersion
        || !["accepted", "declined"].includes(choice.decision),
      );
    } catch {
      try {
        const stored = document.cookie.split("; ")
          .find((cookie) => cookie.startsWith("cunnectit_privacy_preference="))
          ?.split("=").slice(1).join("=");
        const choice = stored ? JSON.parse(decodeURIComponent(stored)) as StoredChoice : null;
        setVisible(explicitlyOpened || !choice || choice.policyVersion !== policyVersion
          || !["accepted", "declined"].includes(choice.decision));
      } catch {
        setVisible(true);
      }
    }
  }, []);

  const saveChoice = (decision: PrivacyDecision) => {
    setSaving(true);
    setError("");
    const choice = { decision, policyVersion };
    const serialized = JSON.stringify(choice);
    let persisted = false;
    try {
      localStorage.setItem(choiceKey, serialized);
      persisted = true;
    } catch {
      // Cookies can remember the choice when local storage is unavailable.
    }
    try {
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `cunnectit_privacy_choice=${decision}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
      document.cookie = `cunnectit_privacy_preference=${encodeURIComponent(serialized)}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
      persisted ||= document.cookie.split("; ").some((cookie) =>
        cookie === `cunnectit_privacy_preference=${encodeURIComponent(serialized)}`);
    } catch {
      // Keep the banner open only when neither browser storage method works.
    }
    if (!persisted) {
      setError("Please allow browser storage to remember your privacy preference.");
      setSaving(false);
      return;
    }

    window.dispatchEvent(new CustomEvent("cunnectit:privacy-consent", { detail: choice }));
    setVisible(false);
    setSaving(false);
    const url = new URL(window.location.href);
    if (url.searchParams.get("privacy-settings") === "open") {
      url.searchParams.delete("privacy-settings");
      window.history.replaceState(window.history.state, "", url);
    }

    // Server recording must not prevent the browser from honoring the choice.
    try {
      void fetch("/api/privacy-consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consentId: currentConsentId(),
          ...choice,
          pagePath: `${window.location.pathname}${window.location.search}`,
        }),
      }).catch(() => undefined);
    } catch {
      // The browser preference remains valid if server recording is unavailable.
    }
  };

  if (!visible) return null;

  return (
    <aside
      className="fixed inset-x-0 bottom-0 z-[120] border-t border-white/15 bg-[#102729] px-4 py-4 text-white shadow-[0_-18px_55px_rgba(0,0,0,0.22)] sm:px-6"
      role="dialog"
      aria-modal="false"
      aria-label="Privacy preferences"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm leading-6 text-white/85">
            We use necessary storage to remember your preferences and optional
            analytics cookies to understand site usage. Read our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-white underline decoration-white/45 underline-offset-4 transition hover:text-coral"
            >
              Privacy Policy
            </Link>
            .
          </p>
          {error && (
            <p className="mt-1 text-xs font-medium text-[#ffb4aa]" aria-live="polite">
              {error}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void saveChoice("declined")}
            disabled={saving}
            className="rounded-lg border border-white/35 px-5 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white/10 disabled:cursor-wait disabled:opacity-60"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => void saveChoice("accepted")}
            disabled={saving}
            className="rounded-lg bg-coral px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#102729] disabled:cursor-wait disabled:opacity-60"
          >
            {saving ? "Saving…" : "Accept"}
          </button>
        </div>
      </div>
    </aside>
  );
}
