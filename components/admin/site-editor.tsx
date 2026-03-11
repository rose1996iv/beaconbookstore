"use client";

import { useState } from "react";
import { Globe2, Mail, Megaphone } from "lucide-react";

import type { SiteContent } from "@/lib/types";

const fieldClass =
  "myanmar-ui h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none focus:border-gold/60";
const textAreaClass =
  "myanmar-ui w-full rounded-[1.5rem] border border-navy/12 bg-white px-5 py-4 text-sm text-ink outline-none focus:border-gold/60";

export function SiteEditor({ initialSite }: { initialSite: SiteContent }) {
  const [site, setSite] = useState(initialSite);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function saveSite(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    const response = await fetch("/api/admin/site", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(site),
    });

    const payload = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(payload.error ?? "Could not save site content.");
      setSaving(false);
      return;
    }

    setMessage("Site content saved.");
    setSaving(false);
  }

  const sections = [
    {
      icon: Megaphone,
      label: "Homepage",
      hint: "Hero text, reader note, and mission copy",
    },
    {
      icon: Mail,
      label: "Newsletter",
      hint: "Subscription invitation and gentle messaging",
    },
    {
      icon: Globe2,
      label: "Contact",
      hint: "Email, location, and support hours",
    },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_360px]">
      <form
        onSubmit={saveSite}
        className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-8"
      >
        <div className="border-b border-navy/10 pb-6">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">
            Site Content Editor
          </p>
          <h2 className="mt-3 font-display text-4xl text-navy">
            Homepage and brand copy
          </h2>
          <p className="myanmar-reading mt-3 max-w-2xl text-sm text-ink/74">
            Homepage စာသားတွေ၊ newsletter invitation နဲ့ contact info တွေကို
            storefront တစ်ခုလုံးအတွက် တစ်နေရာတည်းကနေပြင်နိုင်ပါတယ်။
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <section className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5">
            <p className="text-sm font-semibold text-navy">Homepage hero</p>
            <div className="mt-4 grid gap-4">
              <input
                value={site.home.heroEyebrow}
                onChange={(event) =>
                  setSite({
                    ...site,
                    home: { ...site.home, heroEyebrow: event.target.value },
                  })
                }
                placeholder="Hero eyebrow"
                className={fieldClass}
              />
              <textarea
                value={site.home.heroTitle}
                onChange={(event) =>
                  setSite({
                    ...site,
                    home: { ...site.home, heroTitle: event.target.value },
                  })
                }
                rows={3}
                placeholder="Hero title"
                className={textAreaClass}
              />
              <textarea
                value={site.home.heroDescription}
                onChange={(event) =>
                  setSite({
                    ...site,
                    home: {
                      ...site.home,
                      heroDescription: event.target.value,
                    },
                  })
                }
                rows={4}
                placeholder="Hero description"
                className={textAreaClass}
              />
              <textarea
                value={site.home.readerNote}
                onChange={(event) =>
                  setSite({
                    ...site,
                    home: { ...site.home, readerNote: event.target.value },
                  })
                }
                rows={2}
                placeholder="Reader note"
                className={textAreaClass}
              />
              <textarea
                value={site.home.missionTitle}
                onChange={(event) =>
                  setSite({
                    ...site,
                    home: { ...site.home, missionTitle: event.target.value },
                  })
                }
                rows={2}
                placeholder="Mission title"
                className={textAreaClass}
              />
              <textarea
                value={site.home.missionBody}
                onChange={(event) =>
                  setSite({
                    ...site,
                    home: { ...site.home, missionBody: event.target.value },
                  })
                }
                rows={4}
                placeholder="Mission body"
                className={textAreaClass}
              />
            </div>
          </section>

          <section className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5">
            <p className="text-sm font-semibold text-navy">Ministry and newsletter</p>
            <div className="mt-4 grid gap-4">
              <textarea
                value={site.ministry.title}
                onChange={(event) =>
                  setSite({
                    ...site,
                    ministry: { ...site.ministry, title: event.target.value },
                  })
                }
                rows={3}
                placeholder="Ministry title"
                className={textAreaClass}
              />
              <textarea
                value={site.ministry.body}
                onChange={(event) =>
                  setSite({
                    ...site,
                    ministry: { ...site.ministry, body: event.target.value },
                  })
                }
                rows={4}
                placeholder="Ministry body"
                className={textAreaClass}
              />
              <textarea
                value={site.newsletter.title}
                onChange={(event) =>
                  setSite({
                    ...site,
                    newsletter: {
                      ...site.newsletter,
                      title: event.target.value,
                    },
                  })
                }
                rows={2}
                placeholder="Newsletter title"
                className={textAreaClass}
              />
              <textarea
                value={site.newsletter.description}
                onChange={(event) =>
                  setSite({
                    ...site,
                    newsletter: {
                      ...site.newsletter,
                      description: event.target.value,
                    },
                  })
                }
                rows={3}
                placeholder="Newsletter description"
                className={textAreaClass}
              />
            </div>
          </section>

          <section className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5">
            <p className="text-sm font-semibold text-navy">Contact details</p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <input
                value={site.contact.email}
                onChange={(event) =>
                  setSite({
                    ...site,
                    contact: { ...site.contact, email: event.target.value },
                  })
                }
                placeholder="Contact email"
                className={fieldClass}
              />
              <input
                value={site.contact.location}
                onChange={(event) =>
                  setSite({
                    ...site,
                    contact: { ...site.contact, location: event.target.value },
                  })
                }
                placeholder="Location"
                className={fieldClass}
              />
              <input
                value={site.contact.hours}
                onChange={(event) =>
                  setSite({
                    ...site,
                    contact: { ...site.contact, hours: event.target.value },
                  })
                }
                placeholder="Hours"
                className={fieldClass}
              />
            </div>
          </section>
        </div>

        {message ? <p className="mt-5 text-sm text-ink/72">{message}</p> : null}

        <button
          type="submit"
          disabled={saving}
          className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save site content"}
        </button>
      </form>

      <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
        <div className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">
            What this updates
          </p>
          <div className="mt-5 space-y-4">
            {sections.map((section) => (
              <div
                key={section.label}
                className="rounded-[1.75rem] border border-navy/10 bg-white p-5"
              >
                <section.icon className="h-5 w-5 text-gold-deep" />
                <p className="mt-3 text-sm font-semibold text-navy">{section.label}</p>
                <p className="mt-2 text-sm text-ink/68">{section.hint}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5 text-sm leading-7 text-ink/72">
          Changes here feed both the storefront UI and the versioned public API, so the same
          content can later be reused by your mobile app.
        </div>
      </aside>
    </div>
  );
}
