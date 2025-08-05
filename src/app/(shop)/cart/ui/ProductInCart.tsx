'use client'

import { QuantitySelector } from '@/components'
import { useCartStore } from '@/store'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const ProductInCart = () => {
    const productsInCart = useCartStore((state) => state.cart)
    const updateProductQuantity = useCartStore((state) => state.updateProductQuantity)
    const removeToCart = useCartStore((state) => state.removeToCart)

    const [loaded, setloaded] = useState(false)

    useEffect(() => {
        setloaded(true)
    }, [])

    if (!loaded) {
        return (<p className='font-semibold '> Cargando items products</p>)
    }
    return (
        <>
            {
                productsInCart.map(product => (

                    <div key={`${product.id}-${product.size}`} className="flex mb-5">
                        <Image
                            src={`/products/${product.image}`}
                            width={100}
                            height={100}
                            style={{
                                width: '100px',
                                height: '100px'
                            }}
                            alt={product.title}
                            className="mr-5 rounded"
                        />

                        <div>
                            <Link href={`product/${product.slug}`}>{product.title}</Link>
                            <p>${product.price}</p>
                            <QuantitySelector
                                onQuantityChanged={(quantity) => updateProductQuantity(product, quantity)}
                                quantity={product.quantity} />
                                
                            <button
                                onClick={() => removeToCart(product)}
                                className="underline mt-3"
                            >
                                Remover
                            </button>
                        </div>

                    </div>


                ))
            }
        </>
    )
}

export default ProductInCart