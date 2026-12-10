import { Building2, ClipboardCheck, HardHat } from "lucide-react";

import { CloudImage } from "@/components/cloud-image";
import { Reveal, RevealGroup } from "@/components/motion";
import { Container } from "@/components/ui";

export type HomeCapability = {
  title: string;
  description: string;
  logo?: { url: string; alt: string; width: number | null; height: number | null } | null;
};

const icons = [ClipboardCheck, HardHat, Building2];
const defaultItems: HomeCapability[] = [
  { title: "Project Management Consultant", description: "Expert planning, oversight & execution for construction projects" },
  { title: "Repair & Restoration Engineers", description: "Structural repairs, restoration & rehabilitation solutions" },
  { title: "Turnkey Project Developers", description: "End-to-end project development from concept to completion" },
];

export function HomeCapabilities({ items, isVisible = true }: { items?: HomeCapability[]; isVisible?: boolean }) {
  if (!isVisible) return null;
  const displayItems = items?.length === 3 ? items : defaultItems;

  return (
    <section className="section-light" aria-label="Our capabilities">
      <Container className="section-space-generous pt-0">
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayItems.map((item, index) => {
            const Icon = icons[index] ?? Building2;
            return (
              <Reveal key={`${item.title}-${index}`}>
                <article className="h-full overflow-hidden rounded-[1.35rem] border border-line bg-tint shadow-soft">
                  <div className="flex h-28 items-center justify-center rounded-b-[1.15rem] bg-dark px-6 text-accent-2">
                    {item.logo ? (
                      <CloudImage
                        src={item.logo.url}
                        alt={item.logo.alt || item.title}
                        width={item.logo.width ?? 64}
                        height={item.logo.height ?? 64}
                        sizes="64px"
                        className="max-h-16 max-w-16 object-contain"
                      />
                    ) : (
                      <Icon size={48} strokeWidth={1.65} aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex min-h-32 flex-col items-center bg-bg px-5 py-5 text-center">
                    <h2 className="font-heading text-lg font-semibold leading-snug text-ink">{item.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
