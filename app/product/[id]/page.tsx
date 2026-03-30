import { notFound } from "next/navigation"
import { getProductById, products } from "@/lib/products"
import { ProductDetails } from "@/components/product/product-details"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id
  }))
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)
  
  if (!product) {
    return {
      title: "Product Not Found | ZAIRA"
    }
  }

  return {
    title: `${product.name} | ZAIRA`,
    description: product.description
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return <ProductDetails product={product} />
}
