"use client";
import { useState } from "react";
import Image, { StaticImageData } from "next/image";

function ImageWithLoader({ src, className, alt }: { src: StaticImageData; className?: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative">
      {!loaded && <div className="absolute inset-0 animate-pulse bg-surface" />}
      <Image
        className={className}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

export default ImageWithLoader;