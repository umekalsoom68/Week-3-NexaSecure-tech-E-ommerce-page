'use client'
import { useState, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import { getProductById } from '@/lib/products'
import { validateForm, fmtCard, fmtExpiry } from '@/lib/validation'
import { CheckoutFormData, FormErrors } from '@/lib/types'

const BLANK: CheckoutFormData = {
  firstName:'', lastName:'', email:'', phone:'',
  address:'', city:'', country:'', zip:'',
  cardNumber:'', cardExpiry:'', cardCvc:'',
}

function Field({
  label, field, form, errors, touched,
  onChange, onBlur, type='text', placeholder, half=false,
}:{
  label:string; field:keyof CheckoutFormData; form:CheckoutFormData;
  errors:FormErrors; touched:Partial<Record<keyof CheckoutFormData,boolean>>;
  onChange:(f:keyof CheckoutFormData,v:string)=>void;
  onBlur:(f:keyof CheckoutFormData)=>void;
  type?:string; placeholder?:string; half?:boolean;
}) {
  const hasErr = Boolean(errors[field] && touched[field])
  const isOk   = Boolean(touched[field] && !errors[field] && form[field])
  return (
    <div className={half ? 'col-span-1' : 'col-span-2'}>
      <label className="block text-xs font-medium text-[#0F1111] mb-1">{label}</label>
      <input
        type={type} value={form[field]} placeholder={placeholder}
        onChange={e=>onChange(field,e.target.value)}
        onBlur={()=>onBlur(field)}
        className={`az-field ${hasErr?'az-err':isOk?'az-ok':''}`}
      />
      {hasErr && <p className="text-az-red text-[11px] mt-1">⚠ {errors[field]}</p>}
      {isOk  && <p className="text-az-green text-[11px] mt-1">✓ Looks good</p>}
    </div>
  )
}

function CheckoutInner() {
  const sp      = useSearchParams()
  const pid     = Number(sp.get('pid') ?? 1)
  const qty     = Number(sp.get('qty') ?? 1)
  const product = getProductById(pid)

  const [form, setForm]       = useState<CheckoutFormData>(BLANK)
  const [errors, setErrors]   = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof CheckoutFormData,boolean>>>({})
  const [step, setStep]       = useState<'shipping'|'payment'|'done'>('shipping')
  const [busy, setBusy]       = useState(false)

  useEffect(()=>{
    if (!Object.keys(touched).length) return
    const all = validateForm(form)
    const vis: FormErrors = {}
    ;(Object.keys(touched) as (keyof CheckoutFormData)[]).forEach(k=>{ if(all[k]) vis[k]=all[k] })
    setErrors(vis)
  },[form, touched])

  const change = useCallback((field:keyof CheckoutFormData, raw:string)=>{
    let v = raw
    if (field==='cardNumber') v = fmtCard(raw)
    if (field==='cardExpiry') v = fmtExpiry(raw)
    if (field==='cardCvc') v = raw.replace(/\D/g,'').slice(0,4)
    setForm(p=>({...p,[field]:v}))
  },[])

  const blur = (f:keyof CheckoutFormData) => setTouched(p=>({...p,[f]:true}))

  const shipFields: (keyof CheckoutFormData)[] = ['firstName','lastName','email','phone','address','city','country','zip']

  function next() {
    const t: Partial<Record<keyof CheckoutFormData,boolean>> = {}
    shipFields.forEach(f=>{t[f]=true})
    setTouched(p=>({...p,...t}))
    const all = validateForm(form)
    const errs: FormErrors = {}
    shipFields.forEach(f=>{ if(all[f]) errs[f]=all[f] })
    if (!Object.keys(errs).length) { setStep('payment'); window.scrollTo({top:0,behavior:'smooth'}) }
  }

  function submit() {
    const t: Partial<Record<keyof CheckoutFormData,boolean>> = {}
    ;(Object.keys(BLANK) as (keyof CheckoutFormData)[]).forEach(k=>{t[k]=true})
    setTouched(t)
    const all = validateForm(form)
    setErrors(all)
    if (!Object.keys(all).length) { setBusy(true); setTimeout(()=>{ setBusy(false); setStep('done') }, 1800) }
  }

  const subtotal  = (product?.price ?? 0) * qty
  const shipping  = subtotal >= 200 ? 0 : 5.99
  const tax       = +(subtotal * 0.08).toFixed(2)
  const total     = +(subtotal + shipping + tax).toFixed(2)
  const orderNum  = `#112-${Math.floor(1000000+Math.random()*9000000)}-${Math.floor(1000000+Math.random()*9000000)}`

  const fp = {form,errors,touched,onChange:change,onBlur:blur}

  if (step==='done') return (
    <div className="min-h-screen bg-az-bg">
      <Navbar/>
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="az-card p-8 anim-up">
          <div className="w-16 h-16 bg-az-green rounded-full flex items-center justify-center mx-auto mb-4">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h1 className="text-2xl font-medium text-[#0F1111] mb-2">Order Placed!</h1>
          <p className="text-az-green font-medium mb-1">Thank you, {form.firstName}</p>
          <p className="text-sm text-[#565959] mb-1">Confirmation sent to <strong>{form.email}</strong></p>
          <p className="text-xs text-[#565959] mb-6">Order {orderNum} · Delivery by <strong>Tomorrow</strong> with Prime</p>
          <div className="border border-gray-200 rounded p-4 mb-6 text-left text-sm">
            <div className="flex justify-between py-1"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between py-1"><span>Shipping</span><span>{shipping===0?'FREE':`$${shipping}`}</span></div>
            <div className="flex justify-between py-1"><span>Tax</span><span>${tax}</span></div>
            <div className="flex justify-between py-1 font-bold border-t border-gray-200 mt-1 pt-2"><span>Total</span><span>${total}</span></div>
          </div>
          <Link href="/"><button className="btn-yellow px-8 py-2">Continue Shopping</button></Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-az-bg">
      <Navbar/>
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          {['shipping','payment'].map((s,i)=>(
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step===s?'bg-az-orange text-white':step==='payment'&&i===0?'bg-az-green text-white':'bg-gray-200 text-gray-500'}`}>
                {step==='payment'&&i===0?'✓':i+1}
              </div>
              <span className={`text-sm font-medium capitalize ${step===s?'text-[#0F1111]':'text-[#565959]'}`}>{s}</span>
              {i===0&&<span className="text-gray-300 mx-1">›</span>}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2 space-y-4">

            {step==='shipping' && (
              <div className="az-card p-5 anim-up">
                <h2 className="text-lg font-bold text-[#0F1111] mb-4">Shipping address</h2>
                <div className="grid grid-cols-2 gap-3">
                  <Field {...fp} label="First name" field="firstName" placeholder="First name" half/>
                  <Field {...fp} label="Last name"  field="lastName"  placeholder="Last name"  half/>
                  <Field {...fp} label="Email address" field="email" placeholder="email@example.com" type="email"/>
                  <Field {...fp} label="Phone number"  field="phone" placeholder="+92 300 0000000"/>
                  <Field {...fp} label="Street address" field="address" placeholder="House No, Street, Area"/>
                  <Field {...fp} label="City"    field="city"    placeholder="Lahore" half/>
                  <Field {...fp} label="ZIP code" field="zip"    placeholder="54000"  half/>
                  <Field {...fp} label="Country" field="country" placeholder="Pakistan"/>
                </div>
                <button onClick={next} className="btn-yellow mt-4 px-8 py-2 text-sm">
                  Use this address
                </button>
              </div>
            )}

            {step==='payment' && (
              <div className="az-card p-5 anim-up">
                <div className="flex items-center gap-3 mb-4">
                  <button onClick={()=>setStep('shipping')} className="text-az-link text-sm hover:text-[#C7511F]">‹ Change</button>
                  <h2 className="text-lg font-bold text-[#0F1111]">Payment method</h2>
                </div>
                <div className="flex items-center gap-2 p-2 bg-az-panel rounded mb-4 text-xs text-[#565959]">
                  <span>🔒</span> Secure encrypted checkout
                  <span className="ml-auto flex gap-1">
                    {['VISA','MC','AMEX'].map(c=>(
                      <span key={c} className="border border-gray-300 px-1.5 py-0.5 rounded text-[10px] font-bold">{c}</span>
                    ))}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field {...fp} label="Card number" field="cardNumber" placeholder="1234 5678 9012 3456"/>
                  <Field {...fp} label="Expiry date" field="cardExpiry" placeholder="MM/YY" half/>
                  <Field {...fp} label="CVC" field="cardCvc" placeholder="123" half/>
                </div>
                <button onClick={submit} disabled={busy}
                  className="btn-orange mt-4 px-8 py-2 text-sm w-full disabled:opacity-60">
                  <span className="flex items-center justify-center gap-2">
                    {busy ? <><div className="spinner"/>Processing…</> : `Place your order · $${total}`}
                  </span>
                </button>
                <p className="text-xs text-[#565959] mt-3 leading-relaxed">
                  By placing your order, you agree to ShopZone&apos;s privacy notice and conditions of use.
                </p>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="az-card p-4 sticky top-20">
              <h2 className="text-lg font-bold text-[#0F1111] mb-3">Order Summary</h2>
              {product && (
                <div className="flex gap-3 mb-3 pb-3 border-b border-gray-100">
                  <div className="relative w-16 h-16 bg-white border border-gray-100 rounded overflow-hidden shrink-0">
                    <Image src={product.images[0]} alt={product.name} fill className="object-contain p-1" sizes="64px"/>
                  </div>
                  <div className="text-xs text-[#0F1111]">
                    <p className="font-medium leading-tight line-clamp-2 mb-1">{product.name}</p>
                    <p className="text-az-green">In Stock</p>
                    {product.prime && <p className="prime text-[11px]">prime</p>}
                    <p className="font-bold mt-1">${product.price} × {qty}</p>
                  </div>
                </div>
              )}
              <div className="space-y-2 text-sm border-b border-gray-100 pb-3 mb-3">
                <div className="flex justify-between"><span>Items ({qty})</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className={shipping===0?'text-az-green font-medium':''}>{shipping===0?'FREE':'$'+shipping}</span>
                </div>
                <div className="flex justify-between"><span>Tax (8%)</span><span>${tax}</span></div>
              </div>
              <div className="flex justify-between font-bold text-az-red text-lg mb-4">
                <span>Order total:</span><span>${total}</span>
              </div>
              {step==='shipping' ? (
                <button onClick={next} className="btn-yellow w-full py-2">Continue</button>
              ) : (
                <button onClick={submit} disabled={busy} className="btn-orange w-full py-2 disabled:opacity-60">
                  {busy ? 'Processing…' : 'Place Order'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-az-bg flex items-center justify-center">
        <div className="spinner" style={{borderColor:'#DDD',borderTopColor:'#FF9900',width:36,height:36,borderWidth:3}}/>
      </div>
    }>
      <CheckoutInner/>
    </Suspense>
  )
}
