"use client";

import { useMemo, useRef, useState } from "react";
import {
  ACCEPTED_MIME,
  MAX_LOGO_BYTES,
  SIZE_LIMITS,
  defaultBranding,
  describeMime,
  readLogoFile,
  type BrandingRecord,
} from "@/lib/branding";

type BrandingPanelProps = {
  token: string;
  saved: BrandingRecord;
  onSaved: (value: BrandingRecord, updatedAt: string) => void;
};

type TransparencyReport = { transparent: boolean; reason: string };

function LogoSurface({
  value,
  surface,
  label,
  note,
}: {
  value: BrandingRecord;
  surface: "ivory" | "navy" | "photo";
  label: string;
  note: string;
}) {
  const hasLogo = Boolean(value.logoDataUrl);
  const className =
    surface === "navy"
      ? "bg-navy text-ivory"
      : surface === "photo"
        ? "text-ivory"
        : "bg-ivory text-navy";

  return (
    <div className="overflow-hidden rounded-xl border border-navy/12">
      <div
        className={`relative flex min-h-[132px] items-center justify-center px-5 py-7 ${className}`}
        style={
          surface === "photo"
            ? {
                backgroundImage:
                  "url(https://images.pexels.com/photos/38986251/pexels-photo-38986251.jpeg?auto=compress&cs=tinysrgb&w=1200)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {surface === "photo" ? (
          <span className="absolute inset-0 bg-navy/45" aria-hidden />
        ) : null}
        <span className="relative">
          {hasLogo ? (
            <img
              src={value.logoDataUrl}
              alt=""
              style={{ height: value.headerSize, width: "auto", maxWidth: "100%" }}
              className="block object-contain"
            />
          ) : (
            <span className="block font-label text-[11px] uppercase tracking-[0.3em]">
              Palawan Collective
            </span>
          )}
        </span>
      </div>
      <div className="border-t border-navy/10 bg-white px-4 py-3">
        <p className="font-label text-[8px] uppercase tracking-[0.16em] text-navy/45">{label}</p>
        <p className="mt-1 text-[10.5px] leading-relaxed text-navy/55">{note}</p>
      </div>
    </div>
  );
}

