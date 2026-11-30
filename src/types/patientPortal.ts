export type PatientPortalTab =
  | "home"
  | "games"
  | "medicines"
  | "tasks"
  | "memories"
  | "progress"
  | "profile"

export type TextSizePreference = "standard" | "larger" | "extra-large"

export interface PatientDailyTask {
  id: string
  title: string
  timeCategory: "Morning" | "Afternoon" | "Evening" | "All Day"
  description?: string
  completed: boolean
  completedAt?: string
  iconName: "sun" | "droplet" | "pill" | "brain" | "footprints" | "phone" | "coffee"
}

export interface PatientMedicine {
  id: string
  name: string
  dosage: string
  scheduledTime: string
  timeCategory: "Morning" | "Afternoon" | "Evening"
  instructions: string
  status: "due" | "taken" | "upcoming" | "snoozed"
  takenAt?: string
}

export interface FamilyMemory {
  id: string
  personName: string
  relationship: string
  photoUrl: string
  description: string
  voiceAudioUrl?: string
}

export interface GameSessionResult {
  gameId: "matching" | "recognition" | "sequence"
  gameTitle: string
  completedAt: string
  success: boolean
}

export interface ConnectedCaregiver {
  name: string
  relationship: string
  phoneNumber: string
  email: string
  avatarUrl?: string
  lastContacted?: string
}

export interface PatientProfileData {
  patientId: string
  fullName: string
  preferredName: string
  dateOfBirth: string
  age: number
  emergencyContactName: string
  emergencyContactPhone: string
  emergencyRelationship: string
  doctorName: string
  doctorClinic: string
  caregiver: ConnectedCaregiver
}
