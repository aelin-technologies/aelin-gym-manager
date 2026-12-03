export type PaymentMethod = 'cash' | 'bank' | 'card' | 'other'

export interface PaymentRow {
  id: string
  name: string
  initials: string
  plan: string
  amount: number
  currency: string
  method: PaymentMethod
  time: string
}

export const PAYMENTS: PaymentRow[] = [
  { id: '1', name: 'Amara Kent', initials: 'AK', plan: 'Unlimited renewal', amount: 12000, currency: 'LKR', method: 'card', time: '09:42 AM' },
  { id: '2', name: 'Jonas Sato', initials: 'JS', plan: '10-class pack', amount: 6500, currency: 'LKR', method: 'cash', time: '10:15 AM' },
  { id: '3', name: 'Rosa Torres', initials: 'RT', plan: 'Unlimited renewal', amount: 12000, currency: 'LKR', method: 'bank', time: '11:03 AM' },
  { id: '4', name: 'Dilan Perera', initials: 'DP', plan: 'Drop-in', amount: 1200, currency: 'LKR', method: 'cash', time: '12:28 PM' },
  { id: '5', name: 'Nisha Fernando', initials: 'NF', plan: '10-class pack', amount: 6500, currency: 'LKR', method: 'card', time: '02:10 PM' },
]

export const METHOD_LABEL: Record<PaymentMethod, string> = {
  cash: 'Cash',
  bank: 'Bank',
  card: 'Card',
  other: 'Other',
}
