import type {
  Gender, BloodGroup, PatientStatus, DoctorStatus,
  AppointmentStatus, BillStatus, BedStatus, LabTestStatus,
} from '@/types';
import { DEPARTMENTS, GENDERS, BLOOD_GROUPS, TIME_SLOTS, WARDS, LAB_TESTS } from '@/constants';

const firstNames = {
  Male: ['Rajesh', 'Amit', 'Vikram', 'Suresh', 'Ramesh', 'Arun', 'Karthik', 'Sanjay', 'Prakash', 'Manoj', 'Deepak', 'Rahul', 'Anil', 'Sunil', 'Naveen', 'Gopal', 'Harish', 'Mahesh', 'Ravi', 'Ashok', 'Vijay', 'Srinivas', 'Mohan', 'Ganesh', 'Balaji'],
  Female: ['Priya', 'Anita', 'Lakshmi', 'Meena', 'Kavitha', 'Divya', 'Sunita', 'Rekha', 'Pooja', 'Neha', 'Swati', 'Radha', 'Geeta', 'Shanti', 'Uma', 'Padma', 'Vijaya', 'Saroja', 'Malathi', 'Kamala', 'Indira', 'Sushma', 'Latha', 'Nirmala', 'Revathi'],
  Other: ['Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan'],
};

const lastNames = ['Sharma', 'Patel', 'Kumar', 'Reddy', 'Nair', 'Iyer', 'Gupta', 'Singh', 'Rao', 'Menon', 'Pillai', 'Desai', 'Joshi', 'Verma', 'Agarwal', 'Mehta', 'Shah', 'Kapoor', 'Malhotra', 'Chopra', 'Bhat', 'Hegde', 'Murthy', 'Shetty', 'Kulkarni'];

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow'];

const specializations = [
  { spec: 'Cardiologist', dept: 'Cardiology' },
  { spec: 'Neurologist', dept: 'Neurology' },
  { spec: 'Orthopedic Surgeon', dept: 'Orthopedics' },
  { spec: 'Pediatrician', dept: 'Pediatrics' },
  { spec: 'Gynecologist', dept: 'Gynecology' },
  { spec: 'Dermatologist', dept: 'Dermatology' },
  { spec: 'Oncologist', dept: 'Oncology' },
  { spec: 'General Physician', dept: 'General Medicine' },
  { spec: 'Emergency Medicine', dept: 'Emergency' },
  { spec: 'Radiologist', dept: 'Radiology' },
  { spec: 'Pathologist', dept: 'Pathology' },
  { spec: 'Psychiatrist', dept: 'Psychiatry' },
  { spec: 'Urologist', dept: 'Urology' },
  { spec: 'ENT Specialist', dept: 'ENT' },
  { spec: 'Ophthalmologist', dept: 'Ophthalmology' },
];

