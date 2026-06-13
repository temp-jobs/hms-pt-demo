'use client';

import { useMemo } from 'react';
import { Box, Grid, Card, CardContent, Typography } from '@mui/material';
import { Package, AlertTriangle, Wrench, Monitor, Armchair } from 'lucide-react';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/cards/StatCard';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { inventory } from '@/data';
import { formatDate, formatCurrency } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { InventoryItem } from '@/types';

const categoryIcons: Record<string, React.ElementType> = {
  'Medical Equipment': Wrench,
  Consumables: Package,
  Furniture: Armchair,
  Devices: Monitor,
};

export default function InventoryPage() {
  const categories = ['Medical Equipment', 'Consumables', 'Furniture', 'Devices'] as const;
  const lowStock = inventory.filter((i) => i.status === 'Low Stock' || i.status === 'Out of Stock').length;

  const columns = useMemo<MRT_ColumnDef<InventoryItem>[]>(() => [
    { accessorKey: 'name', header: 'Item Name', size: 180 },
    { accessorKey: 'category', header: 'Category', size: 140 },
    { accessorKey: 'sku', header: 'SKU', size: 110 },
    { accessorKey: 'quantity', header: 'Quantity', size: 90 },
    { accessorKey: 'unit', header: 'Unit', size: 70 },
    { accessorKey: 'location', header: 'Location', size: 120 },
    { accessorKey: 'supplier', header: 'Supplier', size: 140 },
    { accessorKey: 'lastRestocked', header: 'Last Restocked', size: 120, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'status', header: 'Status', size: 100, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  return (
    <Box>
      <PageHeader
        title="Inventory Management"
        subtitle="Track hospital equipment, consumables, and supplies"
        breadcrumbs={[{ label: 'Inventory' }]}
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Total Items" value={inventory.length} icon={Package} color={COLORS.primary} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Stock Alerts" value={lowStock} icon={AlertTriangle} color={COLORS.warning} />
        </Grid>
        {categories.map((cat) => {
          const Icon = categoryIcons[cat];
          const count = inventory.filter((i) => i.category === cat).length;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={cat}>
              <Card>
                <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: `${COLORS.secondary}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={COLORS.secondary} />
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>{count}</Typography>
                    <Typography variant="caption" color="text.secondary">{cat}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <DataTable columns={columns} data={inventory} />
    </Box>
  );
}
