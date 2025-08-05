
export const revalidate  = 60

import { getPaginatedProductsWithImages } from '@/actions'
import { Title } from '@/components'
import ProductGrid from '@/components/products/product-grid/productGrid'
import { Pagination } from '@/components/ui/pagination/Pagination'
import { redirect } from 'next/navigation'
// import { initialData } from '@/seed/seed'
import React from 'react'

// const products = initialData.products

interface Props  {
    searchParams :{
      page?: string
    }
}
const ShopPage = async({ searchParams}: Props) => {
    const resolvedParams  = await searchParams
    const page = resolvedParams?.page? parseInt(resolvedParams.page) : 1
  const  { products, currentPage, totalPage } = await getPaginatedProductsWithImages({page})

  if(products.length === 0) {
    redirect("/")
  }
  // console.log(products)

  return (
    <div>
      <Title className='mb-2' title='Tienda' subtitle='Todos los productos' />
      <ProductGrid  products={products}/>
      <Pagination totalPages={ totalPage } />
    </div>
  )
}

export default ShopPage