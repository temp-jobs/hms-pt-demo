import type { Medicine } from '@/types';
import { medicineNames, manufacturers, pick, randomInt, randomFutureDate, randomPastDate } from './generators';
import { getMedicineStatus } from '@/utils/helpers';

export const medicines: Medicine[] = medicineNames.map((med, i) => {
  const stock = randomInt(0, 500);
  const minStock = randomInt(20, 50);
  const medicine: Medicine = {
    id: `MED${String(i + 2001).padStart(4, '0')}`,
    name: med.name,
    genericName: med.generic,
    batchNumber: `BN${randomInt(100000, 999999)}`,
    stock,
    minStock,
    expiryDate: randomFutureDate(730),
    price: randomInt(5, 500),
    manufacturer: pick(manufacturers),
    category: med.category,
    status: 'In Stock',
  };
  medicine.status = getMedicineStatus(medicine);
  return medicine;
});

export default medicines;
