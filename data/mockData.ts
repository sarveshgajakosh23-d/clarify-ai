
import { Patient, RiskLevel, AlertLevel } from "../types";

export const MOCK_PATIENTS: Patient[] = [
  {
    id: "p1",
    name: "Rajesh Kumar",
    age: 58,
    gender: "Male",
    ward: "ICU-A",
    bed: "12",
    vitals: [
      { timestamp: "10:00", heartRate: 82, sysBP: 128, diaBP: 82, spO2: 98, respiratoryRate: 16, temperature: 98.6 },
      { timestamp: "11:00", heartRate: 85, sysBP: 125, diaBP: 80, spO2: 97, respiratoryRate: 18, temperature: 98.8 },
      { timestamp: "12:00", heartRate: 92, sysBP: 118, diaBP: 78, spO2: 95, respiratoryRate: 20, temperature: 99.2 },
      { timestamp: "13:00", heartRate: 105, sysBP: 110, diaBP: 72, spO2: 93, respiratoryRate: 24, temperature: 100.1 },
      { timestamp: "14:00", heartRate: 112, sysBP: 102, diaBP: 65, spO2: 91, respiratoryRate: 28, temperature: 101.5 }
    ],
    notes: [
      { id: "n1", timestamp: "12:30", author: "Sister Meena", role: "Nurse", content: "Patient appears slightly breathless. SpO2 dipping on room air." },
      { id: "n2", timestamp: "13:45", author: "Dr. Sharma", role: "Doctor", content: "Increased heart rate noted. Starting IV fluids. Monitor for septic shock signs." }
    ]
  },
  {
    id: "p2",
    name: "Priya Lakshmi",
    age: 34,
    gender: "Female",
    ward: "General Ward",
    bed: "B-04",
    vitals: [
      { timestamp: "08:00", heartRate: 72, sysBP: 120, diaBP: 80, spO2: 99, respiratoryRate: 14, temperature: 98.4 },
      { timestamp: "12:00", heartRate: 75, sysBP: 122, diaBP: 78, spO2: 99, respiratoryRate: 15, temperature: 98.5 }
    ],
    notes: [
      { id: "n3", timestamp: "09:00", author: "Sister Anjali", role: "Nurse", content: "Patient comfortable, eating well." }
    ]
  },
  {
    id: "p3",
    name: "Amitabh Shah",
    age: 72,
    gender: "Male",
    ward: "HDU",
    bed: "02",
    vitals: [
      { timestamp: "09:00", heartRate: 95, sysBP: 145, diaBP: 95, spO2: 94, respiratoryRate: 22, temperature: 99.0 },
      { timestamp: "10:00", heartRate: 98, sysBP: 150, diaBP: 100, spO2: 93, respiratoryRate: 24, temperature: 99.2 },
      { timestamp: "11:00", heartRate: 102, sysBP: 155, diaBP: 105, spO2: 92, respiratoryRate: 25, temperature: 99.5 }
    ],
    notes: [
      { id: "n4", timestamp: "10:30", author: "Dr. Verma", role: "Doctor", content: "BP trending upwards. Patient reporting headache. Risk of hypertensive crisis." }
    ]
  }
];
