"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, CartState, DeliveryAddress } from '../types/cartTypes';

interface CartContextType {
  cart: CartState;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  setDeliveryAddress: (address: DeliveryAddress) => void;
  setDeliveryTerms: (terms: string) => void;
  setPaymentMethod: (method: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(() => {
    // Load cart from localStorage on initialization
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cosmotech_cart');
      if (savedCart) {
        try {
          return JSON.parse(savedCart);
        } catch (e) {
          return { items: [] };
        }
      }
    }
    return { items: [] };
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cosmotech_cart', JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    setCart(prevCart => {
      // Check if item already exists in cart
      const existingItemIndex = prevCart.items.findIndex(
        i => i.productId === item.productId
      );

      if (existingItemIndex > -1) {
        // Update quantity of existing item
        const updatedItems = [...prevCart.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + item.quantity
        };
        return { ...prevCart, items: updatedItems };
      } else {
        // Add new item
        const newItem: CartItem = {
          ...item,
          id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
        return { ...prevCart, items: [...prevCart.items, newItem] };
      }
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items.filter(item => item.id !== itemId)
    }));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    }));
  };

  const clearCart = () => {
    setCart({ items: [] });
  };

  const getTotalItems = () => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getSubtotal = () => {
    return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const setDeliveryAddress = (address: DeliveryAddress) => {
    setCart(prevCart => ({ ...prevCart, deliveryAddress: address }));
  };

  const setDeliveryTerms = (terms: string) => {
    setCart(prevCart => ({ ...prevCart, deliveryTerms: terms }));
  };

  const setPaymentMethod = (method: string) => {
    setCart(prevCart => ({ ...prevCart, paymentMethod: method }));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getSubtotal,
        setDeliveryAddress,
        setDeliveryTerms,
        setPaymentMethod
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
