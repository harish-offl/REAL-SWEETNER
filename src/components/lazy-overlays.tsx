"use client";

import dynamic from "next/dynamic";

const CartDrawer = dynamic(
  () => import("@/components/layout/cart-drawer").then((mod) => mod.CartDrawer),
  { ssr: false, loading: () => null },
);
const SearchOverlay = dynamic(
  () => import("@/components/layout/search-overlay").then((mod) => mod.SearchOverlay),
  { ssr: false, loading: () => null },
);
const MobileMenu = dynamic(
  () => import("@/components/layout/mobile-menu").then((mod) => mod.MobileMenu),
  { ssr: false, loading: () => null },
);
const Toaster = dynamic(
  () => import("@/components/layout/toaster").then((mod) => mod.Toaster),
  { ssr: false, loading: () => null },
);

export function LazyOverlays() {
  return (
    <>
      <CartDrawer />
      <SearchOverlay />
      <MobileMenu />
      <Toaster />
    </>
  );
}
