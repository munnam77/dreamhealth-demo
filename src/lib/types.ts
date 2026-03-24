// Role system
export type UserRole = "admin" | "staff"

export interface MockUser {
  id: string
  name: string
  email: string
  role: UserRole
  department: string
}

// Patient
export interface Patient {
  id: string
  patientNumber: string
  name: string
  nameKana: string
  gender: "male" | "female"
  birthDate: string
  age: number
  bloodType: "A" | "B" | "O" | "AB"
  phone: string
  address: string
  insuranceNumber: string
  primaryDiagnosis: string
  allergies: string[]
  lastVisit: string
  status: "active" | "inactive" | "hospitalized"
  medicalHistory: MedicalRecord[]
  appointments: Appointment[]
}

export interface MedicalRecord {
  id: string
  date: string
  department: string
  doctor: string
  chiefComplaint: string
  diagnosis: string
  treatment: string
  notes: string
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  department: string
  doctor: string
  type: "initial" | "followup" | "checkup"
  status: "scheduled" | "completed" | "cancelled" | "noshow"
  notes?: string
}

// Staff
export interface StaffMember {
  id: string
  employeeNumber: string
  name: string
  nameKana: string
  role: "doctor" | "nurse" | "receptionist" | "admin"
  department: string
  specialization?: string
  phone: string
  email: string
  hireDate: string
  status: "active" | "onleave" | "offduty"
}

export interface AttendanceRecord {
  staffId: string
  date: string
  clockIn: string
  clockOut: string
  type: "work" | "leave" | "halfday" | "absent"
  leaveType?: "paid" | "sick" | "personal"
}

// Shifts
export interface Shift {
  id: string
  staffId: string
  staffName: string
  date: string
  startTime: string
  endTime: string
  department: string
  shiftType: "morning" | "afternoon" | "night" | "oncall"
}

// Audit
export interface AuditLog {
  id: string
  timestamp: string
  userId: string
  userName: string
  action: string
  targetType: "patient" | "staff" | "appointment" | "shift"
  targetId: string
  targetName: string
  details: string
}
