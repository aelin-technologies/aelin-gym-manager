export interface CheckInRow {
  id: string
  time: string
  name: string
  initials: string
  plan: string
  branch: string
}

export const TODAY_CHECKINS: CheckInRow[] = [
  { id: '1', time: '06:42 AM', name: 'Amara Kent', initials: 'AK', plan: 'Unlimited', branch: 'Studio A' },
  { id: '2', time: '07:05 AM', name: 'Jonas Sato', initials: 'JS', plan: '10-class pack', branch: 'Studio B' },
  { id: '3', time: '07:18 AM', name: 'Rosa Torres', initials: 'RT', plan: 'Unlimited', branch: 'Studio A' },
  { id: '4', time: '08:02 AM', name: 'Nisha Fernando', initials: 'NF', plan: '10-class pack', branch: 'Studio A' },
  { id: '5', time: '09:14 AM', name: 'Dilan Perera', initials: 'DP', plan: 'Drop-in', branch: 'Studio B' },
  { id: '6', time: '09:30 AM', name: 'Kasun Silva', initials: 'KS', plan: 'Unlimited', branch: 'Studio A' },
]

export const HOURLY_TRAFFIC = [
  { hour: '6AM', value: 18 },
  { hour: '8AM', value: 42 },
  { hour: '10AM', value: 24 },
  { hour: '12PM', value: 30 },
  { hour: '2PM', value: 16 },
  { hour: '4PM', value: 38 },
  { hour: '6PM', value: 52 },
  { hour: '8PM', value: 28 },
]
