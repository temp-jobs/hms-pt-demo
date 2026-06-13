import type { Bill, BillItem } from '@/types';
import { patients } from './patients';
import { pick, randomInt, randomPastDate, billStatuses } from './generators';
import { TAX_RATE } from '@/constants';

export const bills: Bill[] = Array.from({ length: 110 }, (_, i) => {
  const patient = pick(patients);
  const consultationCharges = randomInt(500, 3000);
  const labCharges = randomInt(0, 15000);
  const medicineCharges = randomInt(0, 8000);
  const roomCharges = randomInt(0, 25000);
  const subtotal = consultationCharges + labCharges + medicineCharges + roomCharges;
  const discount = randomInt(0, 1) ? randomInt(100, 1000) : 0;
  const taxableAmount = subtotal - discount;
  const tax = Math.round(taxableAmount * TAX_RATE);
  const totalAmount = taxableAmount + tax;

  const items: BillItem[] = [];
  if (consultationCharges > 0) {
    items.push({ description: 'Consultation Charges', quantity: 1, rate: consultationCharges, amount: consultationCharges });
  }
  if (labCharges > 0) {
    items.push({ description: 'Laboratory Tests', quantity: randomInt(1, 5), rate: Math.round(labCharges / 3), amount: labCharges });
  }
  if (medicineCharges > 0) {
    items.push({ description: 'Pharmacy / Medicines', quantity: randomInt(1, 10), rate: Math.round(medicineCharges / 5), amount: medicineCharges });
  }
  if (roomCharges > 0) {
    items.push({ description: 'Room Charges (IPD)', quantity: randomInt(1, 10), rate: Math.round(roomCharges / 5), amount: roomCharges });
  }

  const date = randomPastDate(180);
  const dueDate = new Date(date);
  dueDate.setDate(dueDate.getDate() + 15);

  return {
    id: `BIL${String(i + 8001).padStart(4, '0')}`,
    invoiceNumber: `INV-2025-${String(i + 1001).padStart(4, '0')}`,
    patientId: patient.id,
    patientName: `${patient.firstName} ${patient.lastName}`,
    date,
    dueDate: dueDate.toISOString().split('T')[0],
    consultationCharges,
    labCharges,
    medicineCharges,
    roomCharges,
    items,
    subtotal: taxableAmount,
    tax,
    discount,
    totalAmount,
    status: pick(billStatuses),
  };
});

export default bills;
