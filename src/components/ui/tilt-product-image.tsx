"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductVisual } from "@/components/ui/product-visual";

type TiltProductImageProps = {
  product: Product;
  className?: string;
  scale?: number;
  maxTilt?: number;
};

export function TiltProductImage({
  product,
  className,
  scale = 1,
  maxTilt = 6,
}: TiltProductImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * maxTilt;
      const rotateY = -((x - centerX) / centerX) * maxTilt;
      setTilt({ x: rotateX, y: rotateY });
    };

    const handleLeave = () => setTilt({ x: 0, y: 0 });

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);

    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, [reduceMotion, maxTilt]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex items-center justify-center overflow-hidden ${className ?? ""}`}
      style={{
        backgroundColor: product.accentSoft,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isMobile || reduceMotion ? "none" : "0.1s ease-out",
      }}
      aria-hidden="true"
    >
      <div className="absolute -right-10 -top-10 size-40 rounded-full opacity-60 blur-2xl" style={{ backgroundColor: product.accent }} />
      <div className="absolute -bottom-12 -left-8 size-40 rounded-full opacity-40 blur-2xl" style={{ backgroundColor: product.accent }} />
      <div className="leaf-grid absolute inset-0 opacity-30" />
      <div className="relative z-10" style={{ transform: `translateY(0.25rem) scale(${scale})` }}>
        <ProductVisual product={product} className="h-full w-full" />
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="absolute bottom-3 right-3 size-7 text-current opacity-40"
        style={{ color: product.accent }}
      >
        <path
          d="M38 10C22 10 12 18 10 40c16 0 26-8 28-30Z"
          fill="currentColor"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
