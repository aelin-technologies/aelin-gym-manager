export type GymRole = 'owner' | 'manager' | 'receptionist' | 'trainer'

export interface StaffRow {
  id: string
  name: string
  initials: string
  email: string
  role: GymRole
  isActive: boolean
}

export const ROLE_LABEL: Record<GymRole, string> = {
  owner: 'Owner',
  manager: 'Manager',
  receptionist: 'Receptionist',
  trainer: 'Trainer',
}

export const STAFF: StaffRow[] = [
  { id: '1', name: 'Mina Herath', initials: 'MH', email: 'mina@aelinfitness.lk', role: 'owner', isActive: true },
  { id: '2', name: 'Omar Rahim', initials: 'OR', email: 'omar@aelinfitness.lk', role: 'manager', isActive: true },
  { id: '3', name: 'Lena Costa', initials: 'LC', email: 'lena@aelinfitness.lk', role: 'trainer', isActive: true },
  { id: '4', name: 'Ave Wickrama', initials: 'AW', email: 'ave@aelinfitness.lk', role: 'trainer', isActive: true },
  { id: '5', name: 'Sachi Jayasuriya', initials: 'SJ', email: 'sachi@aelinfitness.lk', role: 'receptionist', isActive: false },
]
