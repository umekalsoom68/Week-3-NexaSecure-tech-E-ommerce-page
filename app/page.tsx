import Navbar from '@/components/Navbar'
import HeroBanner from '@/components/HeroBanner'
import ProductCard from '@/components/ProductCard'
import { products, categories } from '@/lib/products'
import Link from 'next/link'

const PANELS = [
  { title: "Today's Deals", img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80', link: '/' },
  { title: 'New Arrivals in Electronics', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80', link: '/' },
  { title: 'Fashion Picks', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80', link: '/' },
  { title: 'Sign in for the best experience', signin: true },
]

export default function HomePage() {
  const deals = products.filter(p => p.originalPrice)
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4)

  return (
    <div className="min-h-screen bg-az-bg">
      <Navbar />

      {/* Hero Banner */}
      <HeroBanner />

      {/* ── Panel row (Amazon-style 4 boxes) ── */}
      <div className="max-w-[1500px] mx-auto px-4 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {PANELS.map((panel, i) => (
          <div key={i} className="az-card p-4">
            {panel.signin ? (
              <div className="h-full flex flex-col">
                <h3 className="text-[17px] font-bold text-[#0F1111] mb-4 leading-tight">
                  Sign in for the best experience
                </h3>
                <button className="btn-yellow px-6 py-2 text-sm mb-3">Sign in securely</button>
                <p className="text-az-link text-xs hover:underline cursor-pointer mt-auto">
                  New customer? Start here.
                </p>
              </div>
            ) : (
              <Link href={panel.link!}>
                <h3 className="text-[17px] font-bold text-[#0F1111] mb-3 hover:text-az-link transition-colors">
                  {panel.title}
                </h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.img} alt={panel.title} className="w-full aspect-square object-cover rounded mb-3"/>
                <span className="text-az-link text-sm hover:text-[#C7511F] hover:underline">See more</span>
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* ── Categories ── */}
      <div className="max-w-[1500px] mx-auto px-4 pb-2">
        <div className="az-card p-4">
          <h2 className="text-[21px] font-bold text-[#0F1111] mb-4">Shop by Category</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {categories.map(c => (
              <Link key={c.name} href="/"
                className="flex flex-col items-center gap-2 p-2 rounded hover:bg-az-panel transition-colors text-center">
                <span className="text-3xl">{c.emoji}</span>
                <span className="text-xs text-[#0F1111] font-medium leading-tight">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Today's Deals ── */}
      <section className="max-w-[1500px] mx-auto px-4 py-4">
        <div className="az-card overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <h2 className="text-[21px] font-bold text-[#0F1111]">{"Today's Deals"}</h2>
            <Link href="/" className="text-az-link text-sm hover:text-[#C7511F] hover:underline">See all deals</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-0 border-t border-gray-100">
            {deals.map((p, i) => (
              <div key={p.id} className="border-r border-b border-gray-100 last:border-r-0 p-1">
                <ProductCard p={p} idx={i}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Rated ── */}
      <section className="max-w-[1500px] mx-auto px-4 pb-4">
        <div className="az-card overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <h2 className="text-[21px] font-bold text-[#0F1111]">Top Rated Products</h2>
            <Link href="/" className="text-az-link text-sm hover:text-[#C7511F] hover:underline">See more</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border-t border-gray-100">
            {topRated.map((p, i) => (
              <div key={p.id} className="border-r border-b border-gray-100 last:border-r-0 p-1">
                <ProductCard p={p} idx={i}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Products ── */}
      <section className="max-w-[1500px] mx-auto px-4 pb-6">
        <div className="az-card overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <h2 className="text-[21px] font-bold text-[#0F1111]">All Products</h2>
            <span className="text-[#565959] text-sm">{products.length} items</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-0 border-t border-gray-100">
            {products.map((p, i) => (
              <div key={p.id} className="border-r border-b border-gray-100 last:border-r-0 p-1">
                <ProductCard p={p} idx={i}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-az-light text-white">
        <div className="bg-az-nav py-2 text-center">
          <button className="text-sm hover:underline">Back to top</button>
        </div>
        <div className="max-w-[1500px] mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {[
            {h:'Get to Know Us', links:['Careers','Blog','About ShopZone','Investor Relations']},
            {h:'Make Money with Us', links:['Sell products','Sell on ShopZone Business','Become an Affiliate']},
            {h:'ShopZone Payment', links:['Gift Cards','ShopZone Cash','Reload Your Balance']},
            {h:'Let Us Help You', links:['Your Account','Your Orders','Shipping Rates','Returns & Replacements']},
          ].map(col=>(
            <div key={col.h}>
              <h4 className="font-bold mb-3">{col.h}</h4>
              {col.links.map(l=><p key={l} className="text-gray-300 hover:text-white cursor-pointer mb-1">{l}</p>)}
            </div>
          ))}
        </div>
        <div className="bg-az-dark py-4 text-center text-xs text-gray-400">
          <p className="font-bold text-white text-lg mb-1">shopzone<span className="text-az-orange">.com</span></p>
          <p>© 2026 ShopZone ·  NexaSecure Tech · E-Commerce Project</p>
        </div>
      </footer>
    </div>
  )
}
