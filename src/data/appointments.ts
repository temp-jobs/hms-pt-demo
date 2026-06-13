import type { Appointment } from '@/types';
import { patients } from './patients';
import { allDoctors } from './doctors';
import {
  pick, randomInt, randomPastDate, randomFutureDate,
  TIME_SLOTS, DEPARTMENTS, appointmentStatuses,
} from './generators';

const today = '2025-06-14';

export const appointments: Appointment[] = Array.from({ length: 120 }, (_, i) => {
  const patient = pick(patients);
  const doctor = pick(allDoctors);
  const isToday = i < 15;
  const isPast = i >= 15 && i < 60;
  const date = isToday ? today : isPast ? randomPastDate(90) : randomFutureDate(30);
  return {
    id: `APT${String(i + 5001).padStart(4, '0')}`,
    patientId: patient.id,
    patientName: `${patient.firstName} ${patient.lastName}`,
    doctorId: doctor.id,
    doctorName: `${doctor.firstName} ${doctor.lastName}`,
    date,
    time: pick(TIME_SLOTS),
    department: doctor.department,
    status: isPast
      ? pick(['Completed', 'Cancelled', 'No Show'] as const)
      : isToday
        ? pick(['Scheduled', 'Confirmed'] as const)
        : pick(appointmentStatuses),
    remarks: pick([
      'Follow-up visit',
      'Routine checkup',
      'New patient consultation',
      'Post-surgery review',
      'Lab report discussion',
      'Emergency consultation',
      '',
    ]),
  };
});

export default appointments;
