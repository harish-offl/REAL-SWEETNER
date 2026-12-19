"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getProductById } from "@/lib/data/products";
import { findCoupon } from "@/lib/data/content";
import { siteConfig } from "@/config/site";
import type { CartDetailedLine, CartLine, Coupon, DemoOrder } from "@/lib/types";

const CART_KEY = "rs.cart.v1";
const WISH_KEY = "rs.wishlist.v1";
const ORDERS_KEY = "rs.orders.v1";
const COUPON_KEY = "rs.coupon.v1";

type Toast = { id: number; message: string };

type StoreValue = {
  hydrated: boolean;
  cart: CartLine[];
  cartLines: CartDetailedLine[];
  cartCount: number;
  cartSubtotal: number;
  shipping: number;
  discount: number;
  total: number;
  coupon?: Coupon;
  applyCoupon: (code: string) => boolean;
  clearCoupon: () => void;
  addToCart: (productId: string, quantity?: number, variantId?: string) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  setQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  menuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toasts: Toast[];
  pushToast: (message: string) => void;
  orders: DemoOrder[];
  addOrder: (order: DemoOrder) => void;
  updateOrderStatus: (orderId: string, status: DemoOrder["status"]) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

function sameLine(line: CartLine, productId: string, variantId?: string) {
  return line.productId === productId && (line.variantId ?? "") === (variantId ?? "");
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCart(readJSON<CartLine[]>(CART_KEY, []));
      setWishlist(readJSON<string[]>(WISH_KEY, []));
      setOrders(readJSON<DemoOrder[]>(ORDERS_KEY, []));
      setCouponCode(readJSON<string | null>(COUPON_KEY, null));
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) writeJSON(CART_KEY, cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) writeJSON(WISH_KEY, wishlist);
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (hydrated) writeJSON(ORDERS_KEY, orders);
  }, [orders, hydrated]);

  useEffect(() => {
    if (hydrated) writeJSON(COUPON_KEY, couponCode);
  }, [couponCode, hydrated]);

  const pushToast = useCallback((message: string) => {
    const id = ++toastId.current;
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, variantId?: string) => {
      const product = getProductById(productId);
      if (!product || !product.inStock) return;
      setCart((current) => {
        const existing = current.find((line) => sameLine(line, productId, variantId));
        if (existing) {
          return current.map((line) =>
            sameLine(line, productId, variantId)
              ? { ...line, quantity: Math.min(line.quantity + quantity, product.stock) }
              : line,
          );
        }
        return [
          ...current,
          { productId, variantId, quantity: Math.min(quantity, product.stock) },
        ];
      });
      pushToast(`${product.shortName} added to bag`);
    },
    [pushToast],
  );

  const removeFromCart = useCallback((productId: string, variantId?: string) => {
    setCart((current) => current.filter((line) => !sameLine(line, productId, variantId)));
  }, []);

  const setQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      const product = getProductById(productId);
      const max = product?.stock ?? 99;
      if (quantity <= 0) {
        removeFromCart(productId, variantId);
        return;
      }
      setCart((current) =>
        current.map((line) =>
          sameLine(line, productId, variantId)
            ? { ...line, quantity: Math.min(quantity, max) }
            : line,
        ),
      );
    },
    [removeFromCart],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((current) => {
        if (current.includes(productId)) {
          return current.filter((id) => id !== productId);
        }
        pushToast("Saved to your wishlist");
        return [...current, productId];
      });
    },
    [pushToast],
  );

  const addOrder = useCallback((order: DemoOrder) => {
    setOrders((current) => [order, ...current]);
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: DemoOrder["status"]) => {
      setOrders((current) =>
        current.map((order) => (order.id === orderId ? { ...order, status } : order)),
      );
    },
    [],
  );

  const cartLines = useMemo<CartDetailedLine[]>(() => {
    return cart.flatMap((line) => {
      const product = getProductById(line.productId);
      if (!product) return [];
      const variant = product.variants?.find((item) => item.id === line.variantId);
      const unitPrice = variant?.price ?? product.price;
      return [
        {
          ...line,
          product,
          unitPrice,
          lineTotal: unitPrice * line.quantity,
          variantLabel: variant?.label,
        },
      ];
    });
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.lineTotal, 0),
    [cartLines],
  );

  const shipping = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= siteConfig.shipping.freeThreshold
      ? 0
      : siteConfig.shipping.flatRate;
  }, [cartSubtotal]);

  const coupon = useMemo(
    () => (couponCode ? findCoupon(couponCode) : undefined),
    [couponCode],
  );

  const applyCoupon = useCallback(
    (code: string) => {
      const found = findCoupon(code);
      if (!found) {
        pushToast("That coupon code isn't valid");
        return false;
      }
      if (cartSubtotal < found.minSubtotal) {
        pushToast(`Add more to reach the minimum for ${found.code}`);
        return false;
      }
      setCouponCode(found.code);
      pushToast(`Coupon applied — ${found.description}`);
      return true;
    },
    [cartSubtotal, pushToast],
  );

  const clearCoupon = useCallback(() => setCouponCode(null), []);

  const discount = useMemo(() => {
    if (!coupon || cartSubtotal < coupon.minSubtotal) return 0;
    const value =
      coupon.type === "percent"
        ? Math.round((cartSubtotal * coupon.value) / 100)
        : coupon.value;
    return Math.min(value, cartSubtotal);
  }, [coupon, cartSubtotal]);

  const total = Math.max(0, cartSubtotal - discount) + shipping;

  const value = useMemo<StoreValue>(
    () => ({
      hydrated,
      cart,
      cartLines,
      cartCount,
      cartSubtotal,
      shipping,
      discount,
      total,
      coupon,
      applyCoupon,
      clearCoupon,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted: (productId: string) => wishlist.includes(productId),
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      searchOpen,
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      menuOpen,
      openMenu: () => setMenuOpen(true),
      closeMenu: () => setMenuOpen(false),
      toasts,
      pushToast,
      orders,
      addOrder,
      updateOrderStatus,
    }),
    [
      hydrated,
      cart,
      cartLines,
      cartCount,
      cartSubtotal,
      shipping,
      discount,
      total,
      coupon,
      applyCoupon,
      clearCoupon,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
      wishlist,
      toggleWishlist,
      cartOpen,
      searchOpen,
      menuOpen,
      toasts,
      pushToast,
      orders,
      addOrder,
      updateOrderStatus,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}

