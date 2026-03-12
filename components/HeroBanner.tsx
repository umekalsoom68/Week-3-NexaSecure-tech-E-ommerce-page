'use client'
import { useState, useEffect } from 'react'

const SLIDES = [
  {
    bg: 'linear-gradient(135deg, #e8a020 0%, #d4450c 50%, #c0392b 100%)',
    title: 'Fire TV Cube',
    subtitle: 'Hands-free with Alexa',
    oldPrice: '$119.99',
    newPrice: '$94.99',
    note: 'Limited-time offer',
    emoji: '📺',
  },
  {
    bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    title: 'Echo Dot (5th Gen)',
    subtitle: 'Smarter, Louder & More',
    oldPrice: '$49.99',
    newPrice: '$29.99',
    note: 'Deal of the Day',
    emoji: '🔊',
  },
  {
    bg: 'linear-gradient(135deg, #0d7377 0%, #14a085 50%, #17c3b2 100%)',
    title: 'Kindle Unlimited',
    subtitle: 'Read millions of books',
    oldPrice: '$11.99/mo',
    newPrice: '$1.99/mo',
    note: '3-month intro offer',
    emoji: '📚',
  },
]

export default function HeroBanner() {
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCur(c => (c + 1) % SLIDES.length), 4500)
    return () => clearInterval(t)
  }, [])

  const s = SLIDES[cur]

  return (
    <div className="relative overflow-hidden w-full" style={{minHeight:260,background:s.bg,transition:'background 0.7s ease'}}>
      <div className="max-w-7xl mx-auto px-6 py-14 flex items-center justify-between">
        <div className="text-white anim-in" key={cur}>
          <p className="text-sm opacity-80 mb-1">{s.subtitle}</p>
          <h2 className="text-4xl md:text-5xl font-light mb-3">{s.title}</h2>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="line-through text-white/60 text-lg">{s.oldPrice}</span>
            <span className="text-5xl font-bold text-white">{s.newPrice}</span>
          </div>
          <p className="text-white/70 text-sm mb-5">{s.note}</p>
          <button className="bg-white text-az-dark font-semibold px-6 py-2 rounded-sm text-sm hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
        <div className="text-[120px] hidden md:block select-none" style={{filter:'drop-shadow(0 8px 24px rgba(0,0,0,.3))'}}>
          {s.emoji}
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_,i)=>(
          <button
            key={i}
            onClick={()=>setCur(i)}
            className={`rounded-full transition-all duration-300 ${i===cur?'w-5 h-2 bg-white':'w-2 h-2 bg-white/50'}`}
          />
        ))}
      </div>

      {/* Arrows */}
      <button onClick={()=>setCur(c=>(c-1+SLIDES.length)%SLIDES.length)}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-9 h-16 flex items-center justify-center transition-colors rounded-r">
        ‹
      </button>
      <button onClick={()=>setCur(c=>(c+1)%SLIDES.length)}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-9 h-16 flex items-center justify-center transition-colors rounded-l">
        ›
      </button>
    </div>
  )
}
