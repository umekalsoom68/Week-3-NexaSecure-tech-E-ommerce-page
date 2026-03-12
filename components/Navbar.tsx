'use client'
import { useState } from 'react'
import Link from 'next/link'

const NAV = ["Best Sellers","Today's Deals","Customer Service","New Releases","Prime","Electronics","Fashion","Books","Toys & Games","Home & Kitchen","Beauty","Automotive"]

export default function Navbar() {
  const [q, setQ] = useState('')
  const [mob, setMob] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {/* ── Top bar ── */}
      <div className="bg-az-dark flex items-center gap-2 px-3 py-2" style={{minHeight:60}}>

        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none shrink-0 border border-transparent hover:border-white rounded px-1 py-0.5 mr-1">
          <span className="text-white font-black text-xl tracking-tight">
            shop<span className="text-az-orange">zone</span>
          </span>
          <span className="text-az-yellow text-[9px] tracking-widest ml-0.5">.com</span>
        </Link>

        {/* Deliver to */}
        <div className="hidden lg:flex flex-col shrink-0 border border-transparent hover:border-white rounded px-2 py-1 cursor-pointer">
          <span className="text-gray-400 text-[11px] leading-tight">Deliver to</span>
          <div className="flex items-center gap-1 text-white font-bold text-[13px]">
            <svg width="11" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            Pakistan
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 flex max-w-3xl mx-2">
          <div className="flex w-full rounded overflow-hidden shadow-sm">
            <select className="bg-[#F3F3F3] text-[#555] border-r border-gray-300 text-xs px-2 hidden md:block cursor-pointer" style={{minWidth:75}}>
              <option>All</option><option>Electronics</option><option>Fashion</option>
              <option>Home</option><option>Books</option><option>Sports</option>
            </select>
            <input
              value={q} onChange={e=>setQ(e.target.value)}
              placeholder="Search ShopZone"
              className="flex-1 px-3 py-2 text-sm text-black outline-none min-w-0"
            />
            <button className="bg-az-orange hover:bg-az-hover px-4 flex items-center transition-colors shrink-0">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1 shrink-0">
          <div className="hidden lg:block border border-transparent hover:border-white rounded px-1 py-1 cursor-pointer text-lg">🇵🇰</div>

          <div className="hidden md:flex flex-col text-white border border-transparent hover:border-white rounded px-2 py-1 cursor-pointer">
            <span className="text-gray-400 text-[11px]">Hello, Sign in</span>
            <span className="text-[13px] font-bold">Account &amp; Lists ▾</span>
          </div>

          <div className="hidden lg:flex flex-col text-white border border-transparent hover:border-white rounded px-2 py-1 cursor-pointer">
            <span className="text-gray-400 text-[11px]">Returns</span>
            <span className="text-[13px] font-bold">&amp; Orders</span>
          </div>

          <Link href="/checkout" className="flex items-end gap-1 text-white border border-transparent hover:border-white rounded px-2 py-1">
            <div className="relative">
              <svg width="32" height="30" viewBox="0 0 38 34" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M2 2h3l3.3 16.5h19.4L31 2"/>
                <circle cx="12" cy="29" r="2.5" fill="currentColor"/>
                <circle cx="25" cy="29" r="2.5" fill="currentColor"/>
              </svg>
              <span className="absolute -top-1 left-[18px] bg-az-orange text-black text-[11px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center">3</span>
            </div>
            <span className="text-[13px] font-bold mb-1">Cart</span>
          </Link>

          <button className="md:hidden text-white p-1" onClick={()=>setMob(v=>!v)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ── Sub nav ── */}
      <nav className="bg-az-nav text-white text-[13px] flex items-center overflow-x-auto no-scroll">
        <button className="flex items-center gap-1.5 px-3 py-2 hover:bg-az-light whitespace-nowrap border border-transparent hover:border-white rounded-sm transition-colors shrink-0 font-medium">
          <svg width="16" height="12" viewBox="0 0 18 14" fill="currentColor">
            <rect width="18" height="2" rx="1"/><rect y="6" width="18" height="2" rx="1"/><rect y="12" width="18" height="2" rx="1"/>
          </svg>
          All
        </button>
        {NAV.map(l=>(
          <Link key={l} href="/" className="px-3 py-2 hover:bg-az-light whitespace-nowrap border border-transparent hover:border-white rounded-sm transition-colors shrink-0">
            {l}
          </Link>
        ))}
      </nav>

      {/* Mobile menu */}
      {mob && (
        <div className="md:hidden bg-az-nav text-white">
          {NAV.map(l=>(
            <Link key={l} href="/" className="block px-4 py-2.5 border-b border-az-light hover:bg-az-light" onClick={()=>setMob(false)}>
              {l}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
