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
  { id: '1', name: 'Sanduni Rajapaksha', initials: 'SR', email: 'sanduni@aelinfitness.lk', role: 'owner', isActive: true },
  { id: '2', name: 'Nuwan Karunaratne', initials: 'NK', email: 'nuwan@aelinfitness.lk', role: 'manager', isActive: true },
  { id: '3', name: 'Dilani Abeywickrama', initials: 'DA', email: 'dilani@aelinfitness.lk', role: 'trainer', isActive: true },
  { id: '4', name: 'Chathura Wijesinghe', initials: 'CW', email: 'chathura@aelinfitness.lk', role: 'trainer', isActive: true },
  { id: '5', name: 'Hiruni Gunasekara', initials: 'HG', email: 'hiruni@aelinfitness.lk', role: 'receptionist', isActive: false },
]
