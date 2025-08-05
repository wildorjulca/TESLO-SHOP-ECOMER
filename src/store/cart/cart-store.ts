import { CartProduct } from "@/interfaces";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartStoreState {
    cart: CartProduct[];
    getTotal: () => number;
    getSumaryInformation: () => {
        subTotal: number;
        tax: number;
        total: number;
        itemsICart: number;
    };
    addProductToCart: (product: CartProduct) => void;
    updateProductQuantity: (product: CartProduct, quantity: number) => void;
    removeToCart: (product: CartProduct) => void;
}

interface HydrationState {
    hasHydrated: boolean;
    setHasHydrated: (value: boolean) => void;
}

// ✅ Combinar ambos tipos
type State = CartStoreState & HydrationState;

export const useCartStore = create<State>()(
    persist(
        (set, get) => ({
            // 🟢 Estado inicial
            cart: [],
            hasHydrated: false,
            setHasHydrated: (value: boolean) => set({ hasHydrated: value }),

            // 🛒 Funciones del carrito
            getTotal: () => {
                const { cart } = get();
                return cart.reduce((acc, item) => acc + item.quantity, 0);
            },

            getSumaryInformation: () => {
                const { cart } = get();
                const subTotal = cart.reduce((acc, item) => acc + item.quantity * item.price, 0);
                const tax = subTotal * 0.15;
                const total = subTotal + tax;
                const itemsICart = cart.reduce((acc, item) => acc + item.quantity, 0);
                return { subTotal, tax, total, itemsICart };
            },

            addProductToCart: (product: CartProduct) => {
                const { cart } = get();
                const exists = cart.some(item => item.id === product.id && item.size === product.size);
                if (!exists) {
                    set({ cart: [...cart, product] });
                    return;
                }
                const updated = cart.map(item => {
                    if (item.id === product.id && item.size === product.size) {
                        return { ...item, quantity: item.quantity + product.quantity };
                    }
                    return item;
                });
                set({ cart: updated });
            },

            updateProductQuantity: (product, quantity) => {
                const { cart } = get();
                const updated = cart.map(item => {
                    if (item.id === product.id && item.size === product.size) {
                        return { ...item, quantity };
                    }
                    return item;
                });
                set({ cart: updated });
            },

            removeToCart: (product) => {
                const { cart } = get();
                const updated = cart.filter(item => !(item.id === product.id && item.size === product.size));
                set({ cart: updated });
            }
        }),
        {
            name: "shopping-cart",
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated?.(true); // 🟢 Setea la hidratación
            }
        }
    )
);
