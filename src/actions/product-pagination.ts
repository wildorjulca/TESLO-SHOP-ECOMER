'use server'
import prisma from "@/lib/prisma"


interface PaginationOptions {
    page?: number;
    take?: number;
}
export const getPaginatedProductsWithImages =async({page=1, take= 12}: PaginationOptions)=>{
    // La función isNaN() comprueba si el valor pasado como argumento es NaN.
    // Si Number(page) devuelve NaN, entonces isNaN(Number(page)) será true.
    if(isNaN(Number(page)))  page = 1;
    if(page < 1) page = 1
    try {
        const products = await prisma.product.findMany({
            skip: (page -1) * take, // Calcula cuántos registros omitir (por ejemplo, para la página 2 omite 12)
            take: take, 
            include: {
                ProductImage: {
                    take: 2,  // la cantidad  de imagenes que va a traer para cada producto
                    select: {
                        url: true
                    }
                }
            }
        })
        const totalCount = await prisma.product.count()
        const totalPage = Math.ceil(totalCount / take)
        
        return {
            currentPage : page,
            totalPage: totalPage,
            products  : products.map(item => ({
                ... item,
                images: item.ProductImage.map(img => img.url)
            }))
        }
    } catch (error) {
        console.log({error})
        throw new Error("No se pudo cargar los productos")
        
    }

}