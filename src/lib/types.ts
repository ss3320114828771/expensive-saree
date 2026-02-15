export interface Product {
  id: number
  name: string
  price: string
  image: string
  category: string
  description?: string
  stock?: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: string
  customer: string
  amount: string
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Pending'
  date: string
  items?: CartItem[]
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  orders: number
  joined: string
}

export interface ContactInfo {
  phone: string
  email: string
  address: string
  village: string
  tehsil: string
  district: string
}

export interface BusinessHours {
  monday_friday: string
  saturday: string
  sunday: string
}