const medicineNames = [
  { name: 'Paracetamol 500mg', generic: 'Acetaminophen', category: 'Analgesic' },
  { name: 'Amoxicillin 250mg', generic: 'Amoxicillin', category: 'Antibiotic' },
  { name: 'Metformin 500mg', generic: 'Metformin', category: 'Antidiabetic' },
  { name: 'Atorvastatin 10mg', generic: 'Atorvastatin', category: 'Statin' },
  { name: 'Omeprazole 20mg', generic: 'Omeprazole', category: 'PPI' },
  { name: 'Amlodipine 5mg', generic: 'Amlodipine', category: 'Antihypertensive' },
  { name: 'Cetirizine 10mg', generic: 'Cetirizine', category: 'Antihistamine' },
  { name: 'Azithromycin 500mg', generic: 'Azithromycin', category: 'Antibiotic' },
  { name: 'Pantoprazole 40mg', generic: 'Pantoprazole', category: 'PPI' },
  { name: 'Losartan 50mg', generic: 'Losartan', category: 'Antihypertensive' },
  { name: 'Ibuprofen 400mg', generic: 'Ibuprofen', category: 'NSAID' },
  { name: 'Metoprolol 25mg', generic: 'Metoprolol', category: 'Beta Blocker' },
  { name: 'Levothyroxine 50mcg', generic: 'Levothyroxine', category: 'Thyroid' },
  { name: 'Salbutamol Inhaler', generic: 'Albuterol', category: 'Bronchodilator' },
  { name: 'Insulin Glargine', generic: 'Insulin', category: 'Antidiabetic' },
  { name: 'Warfarin 5mg', generic: 'Warfarin', category: 'Anticoagulant' },
  { name: 'Furosemide 40mg', generic: 'Furosemide', category: 'Diuretic' },
  { name: 'Prednisolone 5mg', generic: 'Prednisolone', category: 'Corticosteroid' },
  { name: 'Clopidogrel 75mg', generic: 'Clopidogrel', category: 'Antiplatelet' },
  { name: 'Gabapentin 300mg', generic: 'Gabapentin', category: 'Anticonvulsant' },
  { name: 'Tramadol 50mg', generic: 'Tramadol', category: 'Analgesic' },
  { name: 'Dexamethasone 4mg', generic: 'Dexamethasone', category: 'Corticosteroid' },
  { name: 'Ranitidine 150mg', generic: 'Ranitidine', category: 'H2 Blocker' },
  { name: 'Doxycycline 100mg', generic: 'Doxycycline', category: 'Antibiotic' },
  { name: 'Montelukast 10mg', generic: 'Montelukast', category: 'Leukotriene Inhibitor' },
  { name: 'Aspirin 75mg', generic: 'Aspirin', category: 'Antiplatelet' },
  { name: 'Ciprofloxacin 500mg', generic: 'Ciprofloxacin', category: 'Antibiotic' },
  { name: 'Diclofenac 50mg', generic: 'Diclofenac', category: 'NSAID' },
  { name: 'Hydrochlorothiazide 25mg', generic: 'HCTZ', category: 'Diuretic' },
  { name: 'Sertraline 50mg', generic: 'Sertraline', category: 'Antidepressant' },
  { name: 'Vitamin D3 60000IU', generic: 'Cholecalciferol', category: 'Supplement' },
  { name: 'Calcium Carbonate 500mg', generic: 'Calcium', category: 'Supplement' },
  { name: 'Iron Folic Acid', generic: 'Ferrous Sulfate', category: 'Supplement' },
  { name: 'Multivitamin', generic: 'Multivitamin', category: 'Supplement' },
  { name: 'ORS Sachets', generic: 'Oral Rehydration', category: 'Electrolyte' },
  { name: 'Betadine Solution', generic: 'Povidone Iodine', category: 'Antiseptic' },
  { name: 'Normal Saline 500ml', generic: 'Sodium Chloride', category: 'IV Fluid' },
  { name: 'Ringer Lactate 500ml', generic: 'Ringer Lactate', category: 'IV Fluid' },
  { name: 'Ceftriaxone 1g', generic: 'Ceftriaxone', category: 'Antibiotic' },
  { name: 'Ondansetron 4mg', generic: 'Ondansetron', category: 'Antiemetic' },
  { name: 'Pheniramine 22.75mg', generic: 'Chlorpheniramine', category: 'Antihistamine' },
  { name: 'Diazepam 5mg', generic: 'Diazepam', category: 'Anxiolytic' },
  { name: 'Morphine 10mg', generic: 'Morphine', category: 'Analgesic' },
  { name: 'Heparin 5000IU', generic: 'Heparin', category: 'Anticoagulant' },
  { name: 'Adrenaline 1mg', generic: 'Epinephrine', category: 'Emergency' },
  { name: 'Atropine 0.6mg', generic: 'Atropine', category: 'Anticholinergic' },
  { name: 'Dopamine 200mg', generic: 'Dopamine', category: 'Vasopressor' },
  { name: 'Nitroglycerin 2.6mg', generic: 'Nitroglycerin', category: 'Vasodilator' },
  { name: 'Digoxin 0.25mg', generic: 'Digoxin', category: 'Cardiac Glycoside' },
  { name: 'Spironolactone 25mg', generic: 'Spironolactone', category: 'Diuretic' },
  { name: 'Telmisartan 40mg', generic: 'Telmisartan', category: 'Antihypertensive' },
  { name: 'Rosuvastatin 10mg', generic: 'Rosuvastatin', category: 'Statin' },
  { name: 'Glimepiride 2mg', generic: 'Glimepiride', category: 'Antidiabetic' },
  { name: 'Sitagliptin 100mg', generic: 'Sitagliptin', category: 'Antidiabetic' },
  { name: 'Budesonide Inhaler', generic: 'Budesonide', category: 'Corticosteroid' },
];

const manufacturers = ['Sun Pharma', 'Cipla', 'Dr. Reddy\'s', 'Lupin', 'Abbott', 'Glenmark', 'Torrent', 'Alkem', 'Mankind', 'Zydus'];

const diagnoses = [
  'Hypertension', 'Type 2 Diabetes Mellitus', 'Acute Bronchitis', 'Migraine',
  'Osteoarthritis', 'Gastroesophageal Reflux Disease', 'Anemia', 'Hypothyroidism',
  'Urinary Tract Infection', 'Viral Fever', 'Dengue Fever', 'Typhoid',
  'Pneumonia', 'Asthma', 'Coronary Artery Disease', 'Chronic Kidney Disease',
  'Rheumatoid Arthritis', 'Depression', 'Anxiety Disorder', 'Skin Allergy',
];

