'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { CartItem as CartItemType, Cart } from '@/types/product';
import { Product, ProductVariant } from '@/types/product';

interface AddToCartParams {
  product: Product;
  variant?: ProductVariant;
  quantity?: number;
  customizations?: {
    customizationId: string;
    optionIds: string[];
  }[];
  specialInstructions?: string;
}

interface CartContextType {
  cart: Cart;
  items: CartItemType[];
  addToCart: (params: AddToCartParams) => void;
  removeFromCart: (itemIndex: number) => void;
  updateQuantity: (itemIndex: number, quantity: number) => void;
  updateItemInstructions: (itemIndex: number, instructions: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => Promise<boolean>;
  removePromoCode: () => void;
  totalItems: number;
  subtotal: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

const TAX_RATE = 0.16; // 16% tax
const DELIVERY_FEE = 2.0; // Fixed delivery fee
const FREE_DELIVERY_THRESHOLD = 20.0; // Free delivery over $20

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItemType[]>('qahwa-cart', []);
  const [promoCode, setPromoCode] = useState<string | undefined>();
  const [discount, setDiscount] = useState(0);

  // Calculate cart totals with safety checks
  const calculateCart = useCallback((): Cart => {
    // Filter out any invalid items (from old cart data)
    const validItems = items.filter(item =>
      item &&
      item.product &&
      typeof item.product === 'object' &&
      'basePrice' in item.product &&
      item.quantity > 0
    );

    // If we filtered out invalid items, update the cart
    if (validItems.length !== items.length) {
      setItems(validItems);
    }

    const subtotal = validItems.reduce((sum, item) => {
      let itemPrice = item.selectedVariant?.price || item.product.basePrice || 0;

      // Add customization prices
      if (item.selectedCustomizations) {
        item.selectedCustomizations.forEach(custom => {
          const customization = item.product.customizations?.find(
            c => c.id === custom.customizationId
          );
          if (customization) {
            custom.optionIds.forEach(optionId => {
              const option = customization.options.find(o => o.id === optionId);
              if (option) {
                itemPrice += option.price;
              }
            });
          }
        });
      }

      return sum + itemPrice * item.quantity;
    }, 0);

    const tax = subtotal * TAX_RATE;
    const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + tax + deliveryFee - discount;

    return {
      items: validItems,
      subtotal,
      tax,
      deliveryFee,
      discount,
      total: Math.max(0, total),
      promoCode,
    };
  }, [items, discount, promoCode, setItems]);

  const cart = calculateCart();

  const addToCart = useCallback((params: AddToCartParams) => {
    const { product, variant, quantity = 1, customizations, specialInstructions } = params;

    setItems(currentItems => {
      // Check if identical item exists (same product, variant, and customizations)
      const existingIndex = currentItems.findIndex(item => {
        if (item.product.id !== product.id) return false;
        if (item.selectedVariant?.id !== variant?.id) return false;

        // Compare customizations
        const customsMatch = JSON.stringify(item.selectedCustomizations || []) ===
                            JSON.stringify(customizations || []);

        return customsMatch;
      });

      if (existingIndex !== -1) {
        // Update quantity of existing item
        return currentItems.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // Add new item
      const newItem: CartItemType = {
        product,
        quantity,
        selectedVariant: variant,
        selectedCustomizations: customizations,
        specialInstructions,
      };

      return [...currentItems, newItem];
    });
  }, [setItems]);

  const removeFromCart = useCallback((itemIndex: number) => {
    setItems(currentItems => currentItems.filter((_, index) => index !== itemIndex));
  }, [setItems]);

  const updateQuantity = useCallback((itemIndex: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemIndex);
      return;
    }

    setItems(currentItems =>
      currentItems.map((item, index) =>
        index === itemIndex ? { ...item, quantity } : item
      )
    );
  }, [setItems, removeFromCart]);

  const updateItemInstructions = useCallback((itemIndex: number, instructions: string) => {
    setItems(currentItems =>
      currentItems.map((item, index) =>
        index === itemIndex ? { ...item, specialInstructions: instructions } : item
      )
    );
  }, [setItems]);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode(undefined);
    setDiscount(0);
  }, [setItems]);

  const applyPromoCode = useCallback(async (code: string): Promise<boolean> => {
    // TODO: Implement API call to validate promo code
    // For now, hardcoded example
    const validCodes: Record<string, number> = {
      'WELCOME10': 10, // $10 off
      'QAHWA15': 15,   // $15 off
      'FREESHIP': 0,   // Free shipping (handled separately)
    };

    const discountAmount = validCodes[code.toUpperCase()];

    if (discountAmount !== undefined) {
      setPromoCode(code.toUpperCase());
      setDiscount(discountAmount);
      return true;
    }

    return false;
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(undefined);
    setDiscount(0);
  }, []);

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const value: CartContextType = {
    cart,
    items: cart.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateItemInstructions,
    clearCart,
    applyPromoCode,
    removePromoCode,
    totalItems,
    subtotal: cart.subtotal,
    total: cart.total,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}