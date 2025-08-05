import prisma from "@/lib/prisma";

interface PaginationOptions {
    page?: number;
    take?: number;
    gender: 'men' | 'women' | 'kid' | 'unisex';
}
export const getPaginatedCategoryWithImages = async ({ page = 1, take = 12, gender }: PaginationOptions) => {
    if(isNaN(Number(page))) page = 1
    if(page < 1) page = 1
    
    try {
        const productos = await prisma.product.findMany({
            skip: (page - 1) * take ,
            take: take,
            include: {
                ProductImage: {
                    take: 2,
                    select: {
                        url: true
                    }
                }
            },
            where: {
                gender: gender
            }
        })
        const totalCount = await prisma.product.count({
                                                        where: {
                                                            gender: gender
                                                        }
        })
        const totalPage = Math.ceil(totalCount / take)
        return {
            currentPage: page,
            totalPage: totalPage,
            products: productos.map(prod => ({
                ...prod,
                images: prod.ProductImage.map(item => item.url)
            }))
        }

    } catch (error) {
        console.log(error)
        throw new Error("No se pudo Cargar la categoria de los productos")
    }

}