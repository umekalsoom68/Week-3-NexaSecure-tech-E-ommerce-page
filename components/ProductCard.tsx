'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'

function Stars({r,n}:{r:number,n:number}) {
  const full=Math.floor(r), half=r%1>=.5
  return (
    <div className="flex items-center gap-1">
      <span className="stars text-sm">
        {'★'.repeat(full)}{half?'½':''}{' '}
      </span>
      <span className="text-az-link text-xs hover:text-[#C7511F] cursor-pointer">{n.toLocaleString()}</span>
    </div>
  )
}

export default function ProductCard({p,idx=0}:{p:Product,idx?:number}) {
  const disc = p.originalPrice ? Math.round((1-p.price/p.originalPrice)*100) : null
  const delays = ['d1','d2','d3','d4','d5','d6','d7','d8']

  return (
    <div className={`anim-up ${delays[idx%8]}`}>
      <Link href={`/product/${p.id}`}>
        <div className="az-card az-card-h cursor-pointer overflow-hidden h-full flex flex-col">
          {/* Image */}
          <div className="relative bg-white overflow-hidden" style={{aspectRatio:'1/1'}}>
            <Image src={p.images[0]} alt={p.name} fill sizes="(max-width:640px) 50vw, 25vw" className="object-contain p-4 transition-transform duration-300 hover:scale-105"/>
            {p.badge && (
              <span className={`badge absolute top-2 left-2 ${p.badge.includes('Best')||p.badge.includes('#1')?'badge-orange':p.badge==='Deal'||p.badge.includes('Limited')?'badge-red':'badge-green'}`}>
                {p.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="p-3 flex-1 flex flex-col gap-1">
            <p className="text-[11px] text-az-link font-medium">{p.brand}</p>
            <h3 className="text-sm text-[#0F1111] leading-snug line-clamp-2 hover:text-az-link transition-colors">
              {p.name}
            </h3>
            <Stars r={p.rating} n={p.reviewCount}/>

            {/* Price */}
            <div className="flex items-baseline gap-2 mt-auto pt-1">
              <span className="font-medium text-base">${p.price.toFixed(2)}</span>
              {p.originalPrice && (
                <span className="text-[#565959] line-through text-xs">${p.originalPrice.toFixed(2)}</span>
              )}
              {disc && <span className="text-az-red text-xs font-medium">({disc}% off)</span>}
            </div>

            {p.prime && <span className="prime">prime ✓</span>}

            <p className="text-[11px] text-az-green font-medium">In Stock</p>

            <button
              onClick={e=>{e.preventDefault()}}
              className="btn-yellow w-full mt-2 text-xs py-1.5"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </Link>
    </div>
  )
}
