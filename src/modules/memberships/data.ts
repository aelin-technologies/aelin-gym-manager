export interface PlanRow {
  id: string
  name: string
  description: string
  durationDays: number
  price: number
  currency: string
  isActive: boolean
  subscribers: number
}

export const PLANS: PlanRow[] = [
  {
    id: '1',
    name: 'Unlimited',
    description: 'Unlimited classes and open gym access',
    durationDays: 30,
    price: 12000,
    currency: 'LKR',
    isActive: true,
    subscribers: 668,
  },
  {
    id: '2',
    name: '10-class pack',
    description: '10 classes, valid for 60 days',
    durationDays: 60,
    price: 6500,
    currency: 'LKR',
    isActive: true,
    subscribers: 398,
  },
  {
    id: '3',
    name: 'Drop-in',
    description: 'Single-visit pass',
    durationDays: 1,
    price: 1200,
    currency: 'LKR',
    isActive: true,
    subscribers: 218,
  },
  {
    id: '4',
    name: 'Student Unlimited',
    description: 'Unlimited access, student ID required',
    durationDays: 30,
    price: 9000,
    currency: 'LKR',
    isActive: false,
    subscribers: 0,
  },
]
