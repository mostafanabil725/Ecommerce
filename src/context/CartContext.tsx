'use client';

import React, { createContext, useEffect, useState, ReactNode } from 'react';
import getUserCartApi from '@/CartActions/getUserCart';

interface CartProduct {
  count: number;
  [key: string]: unknown;
}

interface CartResponse {
  status: string;
  data: {
    products: CartProduct[];
  };
}

export interface CartContextType {
  numberOfCartItems: number;
  setNumberOfCartItems: React.Dispatch<React.SetStateAction<number>>;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartContextProviderProps {
  children: ReactNode;
}

export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItems, setNumberOfCartItems] = useState<number>(0);

  async function getUserCart(): Promise<void> {
    try {
      const response: CartResponse = await getUserCartApi();
      console.log(response);

      if (response.status === 'success' && Array.isArray(response.data.products)) {
        const countSum = response.data.products.reduce(
          (sum, product) => sum + (product.count || 0),
          0
        );
        setNumberOfCartItems(countSum);
      }
    } catch (error) {
      console.log('login please');
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItems, setNumberOfCartItems }}>
      {children}
    </CartContext.Provider>
  );
}

