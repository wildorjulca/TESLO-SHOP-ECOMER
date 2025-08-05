'use server'

import prisma from "@/lib/prisma"



export const getProductBySlug =async(slug: string) => {
    try {
        const product = await prisma.product.findFirst({
            include: {
                ProductImage: {
                    select: {
                        url: true
                    }
                },
                ProductSize : {
                    select: {
                        size: true
                    }
                }
            },
            where: {
                slug: slug
            }
        })
        if(!product) return null

        const { ProductImage, ProductSize, ...rest} = product

        console.log(ProductSize)

        return {
            ...rest,
            images : ProductImage.map(item => item.url),
            sizes: ProductSize.map(item => item.size)
        }

    } catch (error) {
        console.log(error)
        throw new Error("No se pudo Cargar la categoria de los productos")
        
    }
}