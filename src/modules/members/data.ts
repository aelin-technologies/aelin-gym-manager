export type MemberStatus = 'active' | 'inactive' | 'blocked'

export interface MemberRow {
  id: string
  memberNo: string
  name: string
  phone: string
  initials: string
  plan: string
  status: MemberStatus
  joined: string
  sessions: number
}

export const MEMBERS: MemberRow[] = [
  { id: '1', memberNo: '00124', name: 'Amara Kent', phone: '+94 77 123 4567', initials: 'AK', plan: 'Unlimited', status: 'active', joined: '12 Jan 2026', sessions: 28 },
  { id: '2', memberNo: '00119', name: 'Jonas Sato', phone: '+94 71 234 5678', initials: 'JS', plan: '10-class pack', status: 'active', joined: '03 Feb 2026', sessions: 24 },
  { id: '3', memberNo: '00097', name: 'Rosa Torres', phone: '+94 76 345 6789', initials: 'RT', plan: 'Unlimited', status: 'active', joined: '21 Nov 2025', sessions: 21 },
  { id: '4', memberNo: '00088', name: 'Dilan Perera', phone: '+94 70 456 7890', initials: 'DP', plan: 'Drop-in', status: 'inactive', joined: '14 Oct 2025', sessions: 6 },
  { id: '5', memberNo: '00073', name: 'Nisha Fernando', phone: '+94 75 567 8901', initials: 'NF', plan: '10-class pack', status: 'active', joined: '02 Sep 2025', sessions: 15 },
  { id: '6', memberNo: '00061', name: 'Kasun Silva', phone: '+94 77 678 9012', initials: 'KS', plan: 'Unlimited', status: 'blocked', joined: '19 Jul 2025', sessions: 3 },
]
