import { CheckoutFormData, FormErrors } from './types'

export function validateForm(d: Partial<CheckoutFormData>): FormErrors {
  const e: FormErrors = {}
  if (!d.firstName?.trim()) e.firstName='Required'
  else if (d.firstName.length<2) e.firstName='Too short'
  if (!d.lastName?.trim()) e.lastName='Required'
  if (!d.email?.trim()) e.email='Required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email='Invalid email'
  if (!d.phone?.trim()) e.phone='Required'
  else if (!/^\+?[\d\s\-().]{7,15}$/.test(d.phone)) e.phone='Invalid phone'
  if (!d.address?.trim()) e.address='Required'
  if (!d.city?.trim()) e.city='Required'
  if (!d.country?.trim()) e.country='Required'
  if (!d.zip?.trim()) e.zip='Required'
  else if (!/^[\dA-Za-z\s\-]{3,10}$/.test(d.zip)) e.zip='Invalid ZIP'
  if (!d.cardNumber?.trim()) e.cardNumber='Required'
  else if (d.cardNumber.replace(/\s/g,'').length!==16) e.cardNumber='16 digits required'
  if (!d.cardExpiry?.trim()) e.cardExpiry='Required'
  else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(d.cardExpiry)) e.cardExpiry='MM/YY format'
  if (!d.cardCvc?.trim()) e.cardCvc='Required'
  else if (!/^\d{3,4}$/.test(d.cardCvc)) e.cardCvc='3-4 digits'
  return e
}

export const fmtCard=(v:string)=>v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
export const fmtExpiry=(v:string)=>{const d=v.replace(/\D/g,'').slice(0,4);return d.length>=3?`${d.slice(0,2)}/${d.slice(2)}`:d}
