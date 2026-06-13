export const APP_NAME = 'MediCore HMS';
export const HOSPITAL_NAME = 'Apollo MediCare Hospital';

export const COLORS = {
  primary: '#2563EB',
  secondary: '#14B8A6',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  text: '#0F172A',
  textSecondary: '#64748B',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
} as const;

export const BORDER_RADIUS = {
  card: 12,
  button: 8,
  input: 8,
  table: 12,
  modal: 16,
} as const;

export const DEPARTMENTS = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Gynecology',
  'Dermatology',
  'Oncology',
  'General Medicine',
  'Emergency',
  'Radiology',
  'Pathology',
  'Psychiatry',
  'Urology',
  'ENT',
  'Ophthalmology',
] as const;

export const GENDERS = ['Male', 'Female', 'Other'] as const;
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
export const PATIENT_STATUSES = ['Active', 'Discharged', 'Admitted', 'Critical', 'Deceased'] as const;
export const DOCTOR_STATUSES = ['Available', 'On Leave', 'In Surgery', 'Busy'] as const;
export const APPOINTMENT_STATUSES = ['Scheduled', 'Confirmed', 'Completed', 'Cancelled', 'No Show'] as const;
export const BILL_STATUSES = ['Paid', 'Pending', 'Partial', 'Overdue', 'Cancelled'] as const;
export const BED_STATUSES = ['Occupied', 'Available', 'Maintenance', 'Reserved'] as const;
export const LAB_TEST_STATUSES = ['Pending', 'In Progress', 'Completed', 'Cancelled'] as const;

export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
] as const;

export const WARDS = [
  'General Ward A', 'General Ward B', 'General Ward C',
  'ICU', 'NICU', 'CCU', 'Pediatric Ward', 'Maternity Ward',
  'Surgical Ward', 'Orthopedic Ward', 'Private Room 1', 'Private Room 2',
] as const;

export const LAB_TESTS = [
  'CBC (Complete Blood Count)',
  'Blood Sugar (Fasting)',
  'Blood Sugar (PP)',
  'MRI Scan',
  'CT Scan',
  'X-Ray Chest',
  'X-Ray Spine',
  'Liver Function Test',
  'Kidney Function Test',
  'Thyroid Profile',
  'Lipid Profile',
  'Urine Analysis',
  'ECG',
  'Echo Cardiogram',
  'HbA1c',
] as const;

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Patients', path: '/patients', icon: 'Users' },
  { label: 'Appointments', path: '/appointments', icon: 'Calendar' },
  { label: 'Doctors', path: '/doctors', icon: 'Stethoscope' },
  { label: 'IPD & Beds', path: '/ipd', icon: 'Bed' },
  { label: 'Pharmacy', path: '/pharmacy', icon: 'Pill' },
  { label: 'Laboratory', path: '/laboratory', icon: 'FlaskConical' },
  { label: 'Billing', path: '/billing', icon: 'Receipt' },
  { label: 'Inventory', path: '/inventory', icon: 'Package' },
  { label: 'Reports', path: '/reports', icon: 'BarChart3' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
] as const;

export const INVENTORY_CATEGORIES = [
  'Medical Equipment',
  'Consumables',
  'Furniture',
  'Devices',
] as const;

export const TAX_RATE = 0.18;
