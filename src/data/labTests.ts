import type { LabTest } from '@/types';
import { patients } from './patients';
import { allDoctors } from './doctors';
import { pick, randomInt, randomPastDate, LAB_TESTS, labTestStatuses } from './generators';

export const labTests: LabTest[] = Array.from({ length: 85 }, (_, i) => {
  const patient = pick(patients);
  const doctor = pick(allDoctors);
  const status = pick(labTestStatuses);
  const orderedDate = randomPastDate(60);
  const completedDate = status === 'Completed'
    ? new Date(new Date(orderedDate).getTime() + randomInt(1, 3) * 86400000).toISOString().split('T')[0]
    : undefined;

  const results: Record<string, string> = {
    'CBC (Complete Blood Count)': 'Hb: 13.5 g/dL, WBC: 7500/cumm, Platelets: 2.5 lakh/cumm - Normal',
    'Blood Sugar (Fasting)': 'Fasting Glucose: 98 mg/dL - Normal',
    'Blood Sugar (PP)': 'Post Prandial Glucose: 145 mg/dL - Borderline',
    'MRI Scan': 'No significant abnormality detected. Mild disc bulge at L4-L5.',
    'CT Scan': 'No acute intracranial abnormality. Age-appropriate changes.',
    'X-Ray Chest': 'Clear lung fields. Normal cardiac silhouette.',
    'X-Ray Spine': 'Mild degenerative changes. No fracture.',
    'Liver Function Test': 'SGPT: 32 U/L, SGOT: 28 U/L, Bilirubin: 0.8 mg/dL - Normal',
    'Kidney Function Test': 'Creatinine: 0.9 mg/dL, Urea: 28 mg/dL - Normal',
    'Thyroid Profile': 'TSH: 2.5 mIU/L, T3: 1.2 ng/mL, T4: 8.5 mcg/dL - Normal',
    'Lipid Profile': 'Total Cholesterol: 195 mg/dL, LDL: 110 mg/dL, HDL: 45 mg/dL',
    'Urine Analysis': 'pH: 6.0, No pus cells, No RBCs - Normal',
    'ECG': 'Normal sinus rhythm. Rate: 72 bpm. No ST-T changes.',
    'Echo Cardiogram': 'LVEF: 60%. Normal chamber dimensions. No valvular abnormality.',
    'HbA1c': 'HbA1c: 6.8% - Good control',
  };

  const testName = pick(LAB_TESTS);

  return {
    id: `LAB${String(i + 3001).padStart(4, '0')}`,
    testName,
    patientId: patient.id,
    patientName: `${patient.firstName} ${patient.lastName}`,
    doctorId: doctor.id,
    doctorName: `${doctor.firstName} ${doctor.lastName}`,
    orderedDate,
    completedDate,
    status,
    result: status === 'Completed' ? (results[testName] || 'Results within normal limits.') : undefined,
    cost: randomInt(200, 15000),
    department: pick(['Pathology', 'Radiology', 'Biochemistry', 'Microbiology']),
  };
});

export default labTests;
