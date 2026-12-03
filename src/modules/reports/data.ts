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
  { id: '1', name: 'Sachini Wickramasinghe', initials: 'SW', plan: '10-class pack', expires: '08 Nov 2026', daysLeft: 2 },
  { id: '2', name: 'Thilina Rathnayake', initials: 'TR', plan: 'Drop-in', expires: '09 Nov 2026', daysLeft: 3 },
  { id: '3', name: 'Dilsara Fernando', initials: 'DF', plan: 'Unlimited', expires: '12 Nov 2026', daysLeft: 6 },
  { id: '4', name: 'Chamath Bandara', initials: 'CB', plan: 'Unlimited', expires: '14 Nov 2026', daysLeft: 8 },
]
