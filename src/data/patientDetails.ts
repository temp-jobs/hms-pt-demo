import type {
  MedicalHistory, Prescription, LabReport, VisitHistory,
  RevenueData, PatientGrowthData, DepartmentData, Notification,
} from '@/types';
import { patients } from './patients';
import { allDoctors } from './doctors';
import { medicines } from './medicines';
import { diagnoses, pick, pickN, randomInt, randomPastDate } from './generators';

export const medicalHistories: MedicalHistory[] = patients.flatMap((patient) =>
  Array.from({ length: randomInt(1, 4) }, (_, i) => {
    const doctor = pick(allDoctors);
    return {
      id: `MH${patient.id}-${i + 1}`,
      patientId: patient.id,
      date: randomPastDate(365),
      diagnosis: pick(diagnoses),
      treatment: pick([
        'Prescribed medication and rest',
        'Surgical intervention recommended',
        'Physical therapy sessions',
        'Diet modification and exercise',
        'IV fluids and antibiotics',
        'Observation and follow-up in 2 weeks',
      ]),
      doctorId: doctor.id,
      doctorName: `${doctor.firstName} ${doctor.lastName}`,
      notes: pick([
        'Patient responded well to treatment',
        'Requires further investigation',
        'Condition stable',
        'Referred to specialist',
        '',
      ]),
    };
  })
);

export const prescriptions: Prescription[] = patients.flatMap((patient) =>
  Array.from({ length: randomInt(1, 3) }, (_, i) => {
    const doctor = pick(allDoctors);
    const meds = pickN(medicines, randomInt(2, 5));
    return {
      id: `RX${patient.id}-${i + 1}`,
      patientId: patient.id,
      date: randomPastDate(180),
      doctorId: doctor.id,
      doctorName: `${doctor.firstName} ${doctor.lastName}`,
      medicines: meds.map((m) => ({
        name: m.name,
        dosage: pick(['1 tablet BD', '1 tablet OD', '1 tablet TDS', '1 tablet SOS', '2 tablets BD']),
        duration: pick(['5 days', '7 days', '10 days', '14 days', '1 month']),
      })),
      notes: pick(['Take after meals', 'Take before meals', 'Avoid alcohol', 'Complete the course', '']),
    };
  })
);

export const patientLabReports: LabReport[] = patients.flatMap((patient) =>
  Array.from({ length: randomInt(1, 3) }, (_, i) => {
    const doctor = pick(allDoctors);
    const status = pick(['Completed', 'Pending', 'In Progress'] as const);
    return {
      id: `PLR${patient.id}-${i + 1}`,
      patientId: patient.id,
      testName: pick(['CBC', 'Blood Sugar', 'LFT', 'KFT', 'Thyroid Profile', 'Lipid Profile', 'X-Ray', 'ECG']),
      testDate: randomPastDate(90),
      result: status === 'Completed' ? 'Results within normal limits' : '',
      status,
      doctorId: doctor.id,
      doctorName: `${doctor.firstName} ${doctor.lastName}`,
      remarks: pick(['Routine checkup', 'Follow-up test', 'Pre-surgery evaluation', '']),
    };
  })
);

export const visitHistories: VisitHistory[] = patients.flatMap((patient) =>
  Array.from({ length: randomInt(2, 5) }, (_, i) => {
    const doctor = pick(allDoctors);
    return {
      id: `VH${patient.id}-${i + 1}`,
      patientId: patient.id,
      date: randomPastDate(365),
      type: pick(['OPD', 'IPD', 'Emergency', 'Follow-up']),
      department: doctor.department,
      doctorId: doctor.id,
      doctorName: `${doctor.firstName} ${doctor.lastName}`,
      purpose: pick([
        'Routine checkup',
        'Follow-up visit',
        'New complaint evaluation',
        'Post-operative review',
        'Emergency admission',
        'Lab report discussion',
      ]),
    };
  })
);

export const revenueData: RevenueData[] = [
  { month: 'Jan', revenue: 2850000, expenses: 1920000 },
  { month: 'Feb', revenue: 3120000, expenses: 2050000 },
  { month: 'Mar', revenue: 2980000, expenses: 1980000 },
  { month: 'Apr', revenue: 3450000, expenses: 2180000 },
  { month: 'May', revenue: 3280000, expenses: 2100000 },
  { month: 'Jun', revenue: 3560000, expenses: 2250000 },
  { month: 'Jul', revenue: 3720000, expenses: 2320000 },
  { month: 'Aug', revenue: 3380000, expenses: 2150000 },
  { month: 'Sep', revenue: 3650000, expenses: 2280000 },
  { month: 'Oct', revenue: 3890000, expenses: 2400000 },
  { month: 'Nov', revenue: 4120000, expenses: 2520000 },
  { month: 'Dec', revenue: 4350000, expenses: 2650000 },
];

export const patientGrowthData: PatientGrowthData[] = [
  { month: 'Jan', newPatients: 145, totalPatients: 1240 },
  { month: 'Feb', newPatients: 168, totalPatients: 1408 },
  { month: 'Mar', newPatients: 152, totalPatients: 1560 },
  { month: 'Apr', newPatients: 189, totalPatients: 1749 },
  { month: 'May', newPatients: 175, totalPatients: 1924 },
  { month: 'Jun', newPatients: 198, totalPatients: 2122 },
  { month: 'Jul', newPatients: 210, totalPatients: 2332 },
  { month: 'Aug', newPatients: 185, totalPatients: 2517 },
  { month: 'Sep', newPatients: 205, totalPatients: 2722 },
  { month: 'Oct', newPatients: 220, totalPatients: 2942 },
  { month: 'Nov', newPatients: 235, totalPatients: 3177 },
  { month: 'Dec', newPatients: 248, totalPatients: 3425 },
];

export const departmentData: DepartmentData[] = [
  { name: 'General Medicine', value: 28, color: '#2563EB' },
  { name: 'Cardiology', value: 18, color: '#14B8A6' },
  { name: 'Orthopedics', value: 15, color: '#8B5CF6' },
  { name: 'Pediatrics', value: 12, color: '#F59E0B' },
  { name: 'Gynecology', value: 10, color: '#EF4444' },
  { name: 'Others', value: 17, color: '#64748B' },
];

export const notifications: Notification[] = [
  { id: 'N1', title: 'Low Stock Alert', message: 'Paracetamol 500mg stock is below minimum level', type: 'warning', time: '5 min ago', read: false },
  { id: 'N2', title: 'New Appointment', message: 'Rajesh Sharma booked appointment with Dr. Patel', type: 'info', time: '15 min ago', read: false },
  { id: 'N3', title: 'Payment Received', message: 'Invoice INV-2025-1045 payment of Rs. 12,500 received', type: 'success', time: '1 hour ago', read: false },
  { id: 'N4', title: 'Emergency Admission', message: 'Critical patient admitted to ICU Ward', type: 'error', time: '2 hours ago', read: true },
  { id: 'N5', title: 'Lab Report Ready', message: 'CBC report for Priya Nair is ready for review', type: 'info', time: '3 hours ago', read: true },
  { id: 'N6', title: 'Bed Maintenance', message: 'Bed GA05 scheduled for maintenance tomorrow', type: 'warning', time: '5 hours ago', read: true },
];
