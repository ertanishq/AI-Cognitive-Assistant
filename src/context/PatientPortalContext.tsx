"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type {
  PatientPortalTab,
  TextSizePreference,
  PatientDailyTask,
  PatientMedicine,
  FamilyMemory,
  GameSessionResult,
  PatientProfileData,
} from "@/src/types/patientPortal"

interface PatientPortalContextType {
  activeTab: PatientPortalTab
  setActiveTab: (tab: PatientPortalTab) => void

  profile: PatientProfileData
  updateProfile: (updates: Partial<PatientProfileData>) => void

  tasks: PatientDailyTask[]
  toggleTask: (id: string) => void
  completedTasksCount: number

  medicines: PatientMedicine[]
  markMedicineTaken: (id: string) => void
  snoozeMedicine: (id: string) => void
  nextDueMedicine: PatientMedicine | undefined

  waterGlasses: number
  addWaterGlass: () => void
  resetWaterGlasses: () => void

  memories: FamilyMemory[]
  selectedMemory: FamilyMemory | null
  setSelectedMemory: (memory: FamilyMemory | null) => void

  gameResults: GameSessionResult[]
  recordGameCompletion: (gameId: "matching" | "recognition" | "sequence", gameTitle: string) => void

  textSize: TextSizePreference
  setTextSize: (size: TextSizePreference) => void

  audioEnabled: boolean
  setAudioEnabled: (enabled: boolean) => void
  speakText: (text: string) => void

  isCaregiverModalOpen: boolean
  setIsCaregiverModalOpen: (open: boolean) => void

  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
}

const DEFAULT_PROFILE: PatientProfileData = {
  patientId: "MC-PAT-738492",
  fullName: "Eleanor Vance",
  preferredName: "Eleanor",
  dateOfBirth: "1952-04-12",
  age: 74,
  emergencyContactName: "Robert Vance",
  emergencyContactPhone: "+1 (555) 019-3344",
  emergencyRelationship: "Son",
  doctorName: "Dr. Catherine Hayes",
  doctorClinic: "Portland Memory Clinic (555) 012-4400",
  caregiver: {
    name: "Robert Vance",
    relationship: "Son & Primary Caregiver",
    phoneNumber: "+1 (555) 019-3344",
    email: "robert.vance@example.com",
    lastContacted: "Yesterday at 04:30 PM",
  },
}

const INITIAL_TASKS: PatientDailyTask[] = [
  {
    id: "task-walk",
    title: "Morning gentle walk in the garden",
    timeCategory: "Morning",
    description: "Enjoy fresh air for 15 minutes",
    completed: true,
    completedAt: "08:15 AM",
    iconName: "footprints",
  },
  {
    id: "task-water",
    title: "Drink a fresh glass of water",
    timeCategory: "Morning",
    description: "Keep hydrated through the morning",
    completed: true,
    completedAt: "08:45 AM",
    iconName: "droplet",
  },
  {
    id: "task-meds",
    title: "Take morning medicine (Donepezil)",
    timeCategory: "Morning",
    description: "Take with breakfast as directed",
    completed: false,
    iconName: "pill",
  },
  {
    id: "task-brain",
    title: "Play a quick memory card game",
    timeCategory: "Afternoon",
    description: "Gentle practice for your memory",
    completed: false,
    iconName: "brain",
  },
  {
    id: "task-call",
    title: "Check in with Robert",
    timeCategory: "Evening",
    description: "Evening call with your son",
    completed: false,
    iconName: "phone",
  },
]

const INITIAL_MEDICINES: PatientMedicine[] = [
  {
    id: "med-1",
    name: "Donepezil",
    dosage: "5 mg tablet",
    scheduledTime: "08:00 AM",
    timeCategory: "Morning",
    instructions: "Take 1 tablet with breakfast and water",
    status: "due",
  },
  {
    id: "med-2",
    name: "Vitamin B12 & Calcium",
    dosage: "1 capsule",
    scheduledTime: "01:00 PM",
    timeCategory: "Afternoon",
    instructions: "Take after lunch",
    status: "upcoming",
  },
  {
    id: "med-3",
    name: "Lisinopril",
    dosage: "10 mg tablet",
    scheduledTime: "08:00 PM",
    timeCategory: "Evening",
    instructions: "Take with evening meal for blood pressure",
    status: "upcoming",
  },
]

