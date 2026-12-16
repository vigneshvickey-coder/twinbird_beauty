import { ImageOff } from "lucide-react";
import { useState } from "react";
import type { DemoImage } from "@/types/demo";
import { cn } from "@/lib/utils";

export function SmartImage({
  image,
  className,
  imageClassName,
  eager = false,
  sizes,
}: {
  image: DemoImage;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {failed ? (
        <div className="flex h-full min-h-48 w-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground">
          <ImageOff className="h-6 w-6" aria-hidden="true" />
          <span className="text-xs">Photograph unavailable</span>
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          sizes={sizes}
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      )}
    </div>
  );
}
