import type { Patient } from '@/types';
import {
  pick, randomInt, randomPhone, randomPastDate, generateName,
  GENDERS, BLOOD_GROUPS, DEPARTMENTS, patientStatuses,
} from './generators';

export const patients: Patient[] = Array.from({ length: 55 }, (_, i) => {
  const gender = pick(GENDERS);
  const { firstName, lastName } = generateName(gender);
  const status = pick(patientStatuses);
  return {
    id: `PAT${String(i + 1001).padStart(4, '0')}`,
    firstName,
    lastName,
    age: randomInt(1, 85),
    gender,
    bloodGroup: pick(BLOOD_GROUPS),
    phone: randomPhone(),
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
    address: `${randomInt(1, 200)}, ${pick(['MG Road', 'Park Street', 'Brigade Road', 'Commercial Street', 'Residency Road'])}, ${pick(['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune'])} - ${randomInt(400000, 600000)}`,
    emergencyContact: randomPhone(),
    medicalNotes: pick([
      'No known allergies. Regular checkups recommended.',
      'Allergic to Penicillin. History of hypertension.',
      'Diabetic patient on Metformin. Monitor blood sugar.',
      'Asthmatic. Carries inhaler at all times.',
      'Previous surgery: Appendectomy (2019).',
      'Family history of heart disease.',
      'Vegetarian diet. No alcohol consumption.',
      'Chronic back pain. Physiotherapy ongoing.',
      '',
    ]),
    status,
    registeredDate: randomPastDate(365),
    department: status === 'Admitted' || status === 'Critical' ? pick(DEPARTMENTS) : undefined,
  };
});

export default patients;
