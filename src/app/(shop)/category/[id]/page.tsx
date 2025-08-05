
export const revalidate  = 60

import { getPaginatedCategoryWithImages } from '@/actions/category-pagination'
import { Title } from '@/components'
import ProductGrid from '@/components/products/product-grid/productGrid'
import { Category, initialData } from '@/seed/seed'
import { redirect } from 'next/navigation'
// import { notFound } from 'next/navigation'
import React from 'react'
import NotFound from '../not-found'
import { Pagination } from '@/components/ui/pagination/Pagination'

// const seedProducts = initialData.products
interface Props {
    params: {
        id: Category,
    },
    searchParams : {
        page?: string
    }

}
const CategoryPage = async({ params , searchParams}: Props) => {
    const gender = params.id
    
    const resolvedParams = await searchParams
    const take = 12;
    const page = resolvedParams?.page? parseInt(resolvedParams.page): 1

    // const products = seedProducts.filter((item) => item.gender === id)
    const { products, totalPage} = await getPaginatedCategoryWithImages({page, take, gender})
    if(products.length === 0){
        redirect(`/category/${gender}`)
    }


    // if(id == 'Kid'){
    //     notFound()
    // }
    const labels: Record<Category, string> = {
        'men': 'para hombres',
        'women': 'para mujeres',
        'kid': 'para niños',
        'unisex': 'para todos'
    }

    return (
        <>
            <Title
                className='mb-2'
                title={`Articulos de ${labels[gender]}`}
                subtitle='Todos los productos'
            />
            <ProductGrid
                products={products}
            />
            <Pagination totalPages={totalPage} />
        </>
    )
}

export default CategoryPage