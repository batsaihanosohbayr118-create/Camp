"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Mountain } from "lucide-react";

/** Fills its (relative) parent. */
export function ImagePlaceholder() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-emerald-200 text-emerald-800/40"
    >
      <Mountain className="size-1/4 max-h-16 max-w-16" strokeWidth={1.5} />
    </div>
  );
}

type Props = Omit<ImageProps, "src" | "fill" | "onError"> & {
  src: string | null | undefined;
};

/** An image that shows a placeholder when it is missing or fails to load. */
export function ResortImage({ src, alt, ...props }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (!src || src === failedSrc) return <ImagePlaceholder />;
  return (
    <Image {...props} src={src} alt={alt} fill onError={() => setFailedSrc(src)} />
  );
}
