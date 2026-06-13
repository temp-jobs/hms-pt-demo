import type { Bed } from '@/types';
import { patients } from './patients';
import { pick, randomInt, randomPastDate, WARDS, bedStatuses } from './generators';

const bedTypes = ['General', 'Semi-Private', 'Private', 'ICU', 'NICU', 'CCU'];
const floors = ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor'];

export const beds: Bed[] = [];

let bedCounter = 1;
WARDS.forEach((ward) => {
  const bedCount = ward.includes('ICU') || ward.includes('NICU') || ward.includes('CCU')
    ? 8
    : ward.includes('Private')
      ? 6
      : 12;

  for (let i = 0; i < bedCount; i++) {
    const status = pick(bedStatuses);
    const isOccupied = status === 'Occupied';
    const patient = isOccupied ? pick(patients.filter((p) => p.status === 'Admitted' || p.status === 'Critical')) : null;

    beds.push({
      id: `BED${String(bedCounter).padStart(3, '0')}`,
      bedNumber: `${ward.charAt(0)}${String(i + 1).padStart(2, '0')}`,
      ward,
      floor: pick(floors),
      type: ward.includes('ICU') ? 'ICU' : ward.includes('Private') ? 'Private' : pick(bedTypes),
      patientId: patient?.id,
      patientName: patient ? `${patient.firstName} ${patient.lastName}` : undefined,
      status,
      admissionDate: isOccupied ? randomPastDate(30) : undefined,
      dailyRate: ward.includes('ICU') ? randomInt(8000, 15000) : ward.includes('Private') ? randomInt(5000, 8000) : randomInt(1500, 3500),
    });
    bedCounter++;
  }
});

export default beds;
