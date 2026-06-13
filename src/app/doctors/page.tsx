'use client';

import { useMemo } from 'react';
import { Box, Button, IconButton } from '@mui/material';
import { Plus, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { useHMSStore } from '@/store';
import { formatCurrency } from '@/utils/helpers';
import type { Doctor } from '@/types';

export default function DoctorsPage() {
  const router = useRouter();
  const { doctors } = useHMSStore();

  const columns = useMemo<MRT_ColumnDef<Doctor>[]>(() => [
    { accessorKey: 'id', header: 'Doctor ID', size: 90 },
    { accessorFn: (r) => `${r.firstName} ${r.lastName}`, id: 'name', header: 'Name', size: 180 },
    { accessorKey: 'specialization', header: 'Specialization', size: 150 },
    { accessorKey: 'department', header: 'Department', size: 140 },
    { accessorKey: 'consultationFee', header: 'Fee', size: 100, Cell: ({ cell }) => formatCurrency(cell.getValue<number>()) },
    { accessorKey: 'experience', header: 'Experience', size: 100, Cell: ({ cell }) => `${cell.getValue<number>()} yrs` },
    { accessorKey: 'availability', header: 'Availability', size: 150 },
    { accessorKey: 'status', header: 'Status', size: 110, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  return (
    <Box>
      <PageHeader
        title="Doctor Management"
        subtitle="Manage doctor profiles, schedules, and availability"
        breadcrumbs={[{ label: 'Doctors' }]}
        action={{ label: 'Add Doctor', href: '/doctors/add', icon: <Plus size={16} /> }}
      />
      <DataTable
        columns={columns}
        data={doctors}
        enableRowActions
        renderRowActions={({ row }) => (
          <IconButton size="small" onClick={() => router.push(`/doctors/${row.original.id}`)}>
            <Eye size={16} />
          </IconButton>
        )}
      />
    </Box>
  );
}