const INITIAL_MEMORIES: FamilyMemory[] = [
  {
    id: "mem-1",
    personName: "Robert Vance",
    relationship: "Your Son",
    photoUrl: "/daymark-hero.png",
    description: "This is your son Robert. He lives nearby and visits you every Tuesday and Sunday. He loves gardening with you.",
  },
  {
    id: "mem-2",
    personName: "Sarah & Your Grandchildren",
    relationship: "Your Daughter & Grandkids",
    photoUrl: "/daymark-about.png",
    description: "Your daughter Sarah with Lily (8) and Leo (5). They love baking lemon cookies with you during holidays.",
  },
  {
    id: "mem-3",
    personName: "Thomas Vance",
    relationship: "Your Husband",
    photoUrl: "/daymark-hero.png",
    description: "Your husband Thomas by the Oregon coastal cottage. You celebrated 45 wonderful years together. Thomas was passionate about woodworking.",
  },
]

const PatientPortalContext = createContext<PatientPortalContextType | undefined>(undefined)

export function PatientPortalProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<PatientPortalTab>("home")
  const [profile, setProfile] = useState<PatientProfileData>(DEFAULT_PROFILE)
  const [tasks, setTasks] = useState<PatientDailyTask[]>(INITIAL_TASKS)
  const [medicines, setMedicines] = useState<PatientMedicine[]>(INITIAL_MEDICINES)
  const [waterGlasses, setWaterGlasses] = useState(3)
  const [memories] = useState<FamilyMemory[]>(INITIAL_MEMORIES)
  const [selectedMemory, setSelectedMemory] = useState<FamilyMemory | null>(null)
  const [gameResults, setGameResults] = useState<GameSessionResult[]>([
    {
      gameId: "matching",
      gameTitle: "Memory Card Matching",
      completedAt: "Yesterday at 03:20 PM",
      success: true,
    },
    {
      gameId: "recognition",
      gameTitle: "Picture Recognition",
      completedAt: "Yesterday at 03:35 PM",
      success: true,
    },
  ])
  const [textSize, setTextSize] = useState<TextSizePreference>("larger")
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [isCaregiverModalOpen, setIsCaregiverModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Apply text size class to document or container
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove("text-size-standard", "text-size-larger", "text-size-extra-large")
    root.classList.add(`text-size-${textSize}`)
  }, [textSize])

  function updateProfile(updates: Partial<PatientProfileData>) {
    setProfile((prev) => ({ ...prev, ...updates }))
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const nextCompleted = !task.completed
          return {
            ...task,
            completed: nextCompleted,
            completedAt: nextCompleted
              ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : undefined,
          }
        }
        return task
      })
    )
  }

  function markMedicineTaken(id: string) {
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, status: "taken", takenAt: nowStr } : med))
    )
    // Also mark related task as completed if applicable
    setTasks((prev) =>
      prev.map((t) => (t.id === "task-meds" ? { ...t, completed: true, completedAt: nowStr } : t))
    )
  }

  function snoozeMedicine(id: string) {
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, status: "snoozed" } : med))
    )
  }

  function addWaterGlass() {
    setWaterGlasses((prev) => Math.min(prev + 1, 8))
  }

  function resetWaterGlasses() {
    setWaterGlasses(0)
  }

  function recordGameCompletion(gameId: "matching" | "recognition" | "sequence", gameTitle: string) {
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setGameResults((prev) => [
      {
        gameId,
        gameTitle,
        completedAt: `Today at ${nowStr}`,
        success: true,
      },
      ...prev,
    ])
    // Mark brain game task as completed
    setTasks((prev) =>
      prev.map((t) => (t.id === "task-brain" ? { ...t, completed: true, completedAt: nowStr } : t))
    )
  }

  // Voice speech synthesis
  function speakText(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    window.speechSynthesis.cancel() // stop any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.88 // Gentle, slightly slower pacing for elder comprehension
    utterance.pitch = 1.05
    utterance.lang = "en-US"
    window.speechSynthesis.speak(utterance)
  }

  const completedTasksCount = tasks.filter((t) => t.completed).length
  const nextDueMedicine = medicines.find((m) => m.status === "due") || medicines.find((m) => m.status === "upcoming")

  return (
    <PatientPortalContext.Provider
      value={{
        activeTab,
        setActiveTab,
        profile,
        updateProfile,
        tasks,
        toggleTask,
        completedTasksCount,
        medicines,
        markMedicineTaken,
        snoozeMedicine,
        nextDueMedicine,
        waterGlasses,
        addWaterGlass,
        resetWaterGlasses,
        memories,
        selectedMemory,
        setSelectedMemory,
        gameResults,
        recordGameCompletion,
        textSize,
        setTextSize,
        audioEnabled,
        setAudioEnabled,
        speakText,
        isCaregiverModalOpen,
        setIsCaregiverModalOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
      }}
    >
      {children}
    </PatientPortalContext.Provider>
  )
}

export function usePatientPortal() {
  const context = useContext(PatientPortalContext)
  if (!context) {
    throw new Error("usePatientPortal must be used within a PatientPortalProvider")
  }
  return context
}
