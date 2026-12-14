import { BEER_CATEGORY, beerUnitPrice } from '@/data/craftBeers';

import { useState, useEffect } from 'react';
import { Product, CartItem, PackageCartItem, PetFoodCartItem, ExtraCartItem, LastOrder } from '@/types/product';
import { initialPetFoodProducts, PetFoodItem } from '@/data/petFoodProducts';

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (e) {
    return fallback;
  }
};

export const useCartOperations = (initialProducts: Product[]) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [petFoodProducts, setPetFoodProducts] = useState<PetFoodItem[]>(() =>
    loadFromStorage<PetFoodItem[]>('mi-super-pet-products', initialPetFoodProducts)
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage('mi-super-cart', []));
  const [packageCart, setPackageCart] = useState<PackageCartItem[]>(() => loadFromStorage('mi-super-package-cart', []));
  const [petFoodCart, setPetFoodCart] = useState<PetFoodCartItem[]>(() => {
    const data = loadFromStorage<PetFoodCartItem[] | Record<string, number>>('mi-super-pet-cart', []);
    return Array.isArray(data) ? data : [];
  });
  const [extrasCart, setExtrasCart] = useState<ExtraCartItem[]>(() => {
    const data = loadFromStorage<ExtraCartItem[] | unknown>('mi-super-extras-cart', []);
    return Array.isArray(data) ? (data as ExtraCartItem[]) : [];
  });
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(() =>
    loadFromStorage<LastOrder | null>('mi-super-last-order', null)
  );

  useEffect(() => { localStorage.setItem('mi-super-pet-products', JSON.stringify(petFoodProducts)); }, [petFoodProducts]);

  // Recarga el carrito cuando otra parte de la app (p. ej. /fitness) lo escribe en localStorage
  useEffect(() => {
    const reload = () => {
      const c = loadFromStorage<unknown>('mi-super-cart', []);
      const e = loadFromStorage<unknown>('mi-super-extras-cart', []);
      setCart(Array.isArray(c) ? (c as CartItem[]) : []);
      setExtrasCart(Array.isArray(e) ? (e as ExtraCartItem[]) : []);
    };
    window.addEventListener('mandadito-cart-updated', reload);
    return () => window.removeEventListener('mandadito-cart-updated', reload);
  }, []);

  useEffect(() => { localStorage.setItem('mi-super-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('mi-super-package-cart', JSON.stringify(packageCart)); }, [packageCart]);
  useEffect(() => { localStorage.setItem('mi-super-pet-cart', JSON.stringify(petFoodCart)); }, [petFoodCart]);
  useEffect(() => { localStorage.setItem('mi-super-extras-cart', JSON.stringify(extrasCart)); }, [extrasCart]);
  // Precio escalonado de cervezas según el total en el carrito
  useEffect(() => {
    const total = extrasCart.filter(i => i.category === BEER_CATEGORY).reduce((t, i) => t + i.quantity, 0);
    const unit = beerUnitPrice(total);
    if (extrasCart.some(i => i.category === BEER_CATEGORY && i.price !== unit)) {
      setExtrasCart(prev => prev.map(i => i.category === BEER_CATEGORY ? { ...i, price: unit } : i));
    }
  }, [extrasCart]);
  useEffect(() => {
    if (lastOrder) localStorage.setItem('mi-super-last-order', JSON.stringify(lastOrder));
    else localStorage.removeItem('mi-super-last-order');
  }, [lastOrder]);

  const saveLastOrder = (data: Omit<LastOrder, 'date'>) => {
    setLastOrder({ ...data, date: new Date().toISOString() });
  };

  const repeatLastOrder = () => {
    if (!lastOrder) return;
    setCart(lastOrder.cart || []);
    setPackageCart(lastOrder.packageCart || []);
    setPetFoodCart(lastOrder.petFoodCart || []);
    setExtrasCart(lastOrder.extrasCart || []);
  };

  const clearLastOrder = () => setLastOrder(null);

  const addToCart = (product: Product, weight: number, ripeness?: 'inmadura' | 'medio-madura' | 'madura') => {
    const totalPrice = (product.pricePerKg * weight) / 1000;
    const newItem: CartItem = {
      product,
      weight,
      totalPrice: Math.round(totalPrice * 100) / 100,
      ripeness
    };

    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(
        item => item.product.id === product.id && item.weight === weight && item.ripeness === ripeness
      );
      
      if (existingItemIndex >= 0) {
        return prevCart;
      }
      
      return [...prevCart, newItem];
    });
  };

  const removeFromCart = (productId: string, weight: number) => {
    setCart(prevCart => prevCart.filter(
      item => !(item.product.id === productId && item.weight === weight)
    ));
  };

  const updateWeight = (productId: string, oldWeight: number, newWeight: number) => {
    setCart(prevCart =>
      prevCart.map(item => {
        if (item.product.id === productId && item.weight === oldWeight) {
          const totalPrice = (item.product.pricePerKg * newWeight) / 1000;
          return {
            ...item,
            weight: newWeight,
            totalPrice: Math.round(totalPrice * 100) / 100
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setPetFoodCart([]);
    setExtrasCart([]);
  };

  const addPackageToCart = (packageData: PackageCartItem) => {
    setPackageCart(prevPackageCart => {
      const existingPackageIndex = prevPackageCart.findIndex(
        item => item.packageId === packageData.packageId
      );
      
      if (existingPackageIndex >= 0) {
        return prevPackageCart.map((item, index) => 
          index === existingPackageIndex ? packageData : item
        );
      }
      
      return [...prevPackageCart, packageData];
    });
  };

  const removePackageFromCart = (packageId: string) => {
    setPackageCart(prevPackageCart => 
      prevPackageCart.filter(item => item.packageId !== packageId)
    );
  };

  const addPetFoodToCart = (item: PetFoodCartItem) => {
    setPetFoodCart(prev => {
      const existing = prev.findIndex(p => p.id === item.id);
      if (existing >= 0) {
        return prev.map((p, i) => i === existing ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, item];
    });
  };

  const removePetFoodFromCart = (id: string) => {
    setPetFoodCart(prev => prev.filter(p => p.id !== id));
  };

  const updatePetFoodPrice = (id: string, newPrice: number) => {
    setPetFoodProducts(prev => prev.map(p => p.id === id ? { ...p, price: newPrice } : p));
    setPetFoodCart(prev => prev.map(p => p.id === id ? { ...p, price: newPrice } : p));
  };

  const addExtraToCart = (item: Omit<ExtraCartItem, 'quantity'> & { quantity?: number }) => {
    const qty = item.quantity ?? 1;
    setExtrasCart(prev => {
      const existing = prev.findIndex(p => p.id === item.id);
      if (existing >= 0) {
        return prev.map((p, i) => i === existing ? { ...p, quantity: p.quantity + qty } : p);
      }
      return [...prev, { ...item, quantity: qty }];
    });
  };

  const removeExtraFromCart = (id: string) => {
    setExtrasCart(prev => prev.filter(p => p.id !== id));
  };

  const updateExtraQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeExtraFromCart(id);
      return;
    }
    setExtrasCart(prev => prev.map(p => p.id === id ? { ...p, quantity } : p));
  };

  const getTotalPrice = () => {
    const cartTotal = cart.reduce((total, item) => total + item.totalPrice, 0);
    const packageTotal = packageCart.reduce((total, item) => total + item.totalPrice, 0);
    const petTotal = petFoodCart.reduce((total, item) => total + item.price * item.quantity, 0);
    const extrasTotal = extrasCart.reduce((total, item) => total + item.price * item.quantity, 0);
    return Math.round((cartTotal + packageTotal + petTotal + extrasTotal) * 100) / 100;
  };

  const getTotalItems = () => {
    return cart.length + packageCart.length + petFoodCart.length + extrasCart.length;
  };

  return {
    products,
    petFoodProducts,
    updatePetFoodPrice,
    cart,
    packageCart,
    petFoodCart,
    extrasCart,
    addExtraToCart,
    removeExtraFromCart,
    updateExtraQuantity,
    lastOrder,
    addToCart,
    removeFromCart,
    updateWeight,
    addPackageToCart,
    removePackageFromCart,
    addPetFoodToCart,
    removePetFoodFromCart,
    clearCart,
    saveLastOrder,
    repeatLastOrder,
    clearLastOrder,
    getTotalPrice,
    getTotalItems,
    setProducts,
    setCart
  };
};
