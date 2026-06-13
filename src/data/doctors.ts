import type { Doctor } from '@/types';
import {
  pick, pickN, randomInt, randomPhone, randomPastDate, generateName,
  specializations, doctorStatuses, days,
} from './generators';

export const doctors: Doctor[] = specializations.map((s, i) => {
  const gender = i % 3 === 0 ? 'Female' as const : 'Male' as const;
  const { firstName, lastName } = generateName(gender);
  const status = pick(doctorStatuses);
  return {
    id: `DOC${String(i + 101).padStart(3, '0')}`,
    firstName: `Dr. ${firstName}`,
    lastName,
    specialization: s.spec,
    department: s.dept,
    phone: randomPhone(),
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@medicarehospital.com`,
    consultationFee: randomInt(500, 2500),
    experience: randomInt(5, 30),
    qualification: pick(['MBBS, MD', 'MBBS, MS', 'MBBS, DM', 'MBBS, DNB', 'MBBS, MCh', 'MBBS, DCH']),
    status,
    availability: status === 'Available' ? 'Mon-Sat, 9AM-5PM' : status === 'On Leave' ? 'On leave until next week' : 'Limited availability',
    schedule: pickN(days, randomInt(4, 6)).map((day) => ({
      day,
      startTime: '09:00 AM',
      endTime: pick(['01:00 PM', '02:00 PM', '05:00 PM']),
    })),
    joinedDate: randomPastDate(2000),
  };
});

// Add 7 more doctors
const extraDoctors: Doctor[] = Array.from({ length: 7 }, (_, i) => {
  const gender = pick(['Male', 'Female'] as const);
  const { firstName, lastName } = generateName(gender);
  const spec = pick(specializations);
  const status = pick(doctorStatuses);
  return {
    id: `DOC${String(i + 116).padStart(3, '0')}`,
    firstName: `Dr. ${firstName}`,
    lastName,
    specialization: spec.spec,
    department: spec.dept,
    phone: randomPhone(),
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@medicarehospital.com`,
    consultationFee: randomInt(500, 2500),
    experience: randomInt(3, 25),
    qualification: pick(['MBBS, MD', 'MBBS, MS', 'MBBS, DNB']),
    status,
    availability: status === 'Available' ? 'Mon-Sat, 9AM-5PM' : 'Limited availability',
    schedule: pickN(days, 5).map((day) => ({
      day,
      startTime: '09:00 AM',
      endTime: '05:00 PM',
    })),
    joinedDate: randomPastDate(1500),
  };
});

export const allDoctors = [...doctors, ...extraDoctors];
export default allDoctors;
