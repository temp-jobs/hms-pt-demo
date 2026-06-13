'use client';

import { useMemo } from 'react';
import { Box, Grid } from '@mui/material';
import { Pill, AlertTriangle, Package, CheckCircle } from 'lucide-react';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/cards/StatCard';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { medicines } from '@/data';
import { formatDate, formatCurrency } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { Medicine } from '@/types';

export default function PharmacyPage() {
  const lowStock = medicines.filter((m) => m.status === 'Low Stock').length;
  const outOfStock = medicines.filter((m) => m.status === 'Out of Stock').length;
  const inStock = medicines.filter((m) => m.status === 'In Stock').length;
  const expired = medicines.filter((m) => m.status === 'Expired').length;

  const columns = useMemo<MRT_ColumnDef<Medicine>[]>(() => [
    { accessorKey: 'name', header: 'Medicine Name', size: 180 },
    { accessorKey: 'genericName', header: 'Generic Name', size: 140 },
    { accessorKey: 'batchNumber', header: 'Batch Number', size: 120 },
    { accessorKey: 'stock', header: 'Stock', size: 80 },
    { accessorKey: 'expiryDate', header: 'Expiry Date', size: 120, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'price', header: 'Price', size: 100, Cell: ({ cell }) => formatCurrency(cell.getValue<number>()) },
    { accessorKey: 'manufacturer', header: 'Manufacturer', size: 130 },
    { accessorKey: 'status', header: 'Status', size: 110, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  return (
    <Box>
      <PageHeader
        title="Pharmacy"
        subtitle="Manage medicine inventory and stock levels"
        breadcrumbs={[{ label: 'Pharmacy' }]}
      />
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Total Medicines" value={medicines.length} icon={Pill} color={COLORS.primary} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="In Stock" value={inStock} icon={CheckCircle} color={COLORS.success} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Low Stock Alerts" value={lowStock} icon={AlertTriangle} color={COLORS.warning} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Out of Stock" value={outOfStock + expired} icon={Package} color={COLORS.error} subtitle={`${expired} expired`} />
        </Grid>
      </Grid>
      <DataTable columns={columns} data={medicines} />
    </Box>
  );
}
