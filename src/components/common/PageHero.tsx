import type { DemoImage } from "@/types/demo";
import { SmartImage } from "@/components/common/SmartImage";
import { DemoNotice } from "@/components/common/DemoNotice";

export function PageHero({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image?: DemoImage }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="site-container grid min-h-[26rem] items-stretch gap-10 py-12 md:grid-cols-[1.25fr_.75fr] md:py-16">
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-5 text-accent">{eyebrow}</p>
          <h1 className="display-title max-w-4xl text-5xl text-primary sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">{description}</p>
          <DemoNotice className="mt-7" />
        </div>
        {image && <SmartImage image={image} eager className="hero-media min-h-64 md:min-h-80" imageClassName="object-center" />}
      </div>
    </section>
  );
}
