'use client'

import { currencyFormat } from '@/lib/currencyFormat';
import { useCartStore } from '@/store'
import React, { useMemo } from 'react'

const OrderSummary = () => {
    const hasHydrated = useCartStore(state => state.hasHydrated);
    const cart = useCartStore(state => state.cart);

    const { subTotal, tax, total, itemsICart } = useMemo(() => {
        const subTotal = cart.reduce((acc, item) => acc + item.quantity * item.price, 0);
        const tax = subTotal * 0.15;
        const total = subTotal + tax;
        const itemsICart = cart.reduce((acc, item) => acc + item.quantity, 0);
        return { subTotal, tax, total, itemsICart };
    }, [cart]);

    if (!hasHydrated) return <p>Cargando carrito...</p>;

    return (
        <div className="grid grid-cols-2">
            <span>No. Productos</span>
            <span className="text-right">
                {itemsICart >= 0
                    ?  `${itemsICart} articulo`
                    : `${itemsICart > 1} artículos`}
            </span>

            <span>Subtotal</span>
            <span className="text-right">$ {currencyFormat(subTotal)}</span>

            <span>Impuestos (15%)</span>
            <span className="text-right">$ {currencyFormat(tax)}</span>

            <span className="mt-5 text-2xl">Total:</span>
            <span className="mt-5 text-2xl text-right">$ {currencyFormat(total)}</span>
        </div>
    );
};

export default OrderSummary;
