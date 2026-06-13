'use client';

import { useMemo } from 'react';
import { Box, Grid } from '@mui/material';
import { Bed, BedDouble, Activity, HeartPulse } from 'lucide-react';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/cards/StatCard';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { beds } from '@/data';
import { formatDate } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { Bed as BedType } from '@/types';

export default function IPDPage() {
  const totalBeds = beds.length;
  const occupiedBeds = beds.filter((b) => b.status === 'Occupied').length;
  const availableBeds = beds.filter((b) => b.status === 'Available').length;
  const icuBeds = beds.filter((b) => b.type === 'ICU' || b.ward === 'ICU');

  const columns = useMemo<MRT_ColumnDef<BedType>[]>(() => [
    { accessorKey: 'bedNumber', header: 'Bed Number', size: 100 },
    { accessorKey: 'ward', header: 'Ward', size: 150 },
    { accessorKey: 'floor', header: 'Floor', size: 120 },
    { accessorKey: 'type', header: 'Type', size: 100 },
    { accessorKey: 'patientName', header: 'Patient', size: 160, Cell: ({ cell }) => cell.getValue<string>() || '-' },
    { accessorKey: 'status', header: 'Status', size: 110, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
    { accessorKey: 'admissionDate', header: 'Admission Date', size: 130, Cell: ({ cell }) => cell.getValue<string>() ? formatDate(cell.getValue<string>()) : '-' },
  ], []);

  return (
    <Box>
      <PageHeader
        title="IPD & Bed Management"
        subtitle="Monitor bed occupancy and inpatient admissions"
        breadcrumbs={[{ label: 'IPD & Beds' }]}
      />
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Total Beds" value={totalBeds} icon={Bed} color={COLORS.primary} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Occupied Beds" value={occupiedBeds} icon={BedDouble} color={COLORS.error} subtitle={`${Math.round((occupiedBeds / totalBeds) * 100)}% occupancy`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Available Beds" value={availableBeds} icon={Activity} color={COLORS.success} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="ICU Beds" value={`${icuBeds.filter(b => b.status === 'Occupied').length}/${icuBeds.length}`} icon={HeartPulse} color={COLORS.warning} />
        </Grid>
      </Grid>
      <DataTable columns={columns} data={beds} />
    </Box>
  );
}
