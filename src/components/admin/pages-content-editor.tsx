"use client";

import { useState } from "react";
import { savePageSectionAction } from "@/app/(admin)/admin/(protected)/pages/actions";
import { MediaPicker, type MediaPickerAsset } from "@/components/admin/media-picker";
import { SectionUploader } from "@/components/admin/section-uploader";
import { CloudImage } from "@/components/cloud-image";
import { AboutIllustration } from "@/components/site/illustrations/about-illustration";

type Section = { pageKey: string; sectionKey: string; content: unknown; isVisible: boolean };

const sections = [
  { pageKey: "home", sectionKey: "hero" },
  { pageKey: "home", sectionKey: "showcase" },
  { pageKey: "home", sectionKey: "capabilities" },
  { pageKey: "home", sectionKey: "services" },
  { pageKey: "home", sectionKey: "projects" },
  { pageKey: "home", sectionKey: "why" },
  { pageKey: "home", sectionKey: "process" },
  { pageKey: "home", sectionKey: "specialty" },
  { pageKey: "home", sectionKey: "faq" },
  { pageKey: "home", sectionKey: "estimator" },
  { pageKey: "home", sectionKey: "cta" },
  { pageKey: "about", sectionKey: "story" },
  { pageKey: "about", sectionKey: "mission" },
  { pageKey: "about", sectionKey: "expertise" },
  { pageKey: "about", sectionKey: "credentials" },
  { pageKey: "about", sectionKey: "journey" },
  { pageKey: "trackRecord", sectionKey: "trackRecord" },
] as const;

const defaults: Record<string, Record<string, unknown>> = {
  "home:hero": { eyebrow: "", title: "", description: "", trustChips: ["MSME registered", "Insured workforce", "Since 2003"], primaryCta: "Get Free Quote", primaryHref: "/estimate", secondaryCta: "Call Now", secondaryHref: "", backgroundImageId: null },
  "home:showcase": { eyebrow: "", heading: "", speed: "normal", pauseOnHover: true },
  "trackRecord:trackRecord": { ctaText: "Request Site Inspection" },
  "home:services": { eyebrow: "Services", title: "Our services", description: "", viewAllLabel: "View all services", serviceLinkLabel: "Explore service" },
  "home:projects": { eyebrow: "Featured work", title: "Selected projects", description: "", viewAllLabel: "View all projects" },
  "home:why": { eyebrow: "Leadership", title: "Why Vakratund", description: "", quote: "" },
  "home:process": { eyebrow: "How we work", title: "Our process", steps: [{ title: "Survey", description: "" }] },
  "home:specialty": { eyebrow: "Structural repairs", title: "Structural audit and repair for societies", description: "", ctaLabel: "Request Site Inspection", ctaHref: "/contact?type=inspection" },
  "home:faq": { eyebrow: "FAQs", title: "Common questions", viewAllLabel: "View all FAQs" },
  "home:estimator": { eyebrow: "Project planning", title: "Explore an indicative estimate", description: "Use the estimator to share project requirements. Final quotation follows site inspection.", ctaLabel: "Estimate a project" },
  "home:cta": { title: "", description: "", primaryCta: "Get Free Quote", primaryHref: "/estimate", secondaryCta: "", secondaryHref: "", callCta: "Call Now", whatsappCta: "Chat on WhatsApp" },
  "about:story": { title: "Our story", body: "", imageMediaId: null, imageAlt: "", imageCaption: "" },
  "about:mission": { title: "Our mission", body: "" },
  "about:expertise": {
    eyebrow: "Our aim and values",
    title: "Engineering Solutions & Expertise",
    description: "",
    blocks: [
      {
        title: "Genuine engineering solutions",
        description: "Civil engineering services and solutions for corporate offices and co-operative housing societies.",
      },
      {
        title: "Repair-led expertise",
        description: "Repairs and rehabilitation of RCC structures, including structural strengthening.",
      },
      {
        title: "Working in tandem",
        description: "Working in tandem with consultants and clients while executing jobs of varying magnitude.",
      },
    ],
  },
  "home:capabilities": {
    items: [
      { title: "Project Management Consultant", description: "Expert planning, oversight & execution for construction projects", logoMediaId: null, logoAlt: "" },
      { title: "Repair & Restoration Engineers", description: "Structural repairs, restoration & rehabilitation solutions", logoMediaId: null, logoAlt: "" },
      { title: "Turnkey Project Developers", description: "End-to-end project development from concept to completion", logoMediaId: null, logoAlt: "" },
    ],
  },
  "about:credentials": {
    eyebrow: "Credentials",
    title: "Registered and responsibly covered",
    description: "Official statutory registrations and insurance coverage.",
    items: [
      {
        id: "msme",
        label: "MSME registration",
        value: "Registered with MSME, Government of India",
        mediaId: null,
        mediaUrl: "/udyam.png",
        alt: "Udyam MSME Registration",
        isVisible: true,
      },
      {
        id: "workmen_insurance",
        label: "Workmen's compensation insurance",
        value: "Covered by workmen's compensation insurance policy under the Maharashtra Government Act of Labour Insurance",
        mediaId: null,
        mediaUrl: null,
        alt: "Workmen's Compensation Insurance",
        isVisible: true,
      },
    ],
  },
};

