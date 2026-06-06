import Image from "next/image";
import { cn } from "@/lib/utils";

export function FramedImage({
  src,
  alt = "",
  fit = "contain",
  objectPosition = "center",
  className,
  sizes,
  priority,
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn(
        fit === "cover" ? "object-cover" : "object-contain",
        className
      )}
      style={{ objectPosition }}
    />
  );
}
