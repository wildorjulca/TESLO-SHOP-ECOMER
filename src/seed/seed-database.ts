import { initialData } from "./seed"
import prisma from '../lib/prisma'

async function main() {
    // Limpia todas las tablas relacionadas
    await Promise.all([
        prisma.user.deleteMany(),
        prisma.productImage.deleteMany(),
        prisma.productSize.deleteMany(),
        prisma.productTag.deleteMany(),
        prisma.product.deleteMany(),
        prisma.category.deleteMany(),
   
    ])

    const { categories, products , users} = initialData

    await prisma.user.createMany({
        data : users
    })

    // Crear categorías
    const categoriesData = categories.map(name => ({ name }))
    await prisma.category.createMany({
        data: categoriesData
    })

    // Obtener categorías de la base y crear un map { name: id }
    const categoriesDB = await prisma.category.findMany()
    const categorieMap = categoriesDB.reduce((acc, item) => {
        acc[item.name] = item.id
        return acc
    }, {} as Record<string, string>)


    // Insertar productos
    for (const product of products) {
        const { images, type, sizes, tags, ...rest } = product

        console.log("Producto tipo:", type)
        console.log("ID categoría encontrada:", categorieMap[type])

        if (!categorieMap[type]) {
            throw new Error(`No se encontró categoryId para type: ${type}`)
        }

        // Crear producto con categoryId
        const createdProduct = await prisma.product.create({
            data: {
                ...rest,
                categoryId: categorieMap[type],
            }
        })

        const productZisemap = sizes.map((item)=> ({
            size: item,
            productId :  createdProduct.id
        }))
        await prisma.productSize.createMany({
            data: productZisemap
        })

        for (const url of images) {
            await prisma.productImage.create({
                data: {
                    url,
                    productId: createdProduct.id, // Relacionamos la imagen con el producto creado
                },
            });
        }



        // Insertar imágenes asociadas
        // for (const url of images) {
        //   await prisma.productImage.create({
        //     data: {
        //       url,
        //       productId: createdProduct.id
        //     }
        //   })
        // }

        // Si tienes tags o sizes, aquí podrías agregarlos también.
        // Ejemplo para tags (si product.tags existe):
        /*
        if(product.tags){
          for(const tag of product.tags){
            await prisma.productTag.create({
              data: {
                tag,
                productId: createdProduct.id
              }
            })
          }
        }
        */

    }

    console.log("Seed ejecutado correctamente")
}

(async () => {
    if (process.env.NODE_ENV === "production") return
    try {
        await main()
    } catch (error) {
        console.error(error)
        process.exit(1)
    } finally {
        await prisma.$disconnect()
    }
})()
