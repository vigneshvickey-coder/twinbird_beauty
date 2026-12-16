import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { galleryCategories } from "@/data/gallery";
import { images } from "@/data/images";
import { useDemoState } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

const title = "Beauty & Academy Gallery | Twin Bird Demo";
const description = "Browse clearly labelled stock reference photography for bridal makeup, hair, skincare, nail art and professional beauty training.";
export const Route = createFileRoute("/gallery")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:image", content: images.bridalRed.src }, { name: "twitter:image", content: images.bridalRed.src }] }), component: GalleryPage });

function GalleryPage() {
  const { gallery } = useDemoState();
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const filtered = category === "All" ? gallery : gallery.filter((item) => item.category === category);
  const selectedIndex = filtered.findIndex((item) => item.id === selectedId);
  const selected = selectedIndex >= 0 ? filtered[selectedIndex] : undefined;
  const move = (direction: number) => {
    if (selectedIndex < 0 || filtered.length === 0) return;
    const next = filtered[(selectedIndex + direction + filtered.length) % filtered.length];
    if (next) setSelectedId(next.id);
  };
  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  });
  return (
    <>
      <PageHero eyebrow="Visual reference gallery" title="A study in detail, craft and celebration." description="Explore sample photographic references across beauty and training. These are licensed stock images—not Twin Bird customer work, staff, students or premises." image={images.bridalRed} />
      <section className="py-14 md:py-20"><div className="site-container">
        <div className="flex flex-wrap gap-2 border-b border-border pb-7" role="group" aria-label="Filter gallery">{galleryCategories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setSelectedId(null); }} className={cn("min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition-colors", category === item ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary")}>{item}</button>)}</div>
        <p aria-live="polite" className="mt-6 text-xs text-muted-foreground">{filtered.length} reference {filtered.length === 1 ? "photograph" : "photographs"}</p>
        <div className="mt-7 grid auto-rows-[13rem] grid-cols-2 gap-3 md:auto-rows-[16rem] lg:grid-cols-4">
          {filtered.map((item, index) => <Reveal key={item.id} delay={(index % 4) * 60} className={item.orientation === "portrait" ? "row-span-2" : ""}><button type="button" onClick={() => setSelectedId(item.id)} className="gallery-item group relative block h-full w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label={`Open ${item.title}`}><SmartImage image={item.image} className="h-full" /><div className="image-shade absolute inset-0 flex items-end justify-between gap-3 p-4 text-primary-foreground opacity-90 transition-opacity group-hover:opacity-100"><div><p className="text-[0.58rem] uppercase tracking-wider text-primary-foreground/70">{item.category}</p><p className="mt-1 font-display text-2xl leading-none">{item.title}</p></div><Expand className="h-4 w-4 shrink-0" /></div></button></Reveal>)}
        </div>
        {filtered.length === 0 && <p className="py-20 text-center font-display text-3xl text-primary">No reference photographs in this category.</p>}
        <DemoNotice className="mt-9">All gallery images are sample references from Pexels and must be replaced with verified Twin Bird photography before representing real work.</DemoNotice>
      </div></section>
      {selected && <div role="dialog" aria-modal="true" aria-label={selected.title} className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 p-4 text-primary-foreground md:p-10" onClick={(event) => { if (event.target === event.currentTarget) setSelectedId(null); }}>
        <button ref={closeRef} type="button" onClick={() => setSelectedId(null)} aria-label="Close photograph" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-primary-foreground/35 hover:bg-primary-foreground/10"><X className="h-5 w-5" /></button>
        <button type="button" onClick={() => move(-1)} aria-label="Previous photograph" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/35 hover:bg-primary-foreground/10 md:left-7"><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex max-h-full w-full max-w-5xl flex-col items-center"><SmartImage image={selected.image} eager className="max-h-[76vh] min-h-0 w-full bg-primary" imageClassName="max-h-[76vh] object-contain" /><div className="mt-4 text-center"><p className="eyebrow text-champagne">{selected.category}</p><h2 className="mt-2 font-display text-3xl">{selected.title}</h2><p className="mt-1 text-xs text-primary-foreground/55">Sample stock reference · {selectedIndex + 1} of {filtered.length}</p></div></div>
        <button type="button" onClick={() => move(1)} aria-label="Next photograph" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/35 hover:bg-primary-foreground/10 md:right-7"><ChevronRight className="h-5 w-5" /></button>
      </div>}
    </>
  );
}
