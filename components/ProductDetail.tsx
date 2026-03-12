'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/types'

function Stars({r,n}:{r:number,n:number}) {
  return (
    <div className="flex items-center gap-2">
      <span className="stars text-base">{'★'.repeat(Math.floor(r))}{'☆'.repeat(5-Math.floor(r))}</span>
      <span className="text-az-link text-sm cursor-pointer hover:text-[#C7511F]">{n.toLocaleString()} ratings</span>
    </div>
  )
}

export default function ProductDetail({product}:{product:Product}) {
  const [img, setImg]     = useState(0)
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize]   = useState('')
  const [qty, setQty]     = useState(1)
  const [sizeErr, setSizeErr] = useState(false)
  const [added, setAdded] = useState(false)
  const [tab, setTab]     = useState<'desc'|'details'|'care'>('desc')

  const disc = product.originalPrice ? Math.round((1-product.price/product.originalPrice)*100) : null
  const total = (product.price*qty).toFixed(2)

  function addToCart() {
    if (!size && product.sizes.length>1) { setSizeErr(true); return }
    setAdded(true)
    setTimeout(()=>setAdded(false), 2500)
  }

  return (
    <div className="grid lg:grid-cols-[auto_1fr_280px] gap-6 items-start">

      {/* Thumbnails */}
      <div className="hidden lg:flex flex-col gap-2">
        {product.images.map((src,i)=>(
          <button key={i} onClick={()=>setImg(i)}
            className={`w-14 h-14 border-2 rounded overflow-hidden transition-all ${img===i?'border-az-orange':'border-transparent hover:border-gray-400'}`}>
            <Image src={src} alt="" width={56} height={56} className="object-contain p-1"/>
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="az-card p-4">
        <div className="relative bg-white" style={{aspectRatio:'1/1',maxHeight:420}}>
          <Image key={img} src={product.images[img]} alt={product.name} fill className="object-contain p-4 anim-in" sizes="(max-width:1024px) 100vw, 500px" priority/>
        </div>
        {/* Mobile thumbs */}
        <div className="flex gap-2 mt-3 lg:hidden justify-center">
          {product.images.map((_,i)=>(
            <button key={i} onClick={()=>setImg(i)}
              className={`w-3 h-3 rounded-full transition-all ${img===i?'bg-az-orange':'bg-gray-300'}`}/>
          ))}
        </div>
      </div>

      {/* Info + Buy box */}
      <div className="space-y-4">
        {/* Info panel */}
        <div className="az-card p-4 space-y-3">
          {product.badge && (
            <span className={`badge ${product.badge.includes('Best')||product.badge.includes('#1')?'badge-orange':product.badge==='Deal'?'badge-red':'badge-green'}`}>
              {product.badge}
            </span>
          )}

          <p className="text-az-link text-sm">{product.brand}</p>
          <h1 className="text-xl font-medium text-[#0F1111] leading-snug">{product.name}</h1>

          <Stars r={product.rating} n={product.reviewCount}/>

          <div className="border-t border-gray-200 pt-3">
            <div className="flex items-baseline gap-3">
              <div>
                <span className="text-[11px] text-[#565959] align-top mt-1 inline-block">$</span>
                <span className="text-3xl font-light">{Math.floor(product.price)}</span>
                <span className="text-[11px] text-[#565959] align-top mt-1 inline-block">.{(product.price%1).toFixed(2).slice(2)}</span>
              </div>
              {product.originalPrice && (
                <div className="text-sm text-[#565959]">
                  <span>List: </span>
                  <span className="line-through">${product.originalPrice.toFixed(2)}</span>
                </div>
              )}
            </div>
            {disc && <p className="text-az-red text-sm font-medium">You Save: ${(product.originalPrice!-product.price).toFixed(2)} ({disc}%)</p>}
            {product.prime && <p className="prime mt-1">✓ Prime FREE Delivery</p>}
          </div>

          {/* Color */}
          <div className="border-t border-gray-200 pt-3">
            <p className="text-sm font-medium mb-2">Color: <span className="font-normal">{color}</span></p>
            <div className="flex gap-2">
              {product.colors.map(c=>(
                <button key={c.name} title={c.name} onClick={()=>setColor(c.name)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${color===c.name?'border-az-orange scale-110':'border-gray-300 hover:border-gray-500'}`}
                  style={{background:c.hex}}/>
              ))}
            </div>
          </div>

          {/* Size */}
          {product.sizes.length>1 && (
            <div>
              <p className="text-sm font-medium mb-2">Size: <span className="font-normal">{size||'—'}</span></p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s=>(
                  <button key={s} onClick={()=>{setSize(s);setSizeErr(false)}}
                    className={`px-3 py-1 text-xs border rounded transition-all ${size===s?'border-az-orange bg-orange-50 font-medium':sizeErr?'border-az-red hover:border-gray-500':'border-gray-300 hover:border-gray-500'}`}>
                    {s}
                  </button>
                ))}
              </div>
              {sizeErr && <p className="text-az-red text-xs mt-1">Please select a size</p>}
            </div>
          )}

          {/* Tabs */}
          <div className="border-t border-gray-200 pt-3">
            <div className="flex gap-0 border-b border-gray-200 mb-3">
              {(['desc','details','care'] as const).map(t=>(
                <button key={t} onClick={()=>setTab(t)}
                  className={`px-4 py-2 text-xs font-medium border-b-2 transition-all ${tab===t?'border-az-orange text-az-dark':'border-transparent text-[#565959] hover:text-az-dark'}`}>
                  {t==='desc'?'Overview':t==='details'?'Details':'Care'}
                </button>
              ))}
            </div>
            <div className="text-sm text-[#0F1111]">
              {tab==='desc' && <p className="leading-relaxed">{product.description}</p>}
              {tab==='details' && (
                <ul className="space-y-1">
                  {product.details.map((d,i)=>(
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-az-orange mt-0.5">▸</span>{d}
                    </li>
                  ))}
                </ul>
              )}
              {tab==='care' && (
                <ul className="space-y-1">
                  {['Hand wash or dry clean only','Do not tumble dry','Iron on low heat','Store in cool dry place'].map((c,i)=>(
                    <li key={i} className="flex items-center gap-2"><span className="text-az-orange">▸</span>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Buy box */}
        <div className="az-card p-4 space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-medium">${total}</span>
            {qty>1 && <span className="text-sm text-[#565959]">(${product.price.toFixed(2)} × {qty})</span>}
          </div>

          {product.prime && (
            <p className="text-az-link text-sm">
              <span className="prime">prime</span> FREE delivery <strong>Tomorrow</strong>
            </p>
          )}

          <p className="text-az-green font-medium text-sm">In Stock</p>

          {/* Qty */}
          <div>
            <label className="text-sm text-[#565959] block mb-1">Qty:</label>
            <select value={qty} onChange={e=>setQty(Number(e.target.value))}
              className="az-field" style={{width:'auto',paddingRight:'2rem'}}>
              {[1,2,3,4,5,6,7,8,9,10].map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          <button onClick={addToCart} className={`btn-yellow w-full py-2 ${added?'opacity-80':''}`}>
            {added ? '✓ Added to Cart' : 'Add to Cart'}
          </button>

          <Link href={`/checkout?pid=${product.id}&qty=${qty}`}>
            <button className="btn-orange w-full py-2 mt-0">Buy Now</button>
          </Link>

          <div className="text-xs text-[#565959] space-y-1 pt-1 border-t border-gray-100">
            <p><span className="font-medium text-[#0F1111]">Ships from</span> ShopZone</p>
            <p><span className="font-medium text-[#0F1111]">Sold by</span> ShopZone</p>
            <p><span className="font-medium text-[#0F1111]">Returns</span> Eligible for Return within 30 days</p>
          </div>
        </div>
      </div>
    </div>
  )
}
