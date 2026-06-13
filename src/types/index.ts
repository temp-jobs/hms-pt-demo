export type Gender = 'Male' | 'Female' | 'Other';
export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type PatientStatus = 'Active' | 'Discharged' | 'Admitted' | 'Critical' | 'Deceased';
export type DoctorStatus = 'Available' | 'On Leave' | 'In Surgery' | 'Busy';
export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled' | 'No Show';
export type BillStatus = 'Paid' | 'Pending' | 'Partial' | 'Overdue' | 'Cancelled';
export type BedStatus = 'Occupied' | 'Available' | 'Maintenance' | 'Reserved';
export type MedicineStatus = 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Expired';
export type LabTestStatus = 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
export type InventoryCategory = 'Medical Equipment' | 'Consumables' | 'Furniture' | 'Devices';

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: Gender;
  bloodGroup: BloodGroup;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  medicalNotes: string;
  status: PatientStatus;
  registeredDate: string;
  department?: string;
}

export interface MedicalHistory {
  id: string;
  patientId: string;
  date: string;
  diagnosis: string;
  treatment: string;
  doctorId: string;
  doctorName: string;
  notes: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  date: string;
  doctorId: string;
  doctorName: string;
  medicines: { name: string; dosage: string; duration: string }[];
  notes: string;
}

export interface LabReport {
  id: string;
  patientId: string;
  testName: string;
  testDate: string;
  result: string;
  status: LabTestStatus;
  doctorId: string;
  doctorName: string;
  remarks: string;
}

export interface VisitHistory {
  id: string;
  patientId: string;
  date: string;
  type: string;
  department: string;
  doctorId: string;
  doctorName: string;
  purpose: string;
}

export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  specialization: string;
  department: string;
  phone: string;
  email: string;
  consultationFee: number;
  experience: number;
  qualification: string;
  status: DoctorStatus;
  availability: string;
  schedule: { day: string; startTime: string; endTime: string }[];
  joinedDate: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  department: string;
  status: AppointmentStatus;
  remarks: string;
}

export interface BillItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Bill {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  date: string;
  dueDate: string;
  consultationCharges: number;
  labCharges: number;
  medicineCharges: number;
  roomCharges: number;
  items: BillItem[];
  subtotal: number;
  tax: number;
  discount: number;
  totalAmount: number;
  status: BillStatus;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  batchNumber: string;
  stock: number;
  minStock: number;
  expiryDate: string;
  price: number;
  manufacturer: string;
  category: string;
  status: MedicineStatus;
}

export interface Bed {
  id: string;
  bedNumber: string;
  ward: string;
  floor: string;
  type: string;
  patientId?: string;
  patientName?: string;
  status: BedStatus;
  admissionDate?: string;
  dailyRate: number;
}

export interface LabTest {
  id: string;
  testName: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  orderedDate: string;
  completedDate?: string;
  status: LabTestStatus;
  result?: string;
  cost: number;
  department: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: InventoryCategory;
  sku: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  location: string;
  lastRestocked: string;
  supplier: string;
  price: number;
  status: MedicineStatus;
}

export interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  availableDoctors: number;
  occupiedBeds: number;
  totalBeds: number;
  monthlyRevenue: number;
  pendingBills: number;
  emergencyCases: number;
  medicineStockAlerts: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
}

export interface PatientGrowthData {
  month: string;
  newPatients: number;
  totalPatients: number;
}

export interface DepartmentData {
  name: string;
  value: number;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  time: string;
  read: boolean;
}
