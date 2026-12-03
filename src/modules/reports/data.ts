export const REVENUE_TREND = [
  { label: 'Week 1', value: 142000 },
  { label: 'Week 2', value: 168000 },
  { label: 'Week 3', value: 151000 },
  { label: 'Week 4', value: 184000 },
]

export interface ExpiringRow {
  id: string
  name: string
  initials: string
  plan: string
  expires: string
  daysLeft: number
}

export const EXPIRING_SOON: ExpiringRow[] = [
  { id: '1', name: 'Nisha Fernando', initials: 'NF', plan: '10-class pack', expires: '08 Nov 2026', daysLeft: 2 },
  { id: '2', name: 'Dilan Perera', initials: 'DP', plan: 'Drop-in', expires: '09 Nov 2026', daysLeft: 3 },
  { id: '3', name: 'Rosa Torres', initials: 'RT', plan: 'Unlimited', expires: '12 Nov 2026', daysLeft: 6 },
  { id: '4', name: 'Kasun Silva', initials: 'KS', plan: 'Unlimited', expires: '14 Nov 2026', daysLeft: 8 },
]
