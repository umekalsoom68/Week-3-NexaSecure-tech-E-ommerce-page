import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ProductCard from '@/components/ProductCard'
import ProductDetail from '@/components/ProductDetail'
import { getProductById, getRelated } from '@/lib/products'

interface Props { params: Promise<{ id: string }> }

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = getProductById(Number(id))
  if (!product) notFound()

  const related = getRelated(product.id)

  return (
    <div className="min-h-screen bg-az-bg">
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-4 pt-3 pb-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-az-link mb-3 flex items-center gap-1 flex-wrap">
          <Link href="/" className="hover:text-[#C7511F] hover:underline">ShopZone</Link>
          <span className="text-gray-400">›</span>
          <Link href="/" className="hover:text-[#C7511F] hover:underline">{product.category}</Link>
          <span className="text-gray-400">›</span>
          <span className="text-[#0F1111] line-clamp-1">{product.brand}</span>
          <span className="text-gray-400">›</span>
          <span className="text-[#0F1111] line-clamp-1">{product.name.slice(0,40)}…</span>
        </nav>

        {/* Product detail client island */}
        <ProductDetail product={product} />

        {/* Related */}
        <div className="az-card mt-6 overflow-hidden">
          <div className="px-4 pt-4 pb-2 border-b border-gray-100">
            <h2 className="text-[21px] font-bold text-[#0F1111]">Customers also viewed</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0">
            {related.map((p, i) => (
              <div key={p.id} className="border-r border-gray-100 last:border-r-0 p-1">
                <ProductCard p={p} idx={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
