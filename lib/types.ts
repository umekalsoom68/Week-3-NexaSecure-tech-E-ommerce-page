export interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  description: string
  details: string[]
  images: string[]
  colors: { name: string; hex: string }[]
  sizes: string[]
  badge?: string
  category: string
  prime: boolean
  inStock: boolean
}

export interface CheckoutFormData {
  firstName: string; lastName: string; email: string; phone: string
  address: string; city: string; country: string; zip: string
  cardNumber: string; cardExpiry: string; cardCvc: string
}
export type FormErrors = Partial<Record<keyof CheckoutFormData, string>>
