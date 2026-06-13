import type { InventoryItem } from '@/types';
import { inventoryItems, pick, randomInt, randomPastDate } from './generators';
import { getInventoryStatus } from '@/utils/helpers';

const suppliers = ['MedSupply India', 'HealthCare Distributors', 'Surgical Mart', 'PharmaEquip Ltd', 'Global MedTech', 'Indian Surgical Co'];

export const inventory: InventoryItem[] = inventoryItems.map((item, i) => {
  const quantity = randomInt(0, 200);
  const minQuantity = randomInt(5, 20);
  const inv: InventoryItem = {
    id: `INV${String(i + 4001).padStart(4, '0')}`,
    name: item.name,
    category: item.category,
    sku: `SKU-${String(i + 1001).padStart(4, '0')}`,
    quantity,
    minQuantity,
    unit: item.unit,
    location: pick(['Store Room A', 'Store Room B', 'OT Store', 'ICU Store', 'Pharmacy Store', 'Lab Store', 'Ward Store']),
    lastRestocked: randomPastDate(60),
    supplier: pick(suppliers),
    price: randomInt(50, 500000),
    status: 'In Stock',
  };
  inv.status = getInventoryStatus(inv);
  return inv;
});

export default inventory;