function TextField({ label, value, onChange, area = false, hint }: { label: string; value: string; onChange: (value: string) => void; area?: boolean; hint?: string }) {
  return <label className="block space-y-1 text-sm font-medium">{label}{area ? <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} className="w-full rounded-control border p-2" /> : <input value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-control border p-2" />}{hint ? <span className="block text-xs font-normal text-ink-muted">{hint}</span> : null}</label>;
}

export function PagesContentEditor({ initial, assets = [], phoneHref = "/contact" }: { initial: Section[]; assets?: MediaPickerAsset[]; phoneHref?: string }) {
  const [rows, setRows] = useState(() => sections.map((section) => {
    const found = initial.find((row) => row.pageKey === section.pageKey && row.sectionKey === section.sectionKey);
    const base = defaults[`${section.pageKey}:${section.sectionKey}`];
    const content = { ...base, ...(found?.content as Record<string, unknown> | undefined) };
    if (section.sectionKey === "hero" && !found?.content) content.secondaryHref = phoneHref;
    if (section.sectionKey === "hero" && found?.content && !(typeof (found.content as Record<string, unknown>).secondaryHref === "string" && String((found.content as Record<string, unknown>).secondaryHref).trim())) content.secondaryHref = phoneHref;
    return { ...section, isVisible: found?.isVisible ?? true, content };
  }));
  const [message, setMessage] = useState("");

  function update(index: number, patch: Record<string, unknown>) {
    setRows((all) => all.map((row, rowIndex) => rowIndex === index ? { ...row, content: { ...(row.content as Record<string, unknown>), ...patch } } : row));
  }

  async function save(index: number) {
    const result = await savePageSectionAction(rows[index]);
    setMessage(result.ok ? "Saved." : "Please correct the section fields.");
  }

  return <div className="space-y-6">
    {message ? <p role="status" className="text-sm">{message}</p> : null}
    {rows.map((row, index) => {
      const content = row.content as Record<string, unknown>;
      const steps = Array.isArray(content.steps) ? content.steps as { title: string; description: string }[] : [];
      const trustChips = Array.isArray(content.trustChips) ? content.trustChips as string[] : [];
      const milestones = Array.isArray(content.milestones) ? content.milestones as { year: number; title: string; description: string }[] : [];
      return <section key={`${row.pageKey}:${row.sectionKey}`} className="space-y-4 rounded-panel border bg-white p-5">
        <div className="flex items-center justify-between"><h2 className="font-display text-xl capitalize">{row.pageKey} / {row.sectionKey}</h2><label className="flex gap-2 text-sm"><input type="checkbox" checked={row.isVisible} onChange={(event) => setRows((all) => all.map((item, itemIndex) => itemIndex === index ? { ...item, isVisible: event.target.checked } : item))} /> Visible</label></div>
        {row.sectionKey === "hero" ? <>
          <MediaPicker assets={assets} value={String(content.backgroundImageId ?? "") || null} onChange={(value) => update(index, { backgroundImageId: typeof value === "string" ? value : null })} label="Hero background image" />
          <TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} />
          <TextField label="Headline" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} />
          <TextField label="Sub-line" value={String(content.description ?? "")} onChange={(value) => update(index, { description: value })} area />
          <TextField label="Trust chips (one per line, up to 3)" value={trustChips.join("\n")} onChange={(value) => update(index, { trustChips: value.split("\n").map((item) => item.trim()).filter(Boolean).slice(0, 3) })} area hint="Use approved credentials and facts only." />
          <div className="grid gap-3 sm:grid-cols-2"><TextField label="Primary CTA" value={String(content.primaryCta ?? "")} onChange={(value) => update(index, { primaryCta: value })} /><TextField label="Primary URL" value={String(content.primaryHref ?? "/estimate")} onChange={(value) => update(index, { primaryHref: value })} /><TextField label="Secondary CTA" value={String(content.secondaryCta ?? "")} onChange={(value) => update(index, { secondaryCta: value })} /><TextField label="Secondary URL" value={String(content.secondaryHref ?? "")} onChange={(value) => update(index, { secondaryHref: value })} /></div>
        </> : null}
        {row.sectionKey === "showcase" ? <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} />
          <TextField label="Heading" value={String(content.heading ?? "")} onChange={(value) => update(index, { heading: value })} />
          <label className="block space-y-1 text-sm font-medium">Speed
            <select value={String(content.speed ?? "normal")} onChange={(e) => update(index, { speed: e.target.value })} className="w-full rounded-control border p-2">
              <option value="slow">Slow (30 px/s)</option>
              <option value="normal">Normal (50 px/s)</option>
              <option value="fast">Fast (80 px/s)</option>
            </select>
          </label>
          <label className="flex items-center gap-2 pt-6 text-sm font-medium">
            <input type="checkbox" checked={Boolean(content.pauseOnHover ?? true)} onChange={(e) => update(index, { pauseOnHover: e.target.checked })} />
            Pause on hover
          </label>
        </div> : null}
        {row.pageKey === "trackRecord" ? <div className="grid gap-4 md:grid-cols-2"><TextField label="CTA text" value={String(content.ctaText ?? "")} onChange={(value) => update(index, { ctaText: value })} /></div> : null}
        {["services", "projects"].includes(row.sectionKey) ? <div className="grid gap-3 sm:grid-cols-2"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Section title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Description" value={String(content.description ?? "")} onChange={(value) => update(index, { description: value })} area /><TextField label="View all link label" value={String(content.viewAllLabel ?? "")} onChange={(value) => update(index, { viewAllLabel: value })} />{row.sectionKey === "services" ? <TextField label="Service card link label" value={String(content.serviceLinkLabel ?? "")} onChange={(value) => update(index, { serviceLinkLabel: value })} /> : null}</div> : null}
        {row.sectionKey === "why" ? <div className="grid gap-3"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Section title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Supporting copy" value={String(content.description ?? "")} onChange={(value) => update(index, { description: value })} area /><TextField label="Approved proprietor quote (optional)" value={String(content.quote ?? "")} onChange={(value) => update(index, { quote: value })} area hint="Leave empty until the proprietor approves an exact quote. Do not draft one here." /></div> : null}
        {row.sectionKey === "process" ? <div className="grid gap-3"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Steps (title:description per line)" value={steps.map((step) => `${step.title}:${step.description}`).join("\n")} onChange={(value) => update(index, { steps: value.split("\n").filter(Boolean).map((line) => { const parts = line.split(":"); return { title: (parts.shift() ?? "").trim(), description: parts.join(":").trim() }; }) })} area /></div> : null}
        {row.sectionKey === "specialty" ? <div className="grid gap-3 sm:grid-cols-2"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Description" value={String(content.description ?? "")} onChange={(value) => update(index, { description: value })} area /><TextField label="CTA label" value={String(content.ctaLabel ?? "")} onChange={(value) => update(index, { ctaLabel: value })} /><TextField label="CTA URL" value={String(content.ctaHref ?? "/contact?type=inspection")} onChange={(value) => update(index, { ctaHref: value })} /></div> : null}
        {row.sectionKey === "faq" ? <div className="grid gap-3 sm:grid-cols-2"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Section title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="View all link label" value={String(content.viewAllLabel ?? "")} onChange={(value) => update(index, { viewAllLabel: value })} /></div> : null}
        {row.sectionKey === "estimator" ? <div className="grid gap-3 sm:grid-cols-2"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Description" value={String(content.description ?? "")} onChange={(value) => update(index, { description: value })} area /><TextField label="CTA label" value={String(content.ctaLabel ?? "")} onChange={(value) => update(index, { ctaLabel: value })} /></div> : null}
        {row.pageKey === "about" && ["story", "mission"].includes(row.sectionKey) ? <div className="grid gap-3"><TextField label="Title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Body" value={String(content.body ?? "")} onChange={(value) => update(index, { body: value })} area /></div> : null}
        {row.pageKey === "about" && row.sectionKey === "expertise" ? (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="Eyebrow text"
                value={String(content.eyebrow ?? "")}
                onChange={(val) => update(index, { eyebrow: val })}
              />
              <TextField
                label="Section title"
                value={String(content.title ?? "")}
                onChange={(val) => update(index, { title: val })}
              />
            </div>
            <TextField
              label="Section description"
              value={String(content.description ?? "")}
              onChange={(val) => update(index, { description: val })}
              area
            />
            <h3 className="pt-2 font-semibold text-ink text-sm">Expertise Blocks</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {((content.blocks as Array<{ title: string; description: string }>) || []).map((block, bIdx) => (
                <div key={bIdx} className="space-y-3 rounded-card border border-line bg-tint/50 p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-ink">
                    Block {bIdx + 1}
                  </span>
                  <TextField
                    label="Title"
                    value={block.title}
                    onChange={(val) => {
                      const newBlocks = [...((content.blocks as Array<{ title: string; description: string }>) || [])];
                      if (newBlocks[bIdx]) {
                        newBlocks[bIdx] = { ...newBlocks[bIdx], title: val };
                        update(index, { blocks: newBlocks });
                      }
                    }}
                  />
                  <TextField
                    label="Description"
                    value={block.description}
                    onChange={(val) => {
                      const newBlocks = [...((content.blocks as Array<{ title: string; description: string }>) || [])];
                      if (newBlocks[bIdx]) {
                        newBlocks[bIdx] = { ...newBlocks[bIdx], description: val };
                        update(index, { blocks: newBlocks });
                      }
                    }}
                    area
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}
        {row.pageKey === "home" && row.sectionKey === "capabilities" ? (
          <div className="space-y-4">
            <p className="text-sm text-ink-muted">Edit the three Home page capability cards and upload an optional logo for each card. The built-in line icon is shown when no logo is uploaded.</p>
            <div className="grid gap-4 lg:grid-cols-3">
              {((content.items as Array<{ title: string; description: string; logoMediaId?: string | null; logoAlt?: string }>) || []).map((item, itemIdx) => {
                const logoAsset = item.logoMediaId ? assets.find((asset) => asset.id === item.logoMediaId) : null;
                const items = (content.items as Array<{ title: string; description: string; logoMediaId?: string | null; logoAlt?: string }>) || [];
                const updateItem = (patch: Partial<(typeof items)[number]>) => {
                  const next = [...items];
                  if (next[itemIdx]) next[itemIdx] = { ...next[itemIdx], ...patch };
                  update(index, { items: next });
                };
                return (
                  <div key={itemIdx} className="space-y-3 rounded-card border border-line bg-tint/50 p-4">
                    <h3 className="font-semibold text-ink">Capability {itemIdx + 1}</h3>
                    <TextField label="Title" value={item.title} onChange={(value) => updateItem({ title: value })} />
                    <TextField label="Description" value={item.description} onChange={(value) => updateItem({ description: value })} area />
                    <div className="rounded-control border border-line bg-white p-3">
                      <p className="mb-2 text-sm font-semibold">Logo / icon image (optional)</p>
                      {logoAsset ? (
                        <div className="mb-3 flex items-center gap-3">
                          <div className="relative size-16 overflow-hidden rounded-control border border-line bg-dark p-2">
                            <CloudImage src={logoAsset.url} alt={item.logoAlt || logoAsset.alt} fill sizes="64px" className="object-contain" />
                          </div>
                          <button type="button" className="text-sm text-danger" onClick={() => updateItem({ logoMediaId: null, logoAlt: "" })}>Remove logo</button>
                        </div>
                      ) : <p className="mb-3 text-xs text-ink-muted">The built-in card icon is currently used.</p>}
                      {item.logoMediaId ? <TextField label="Logo alt text" value={String(item.logoAlt ?? "")} onChange={(value) => updateItem({ logoAlt: value })} /> : null}
                      <SectionUploader
                        section="pages"
                        previewAspect="square"
                        title={logoAsset ? "Replace capability logo" : "Upload capability logo"}
                        defaultAlt={() => `${item.title} logo`}
                        onUploaded={(asset) => updateItem({ logoMediaId: asset.id, logoAlt: asset.alt })}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
        {row.pageKey === "about" && row.sectionKey === "credentials" ? (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="Eyebrow text"
                value={String(content.eyebrow ?? "")}
                onChange={(val) => update(index, { eyebrow: val })}
              />
              <TextField
                label="Section title"
                value={String(content.title ?? "")}
                onChange={(val) => update(index, { title: val })}
              />
            </div>
            <TextField
              label="Section description"
              value={String(content.description ?? "")}
              onChange={(val) => update(index, { description: val })}
              area
            />
            <h3 className="pt-2 font-semibold text-ink text-sm">Credential Logos & Badges</h3>
            <div className="grid gap-5 md:grid-cols-2">
              {((content.items as Array<{ id: string; label: string; value?: string; mediaId?: string | null; mediaUrl?: string | null; alt?: string; isVisible: boolean }>) || []).map((item, itemIdx) => {
                const mediaAsset = item.mediaId ? assets.find((a) => a.id === item.mediaId) : null;
                const displayUrl = mediaAsset?.url || item.mediaUrl;
                return (
                  <div key={item.id} className="space-y-4 rounded-card border border-line bg-tint/50 p-5">
                    <div className="flex items-center justify-between border-b border-line pb-2">
                      <span className="font-semibold text-ink">
                        {item.id === "msme" ? "MSME Registration" : "Workmen's Compensation Insurance"}
                      </span>
                      <label className="flex items-center gap-2 text-xs font-medium">
                        <input
                          type="checkbox"
                          checked={item.isVisible}
                          onChange={(e) => {
                            const newItems = [...((content.items as Array<{ id: string; label: string; value?: string; mediaId?: string | null; mediaUrl?: string | null; alt?: string; isVisible: boolean }>) || [])];
                            if (newItems[itemIdx]) {
                              newItems[itemIdx] = { ...newItems[itemIdx], isVisible: e.target.checked };
                              update(index, { items: newItems });
                            }
                          }}
                        />
                        Visible
                      </label>
                    </div>
                    <TextField
                      label="Display label"
                      value={item.label}
                      onChange={(val) => {
                        const newItems = [...((content.items as Array<{ id: string; label: string; value?: string; mediaId?: string | null; mediaUrl?: string | null; alt?: string; isVisible: boolean }>) || [])];
                        if (newItems[itemIdx]) {
                          newItems[itemIdx] = { ...newItems[itemIdx], label: val };
                          update(index, { items: newItems });
                        }
                      }}
                    />
                    <TextField
                      label="Description / Statutory text"
                      value={item.value || ""}
                      onChange={(val) => {
                        const newItems = [...((content.items as Array<{ id: string; label: string; value?: string; mediaId?: string | null; mediaUrl?: string | null; alt?: string; isVisible: boolean }>) || [])];
                        if (newItems[itemIdx]) {
                          newItems[itemIdx] = { ...newItems[itemIdx], value: val };
                          update(index, { items: newItems });
                        }
                      }}
                      area
                    />
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">Official Logo</label>
                      {displayUrl ? (
                        <div className="mb-3 flex items-center gap-4">
                          <div className="flex h-16 w-36 items-center justify-center rounded-control border border-line bg-white p-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={displayUrl}
                              alt={item.alt || item.label}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <button
                            type="button"
                            className="text-xs text-danger hover:underline"
                            onClick={() => {
                              const newItems = [...((content.items as Array<{ id: string; label: string; value?: string; mediaId?: string | null; mediaUrl?: string | null; alt?: string; isVisible: boolean }>) || [])];
                              if (newItems[itemIdx]) {
                                newItems[itemIdx] = { ...newItems[itemIdx], mediaId: null, mediaUrl: null };
                                update(index, { items: newItems });
                              }
                            }}
                          >
                            Remove logo
                          </button>
                        </div>
                      ) : (
                        <div className="mb-3 rounded-control border border-dashed border-line p-3 text-center text-xs text-ink-muted">
                          No approved logo uploaded yet. This credential will stay hidden on the public site until an approved logo is uploaded.
                        </div>
                      )}
                      <SectionUploader
                        section="pages"
                        previewAspect="square"
                        title={displayUrl ? `Replace ${item.label} logo` : `Upload ${item.label} logo`}
                        defaultAlt={() => `${item.label} logo`}
                        onUploaded={(asset) => {
                          const newItems = [...((content.items as Array<{ id: string; label: string; value?: string; mediaId?: string | null; mediaUrl?: string | null; alt?: string; isVisible: boolean }>) || [])];
                          if (newItems[itemIdx]) {
                            newItems[itemIdx] = {
                              ...newItems[itemIdx],
                              mediaId: asset.id,
                              mediaUrl: asset.url,
                              alt: asset.alt,
                            };
                            update(index, { items: newItems });
                          }
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
        {row.pageKey === "about" && row.sectionKey === "story" ? <div className="space-y-3"><h3 className="font-semibold">Our story image</h3><p className="text-sm text-ink-muted">Recommended: landscape image, displayed in a 4:3 frame. Images up to 10 MB. Leave empty to show the built-in illustration.</p>{typeof content.imageMediaId === "string" && assets.find((asset) => asset.id === content.imageMediaId) ? <div className="max-w-xl"><div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line"><CloudImage src={assets.find((asset) => asset.id === content.imageMediaId)?.url ?? ""} alt={String(content.imageAlt ?? "")} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" /></div><button type="button" className="mt-2 text-sm text-danger" onClick={() => update(index, { imageMediaId: null, imageAlt: "" })}>Remove image</button></div> : <div className="aspect-[4/3] max-w-xl overflow-hidden rounded-card border border-line bg-tint"><AboutIllustration className="size-full" decorative /></div>}{content.imageMediaId ? <TextField label="Image alt text (required)" value={String(content.imageAlt ?? "")} onChange={(value) => update(index, { imageAlt: value })} /> : null}<TextField label="Image caption (optional)" value={String(content.imageCaption ?? "")} onChange={(value) => update(index, { imageCaption: value })} /><SectionUploader section="pages" previewAspect="4/3" title={content.imageMediaId ? "Replace story image" : "Upload story image"} defaultAlt={() => String(content.title || "Our story")} onUploaded={(asset) => update(index, { imageMediaId: asset.id, imageAlt: asset.alt })} /></div> : null}
        {row.pageKey === "about" && row.sectionKey === "journey" ? <div className="grid gap-3"><TextField label="Eyebrow" value={String(content.eyebrow ?? "")} onChange={(value) => update(index, { eyebrow: value })} /><TextField label="Title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Milestones (year:title:description per line)" value={milestones.map((milestone) => `${milestone.year}:${milestone.title}:${milestone.description ?? ""}`).join("\n")} onChange={(value) => update(index, { milestones: value.split("\n").filter(Boolean).map((line) => { const parts = line.split(":"); return { year: Number((parts.shift() ?? "").trim()), title: (parts.shift() ?? "").trim(), description: parts.join(":").trim() }; }) })} area hint="Leave blank when there are no approved milestones. Do not add unverified dates or claims." /></div> : null}
        {row.sectionKey === "cta" ? <div className="grid gap-3 sm:grid-cols-2"><TextField label="Title" value={String(content.title ?? "")} onChange={(value) => update(index, { title: value })} /><TextField label="Description" value={String(content.description ?? "")} onChange={(value) => update(index, { description: value })} area /><TextField label="Get quote CTA" value={String(content.primaryCta ?? "")} onChange={(value) => update(index, { primaryCta: value })} /><TextField label="Quote URL" value={String(content.primaryHref ?? "/estimate")} onChange={(value) => update(index, { primaryHref: value })} /><TextField label="Call CTA" value={String(content.callCta ?? "Call Now")} onChange={(value) => update(index, { callCta: value })} /><TextField label="WhatsApp CTA" value={String(content.whatsappCta ?? "Chat on WhatsApp")} onChange={(value) => update(index, { whatsappCta: value })} /></div> : null}
        <button type="button" onClick={() => void save(index)} className="rounded-control bg-brand px-4 py-2 font-semibold">Save section</button>
      </section>;
    })}
  </div>;
}
