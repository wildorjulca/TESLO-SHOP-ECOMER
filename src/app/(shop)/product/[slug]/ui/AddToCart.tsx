'use client'

import { QuantitySelector, SizeSelector } from '@/components'
import { CartProduct, Product, Size } from '@/interfaces'
import { useCartStore } from '@/store'
import React, { useState } from 'react'

interface Props {
    product: Product
}
const AddToCart = ({ product }: Props) => {


    const { addProductToCart } = useCartStore()

    const [size, setsize] = useState<Size | undefined>()
    const [quantity, setQuantity] = useState<number>(1)
    const [posted, setposted] = useState(false)

    const addToCart = () => {
        setposted(true)

        if (!size) return
        
        const cartProduct : CartProduct  ={
            id : product.id,
            slug: product.slug,
            title: product.title,
            price : product.price,
            quantity: quantity,
            size: size,
            image : product.images[0]

        } 
        addProductToCart( cartProduct )
        setposted(false)
        setQuantity(1)
        setsize(undefined)
    }

    return (
        <>
            { posted &&  !size && (
                <p className='text-red-500 font-semibold'>Debe selecionar un talla </p>
            )}

            {/* Selector de Tallas */}
            <SizeSelector
                selectedSize={size}
                availableSizes={product.sizes}
                onSizeChanged={(size) => setsize(size)}
            />


            {/* Selector de Cantidad */}
            <QuantitySelector
                quantity={quantity}
                onQuantityChanged={(quantity) => setQuantity(quantity)}
            />


            {/* Button */}
            <button
                onClick={addToCart}
                className="btn-primary my-5 cursor-pointer">
                Agregar al carrito
            </button>
        </>
    )
}

export default AddToCart