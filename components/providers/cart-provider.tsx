"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getPurchaseOption } from "@/lib/catalog";
import { clampQuantity } from "@/lib/utils";
import type { Book, CartItem, PurchaseVariant } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (book: Book, variant?: PurchaseVariant, quantity?: number) => void;
  removeItem: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = "beaconbookstore-cart";

function normalizeStoredItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];

    const item = entry as Partial<CartItem>;
    const variant = item.variant ?? "print";
    const bookId = item.bookId ?? item.id;

    if (
      !bookId ||
      !item.slug ||
      !item.title ||
      !item.author ||
      !item.language ||
      typeof item.price !== "number" ||
      typeof item.quantity !== "number"
    ) {
      return [];
    }

    return [
      {
        cartKey: item.cartKey ?? `${bookId}:${variant}`,
        id: item.id ?? `${bookId}:${variant}`,
        bookId,
        slug: item.slug,
        title: item.title,
        author: item.author,
        language: item.language,
        variant,
        variantLabel:
          item.variantLabel ?? (variant === "pdf" ? "PDF Download" : "Print Book"),
        formatLabel:
          item.formatLabel ?? (variant === "pdf" ? "Digital PDF" : "Paperback"),
        deliveryType: item.deliveryType ?? (variant === "pdf" ? "digital" : "physical"),
        price: item.price,
        currency: item.currency ?? "MMK",
        stripeAmount: item.stripeAmount ?? item.price,
        stripeCurrency: item.stripeCurrency ?? "usd",
        quantity:
          variant === "pdf" ? 1 : Math.max(1, Math.trunc(item.quantity)),
        stock: item.stock ?? 1,
        coverTheme: item.coverTheme ?? {
          background: "#182847",
          foreground: "#f7f1e7",
          accent: "#c9a15d",
        },
      },
    ];
  });
}

function toCartItem(
  book: Book,
  variant: PurchaseVariant,
  quantity: number,
): CartItem {
  const option = getPurchaseOption(book, variant);
  const resolvedQuantity =
    option.deliveryType === "digital"
      ? 1
      : clampQuantity(quantity, option.stock ?? book.stock);

  return {
    cartKey: `${book.id}:${variant}`,
    id: `${book.id}:${variant}`,
    bookId: book.id,
    slug: book.slug,
    title: book.title,
    author: book.author,
    language: book.language,
    variant,
    variantLabel: option.label,
    formatLabel: option.formatLabel,
    deliveryType: option.deliveryType,
    price: option.price,
    currency: option.currency,
    stripeAmount: option.stripeAmount,
    stripeCurrency: option.stripeCurrency,
    quantity: resolvedQuantity,
    stock: option.stock ?? 1,
    coverTheme: book.coverTheme,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem(STORAGE_KEY);

      if (storedCart) {
        setItems(normalizeStoredItems(JSON.parse(storedCart)));
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [hydrated, items]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return {
      items,
      itemCount,
      subtotal,
      addItem: (book, variant = "print", quantity = 1) => {
        setItems((currentItems) => {
          const nextItem = toCartItem(book, variant, quantity);
          const existingItem = currentItems.find(
            (item) => item.cartKey === nextItem.cartKey,
          );

          if (!existingItem) {
            return [...currentItems, nextItem];
          }

          return currentItems.map((item) =>
            item.cartKey === nextItem.cartKey
              ? {
                  ...item,
                  quantity:
                    item.deliveryType === "digital"
                      ? 1
                      : clampQuantity(item.quantity + quantity, item.stock),
                }
              : item,
          );
        });
      },
      removeItem: (cartKey) => {
        setItems((currentItems) =>
          currentItems.filter((item) => item.cartKey !== cartKey),
        );
      },
      updateQuantity: (cartKey, quantity) => {
        setItems((currentItems) =>
          currentItems.map((item) =>
            item.cartKey === cartKey
              ? {
                  ...item,
                  quantity:
                    item.deliveryType === "digital"
                      ? 1
                      : clampQuantity(quantity, item.stock),
                }
              : item,
          ),
        );
      },
      clearCart: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