const inventoryItems = [
  { name: 'Surgical Gloves (Box)', category: 'Consumables' as const, unit: 'Box' },
  { name: 'Syringes 5ml (Pack)', category: 'Consumables' as const, unit: 'Pack' },
  { name: 'IV Cannula 18G', category: 'Consumables' as const, unit: 'Piece' },
  { name: 'Bandage Roll', category: 'Consumables' as const, unit: 'Roll' },
  { name: 'Gauze Pads', category: 'Consumables' as const, unit: 'Pack' },
  { name: 'Face Masks N95', category: 'Consumables' as const, unit: 'Box' },
  { name: 'Surgical Sutures', category: 'Consumables' as const, unit: 'Pack' },
  { name: 'Urine Collection Bag', category: 'Consumables' as const, unit: 'Piece' },
  { name: 'ECG Machine', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Defibrillator', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Ventilator', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Patient Monitor', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Infusion Pump', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Wheelchair', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Stretcher', category: 'Medical Equipment' as const, unit: 'Unit' },
  { name: 'Hospital Bed (Electric)', category: 'Furniture' as const, unit: 'Unit' },
  { name: 'Bedside Table', category: 'Furniture' as const, unit: 'Unit' },
  { name: 'IV Stand', category: 'Furniture' as const, unit: 'Unit' },
  { name: 'Doctor\'s Chair', category: 'Furniture' as const, unit: 'Unit' },
  { name: 'Waiting Room Sofa', category: 'Furniture' as const, unit: 'Unit' },
  { name: 'Digital Thermometer', category: 'Devices' as const, unit: 'Unit' },
  { name: 'BP Monitor Digital', category: 'Devices' as const, unit: 'Unit' },
  { name: 'Pulse Oximeter', category: 'Devices' as const, unit: 'Unit' },
  { name: 'Glucometer', category: 'Devices' as const, unit: 'Unit' },
  { name: 'Nebulizer Machine', category: 'Devices' as const, unit: 'Unit' },
  { name: 'Ultrasound Machine', category: 'Devices' as const, unit: 'Unit' },
  { name: 'X-Ray Machine', category: 'Devices' as const, unit: 'Unit' },
  { name: 'CT Scanner', category: 'Devices' as const, unit: 'Unit' },
  { name: 'MRI Machine', category: 'Devices' as const, unit: 'Unit' },
  { name: 'Lab Microscope', category: 'Devices' as const, unit: 'Unit' },
];

// Seeded PRNG for deterministic mock data (prevents SSR hydration mismatches)
let seed = 42;
const seededRandom = (): number => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0x100000000;
};

const REFERENCE_DATE = new Date('2025-06-14');

export const pick = <T>(arr: readonly T[]): T => arr[Math.floor(seededRandom() * arr.length)];

export const pickN = <T>(arr: readonly T[], n: number): T[] => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, n);
};

export const randomInt = (min: number, max: number): number =>
  Math.floor(seededRandom() * (max - min + 1)) + min;

export const randomPhone = (): string => {
  const prefixes = ['98', '97', '96', '95', '94', '93', '91', '90', '89', '88', '87', '86', '85', '84', '83', '82', '81', '80', '79', '78', '77', '76', '75', '74', '73', '72', '70'];
  return `${pick(prefixes)}${randomInt(10000000, 99999999)}`;
};

export const randomDate = (startYear: number, endYear: number): string => {
  const start = new Date(startYear, 0, 1);
  const end = new Date(endYear, 11, 31);
  const date = new Date(start.getTime() + seededRandom() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
};

export const randomFutureDate = (daysAhead: number): string => {
  const date = new Date(REFERENCE_DATE);
  date.setDate(date.getDate() + randomInt(1, daysAhead));
  return date.toISOString().split('T')[0];
};

export const randomPastDate = (daysBack: number): string => {
  const date = new Date(REFERENCE_DATE);
  date.setDate(date.getDate() - randomInt(1, daysBack));
  return date.toISOString().split('T')[0];
};

export const generateName = (gender: Gender): { firstName: string; lastName: string } => {
  const names = firstNames[gender];
  return { firstName: pick(names), lastName: pick(lastNames) };
};

export {
  firstNames, lastNames, cities, specializations, medicineNames,
  manufacturers, diagnoses, inventoryItems, DEPARTMENTS, GENDERS,
  BLOOD_GROUPS, TIME_SLOTS, WARDS, LAB_TESTS,
};

export const patientStatuses: PatientStatus[] = ['Active', 'Discharged', 'Admitted', 'Critical'];
export const doctorStatuses: DoctorStatus[] = ['Available', 'On Leave', 'In Surgery', 'Busy'];
export const appointmentStatuses: AppointmentStatus[] = ['Scheduled', 'Confirmed', 'Completed', 'Cancelled'];
export const billStatuses: BillStatus[] = ['Paid', 'Pending', 'Partial', 'Overdue'];
export const bedStatuses: BedStatus[] = ['Occupied', 'Available', 'Maintenance', 'Reserved'];
export const labTestStatuses: LabTestStatus[] = ['Pending', 'In Progress', 'Completed'];

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
