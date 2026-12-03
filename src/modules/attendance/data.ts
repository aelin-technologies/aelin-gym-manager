export interface CheckInRow {
  id: string
  time: string
  name: string
  initials: string
  plan: string
  branch: string
}

export const TODAY_CHECKINS: CheckInRow[] = [
  { id: '1', time: '06:42 AM', name: 'Nadeeshani Perera', initials: 'NP', plan: 'Unlimited', branch: 'Matara Main' },
  { id: '2', time: '07:05 AM', name: 'Kasun Jayawardena', initials: 'KJ', plan: '10-class pack', branch: 'Akuressa Branch' },
  { id: '3', time: '07:18 AM', name: 'Dilsara Fernando', initials: 'DF', plan: 'Unlimited', branch: 'Matara Main' },
  { id: '4', time: '08:02 AM', name: 'Sachini Wickramasinghe', initials: 'SW', plan: '10-class pack', branch: 'Matara Main' },
  { id: '5', time: '09:14 AM', name: 'Thilina Rathnayake', initials: 'TR', plan: 'Drop-in', branch: 'Akuressa Branch' },
  { id: '6', time: '09:30 AM', name: 'Chamath Bandara', initials: 'CB', plan: 'Unlimited', branch: 'Matara Main' },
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
