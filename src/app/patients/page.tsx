'use client';

import { useMemo, useState } from 'react';
import { Box, Button, IconButton } from '@mui/material';
import { Plus, Download, Eye, Pencil } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { useHMSStore } from '@/store';
import { exportToCSV } from '@/utils/helpers';
import type { Patient } from '@/types';

export default function PatientsPage() {
  const router = useRouter();
  const { patients } = useHMSStore();

  const columns = useMemo<MRT_ColumnDef<Patient>[]>(() => [
    { accessorKey: 'id', header: 'Patient ID', size: 100 },
    { accessorFn: (r) => `${r.firstName} ${r.lastName}`, id: 'name', header: 'Patient Name', size: 180 },
    { accessorKey: 'age', header: 'Age', size: 60 },
    { accessorKey: 'gender', header: 'Gender', size: 80 },
    { accessorKey: 'bloodGroup', header: 'Blood Group', size: 100 },
    { accessorKey: 'phone', header: 'Phone', size: 130 },
    { accessorKey: 'status', header: 'Status', size: 110, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  const handleExport = () => {
    exportToCSV(
      patients.map((p) => ({
        ID: p.id,
        Name: `${p.firstName} ${p.lastName}`,
        Age: p.age,
        Gender: p.gender,
        'Blood Group': p.bloodGroup,
        Phone: p.phone,
        Status: p.status,
      })),
      'patients'
    );
  };

  return (
    <Box>
      <PageHeader
        title="Patient Management"
        subtitle="Manage patient records, registrations, and medical information"
        breadcrumbs={[{ label: 'Patients' }]}
        actions={
          <>
            <Button variant="outlined" startIcon={<Download size={16} />} onClick={handleExport}>
              Export
            </Button>
            <Button variant="contained" startIcon={<Plus size={16} />} component="a" href="/patients/add">
              Add Patient
            </Button>
          </>
        }
      />
      <DataTable
        columns={columns}
        data={patients}
        enableRowActions
        renderRowActions={({ row }) => (
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton size="small" onClick={() => router.push(`/patients/${row.original.id}`)}>
              <Eye size={16} />
            </IconButton>
            <IconButton size="small" onClick={() => router.push(`/patients/${row.original.id}`)}>
              <Pencil size={16} />
            </IconButton>
          </Box>
        )}
      />
    </Box>
  );
}