export function BrandingPanel({ token, saved, onSaved }: BrandingPanelProps) {
  const [draft, setDraft] = useState<BrandingRecord>(saved);
  const [transparency, setTransparency] = useState<TransparencyReport | null>(null);
  const [fileError, setFileError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [showHero, setShowHero] = useState(saved.showInHero);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(saved),
    [draft, saved],
  );

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setFileError("");
    setNotice("");
    setSaveError("");
    try {
      const result = await readLogoFile(file);
      if (!result.ok) {
        setFileError(result.error);
        return;
      }
      setDraft((current) => ({
        ...result.branding,
        headerSize: current.headerSize,
        footerSize: current.footerSize,
        heroSize: current.heroSize,
        showInHero: current.showInHero,
      }));
      setTransparency(result.transparency);
      setNotice("Preview updated. Nothing is published until you save.");
    } catch {
      setFileError("That file could not be read. Try exporting it again.");
    }
  }

  function update<K extends keyof BrandingRecord>(key: K, value: BrandingRecord[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    setBusy(true);
    setSaveError("");
    setNotice("");
    try {
      const value = { ...draft, showInHero: showHero };
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ key: "branding", value }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        updatedAt?: string;
      };
      if (!response.ok || !data.ok) {
        setSaveError(data.error ?? "The logo could not be saved.");
        return;
      }
      setDraft(value);
      onSaved(value, data.updatedAt ?? new Date().toISOString());
      setNotice("Logo and sizing are live on the site.");
    } catch {
      setSaveError("The branding service could not be reached.");
    } finally {
      setBusy(false);
    }
  }

  async function clearLogo() {
    setDraft((current) => ({ ...defaultBranding, headerSize: current.headerSize, footerSize: current.footerSize, heroSize: current.heroSize }));
    setTransparency(null);
    setNotice("The uploaded logo is cleared in this preview. Save to apply it to the site.");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <section className="border border-navy/10 bg-white p-5 sm:p-7 lg:p-8">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="eyebrow text-gold-deep">Branding</p>
          <h2 className="display mt-2 text-[1.8rem] text-navy">Logo & brand sizing</h2>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-navy/55">
            Upload the mark once, check that its background is genuinely
            transparent, see it on the surfaces the site uses, then set its size
            where it appears. The preview shows exactly what visitors will see
            before anything is saved.
          </p>
        </div>
        {dirty ? (
          <span className="border border-gold/60 px-3 py-2 font-label text-[8px] uppercase tracking-[0.15em] text-gold-deep">
            Unsaved preview
          </span>
        ) : (
          <span className="border border-navy/15 px-3 py-2 font-label text-[8px] uppercase tracking-[0.15em] text-navy/40">
            Live on the site
          </span>
        )}
      </div>

      <div className="mt-7 grid gap-8 xl:grid-cols-2">
        {/* Upload + validation */}
        <div>
          <label
            htmlFor="logo-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-navy/25 bg-ivory/70 px-5 py-8 text-center transition-colors hover:border-gold"
          >
            <span className="font-label text-[10px] uppercase tracking-[0.18em] text-navy/60">
              Choose a logo file
            </span>
            <span className="mt-2 max-w-xs text-[11px] leading-relaxed text-navy/45">
              SVG for the sharpest result on every screen. Transparent PNG or
              WebP also work. Maximum {Math.round(MAX_LOGO_BYTES / 1000)} KB.
            </span>
            <input
              ref={inputRef}
              id="logo-upload"
              type="file"
              accept={ACCEPTED_MIME.join(",")}
              className="sr-only"
              onChange={(event) => void handleFile(event.target.files?.[0])}
            />
          </label>

          {fileError ? <p role="alert" className="field-error mt-3">{fileError}</p> : null}

          {draft.logoDataUrl ? (
            <div className="mt-5 border-t border-navy/10 pt-4">
              <dl className="grid grid-cols-2 gap-x-5 gap-y-3">
                <div>
                  <dt className="field-label">File</dt>
                  <dd className="mt-1 truncate text-[12px] text-navy/70">{draft.logoFileName}</dd>
                </div>
                <div>
                  <dt className="field-label">Format</dt>
                  <dd className="mt-1 text-[12px] text-navy/70">
                    {describeMime(draft.logoMime)} · {(draft.logoBytes / 1024).toFixed(0)} KB
                  </dd>
                </div>
                <div>
                  <dt className="field-label">Dimensions</dt>
                  <dd className="mt-1 text-[12px] text-navy/70">
                    {draft.logoWidth && draft.logoHeight
                      ? `${draft.logoWidth} × ${draft.logoHeight} px`
                      : "Scalable vector"}
                  </dd>
                </div>
                <div>
                  <dt className="field-label">Background</dt>
                  <dd className="mt-1 text-[12px] text-navy/70">
                    {transparency?.transparent ? "Transparent" : "Check needed"}
                  </dd>
                </div>
              </dl>
              {transparency ? (
                <p
                  className={`mt-4 border-l-2 pl-3 text-[11px] leading-relaxed ${
                    transparency.transparent
                      ? "border-forest text-forest"
                      : "border-[#9b3b2f] text-[#9b3b2f]"
                  }`}
                >
                  {transparency.reason}
                </p>
              ) : null}
              <button
                type="button"
                onClick={() => void clearLogo()}
                className="mt-4 font-label text-[9px] uppercase tracking-[0.16em] text-navy/45 hover:text-navy"
              >
                Remove this file
              </button>
            </div>
          ) : null}

          <div className="mt-7 border-t border-navy/10 pt-5">
            <p className="eyebrow text-[8px] text-navy/45">Where it appears</p>
            <div className="mt-4 space-y-5">
              {(
                [
                  {
                    key: "headerSize" as const,
                    limit: SIZE_LIMITS.header,
                    note: "Sits in the fixed navigation, shown on every page and every device. Keep it compact so the menu still fits.",
                  },
                  {
                    key: "footerSize" as const,
                    limit: SIZE_LIMITS.footer,
                    note: "The full lockup in the navy footer. This is the largest everyday placement.",
                  },
                  {
                    key: "heroSize" as const,
                    limit: SIZE_LIMITS.hero,
                    note: "Optional. Used only when the hero logo is switched on, so it can be larger than the navigation mark.",
                  },
                ]
              ).map((entry) => (
                <div key={entry.key}>
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor={entry.key} className="field-label">
                      {entry.limit.label}
                    </label>
                    <span className="font-mono text-[11px] text-navy/60">{draft[entry.key]}px</span>
                  </div>
                  <input
                    id={entry.key}
                    type="range"
                    min={entry.limit.min}
                    max={entry.limit.max}
                    step={1}
                    value={draft[entry.key]}
                    onChange={(event) => update(entry.key, Number(event.target.value))}
                    className="mt-2 w-full accent-[#c8a96a]"
                  />
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-navy/45">{entry.note}</p>
                </div>
              ))}

              <label className="flex items-start gap-3 border-t border-navy/10 pt-4">
                <input
                  type="checkbox"
                  checked={showHero}
                  onChange={(event) => setShowHero(event.target.checked)}
                  className="mt-1 accent-[#c8a96a]"
                />
                <span>
                  <span className="field-label">Show the logo in the hero</span>
                  <span className="mt-1 block text-[10.5px] leading-relaxed text-navy/45">
                    Optional. Off by default so the hero photograph and headline
                    stay the focus. Turn it on for a formal centred lockup.
                  </span>
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="eyebrow text-[8px] text-navy/45">Live preview · before saving</p>
            <span className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/35">
              {dirty ? "Previewing changes" : "Showing the live logo"}
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <LogoSurface
              value={draft}
              surface="ivory"
              label="Light surface · site header"
              note="Ivory navigation after scrolling. The mark must hold its shape without a plate behind it."
            />
            <LogoSurface
              value={draft}
              surface="photo"
              label="Photography · hero and transparent navigation"
              note="Over imagery the mark needs enough presence to stay readable against highlights."
            />
            <LogoSurface
              value={draft}
              surface="navy"
              label="Dark surface · footer"
              note="The navy footer is where a dark or half-transparent file becomes most obvious."
            />
          </div>

          {showHero ? (
            <div className="relative mt-4 flex min-h-[210px] items-center justify-center overflow-hidden rounded-xl">
              <img
                src="https://images.pexels.com/photos/38986251/pexels-photo-38986251.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-navy/55" aria-hidden />
              <div className="relative flex flex-col items-center gap-4 px-6 py-8 text-center">
                {draft.logoDataUrl ? (
                  <img
                    src={draft.logoDataUrl}
                    alt=""
                    style={{ height: draft.heroSize, width: "auto", maxWidth: "100%" }}
                    className="block object-contain"
                  />
                ) : (
                  <span className="font-label text-[12px] uppercase tracking-[0.3em] text-ivory">
                    Palawan Collective
                  </span>
                )}
                <p className="font-label text-[8px] uppercase tracking-[0.22em] text-ivory/70">
                  Optional hero placement · {draft.heroSize}px
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-5 rounded-xl border border-navy/12 bg-ivory/70 p-4">
            <p className="eyebrow text-[8px] text-navy/45">Why these formats</p>
            <ul className="mt-3 space-y-2 text-[11px] leading-relaxed text-navy/60">
              <li>
                <span className="font-label text-[9px] uppercase tracking-[0.12em] text-gold-deep">
                  SVG{" "}
                </span>
                — infinitely sharp, tiny file, background always transparent. Best
                choice for a logo.
              </li>
              <li>
                <span className="font-label text-[9px] uppercase tracking-[0.12em] text-gold-deep">
                  PNG{" "}
                </span>
                — export at least 2× the largest size you use, with a transparent
                alpha channel. An opaque white PNG will show a white block on the
                navy footer.
              </li>
              <li>
                <span className="font-label text-[9px] uppercase tracking-[0.12em] text-gold-deep">
                  WebP{" "}
                </span>
                — smallest file with transparency; keep a copy of the original
                artwork elsewhere.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {saveError ? <p role="alert" className="field-error mt-5">{saveError}</p> : null}
      {notice ? <p role="status" className="mt-5 text-[11px] leading-relaxed text-forest">{notice}</p> : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
        <p className="max-w-lg text-[10.5px] leading-relaxed text-navy/45">
          Changes stay in the preview until you save. Saving applies the logo and
          its sizes to the live site immediately.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!dirty || busy}
            onClick={() => {
              setDraft(saved);
              setShowHero(saved.showInHero);
              setTransparency(null);
              setNotice("Preview reset to the live logo.");
            }}
            className="btn btn-outline-navy disabled:opacity-40"
          >
            Discard changes
          </button>
          <button
            type="button"
            disabled={!dirty || busy}
            onClick={() => void save()}
            className="btn btn-navy disabled:opacity-40"
          >
            {busy ? "Saving…" : "Preview is ready · save"}
          </button>
        </div>
      </div>
    </section>
  );
}
