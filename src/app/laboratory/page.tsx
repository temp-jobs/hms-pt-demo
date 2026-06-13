'use client';

import { useMemo, useState } from 'react';
import {
  Box, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  Typography, Divider, IconButton,
} from '@mui/material';
import { Eye, X, FlaskConical } from 'lucide-react';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { labTests } from '@/data';
import { formatDate, formatCurrency } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { LabTest } from '@/types';

export default function LaboratoryPage() {
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);

  const columns = useMemo<MRT_ColumnDef<LabTest>[]>(() => [
    { accessorKey: 'id', header: 'Test ID', size: 90 },
    { accessorKey: 'testName', header: 'Test Name', size: 180 },
    { accessorKey: 'patientName', header: 'Patient', size: 150 },
    { accessorKey: 'doctorName', header: 'Ordered By', size: 150 },
    { accessorKey: 'orderedDate', header: 'Ordered Date', size: 120, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'department', header: 'Department', size: 120 },
    { accessorKey: 'cost', header: 'Cost', size: 100, Cell: ({ cell }) => formatCurrency(cell.getValue<number>()) },
    { accessorKey: 'status', header: 'Status', size: 110, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  return (
    <Box>
      <PageHeader
        title="Laboratory"
        subtitle="Manage lab tests, reports, and diagnostics"
        breadcrumbs={[{ label: 'Laboratory' }]}
      />
      <DataTable
        columns={columns}
        data={labTests}
        enableRowActions
        renderRowActions={({ row }) => (
          row.original.status === 'Completed' ? (
            <IconButton size="small" onClick={() => setSelectedTest(row.original)}>
              <Eye size={16} />
            </IconButton>
          ) : null
        )}
      />

      <Dialog open={Boolean(selectedTest)} onClose={() => setSelectedTest(null)} maxWidth="sm" fullWidth>
        {selectedTest && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FlaskConical size={20} color={COLORS.primary} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Lab Report</Typography>
              </Box>
              <IconButton size="small" onClick={() => setSelectedTest(null)}><X size={18} /></IconButton>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                {[
                  ['Test', selectedTest.testName],
                  ['Patient', selectedTest.patientName],
                  ['Doctor', selectedTest.doctorName],
                  ['Ordered', formatDate(selectedTest.orderedDate)],
                  ['Completed', selectedTest.completedDate ? formatDate(selectedTest.completedDate) : '-'],
                  ['Cost', formatCurrency(selectedTest.cost)],
                ].map(([label, value]) => (
                  <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.75 }}>
                    <Typography variant="body2" color="text.secondary">{label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{value}</Typography>
                  </Box>
                ))}
              </Box>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Results</Typography>
              <Box sx={{ p: 2, bgcolor: COLORS.background, borderRadius: 2 }}>
                <Typography variant="body2">{selectedTest.result}</Typography>
              </Box>
              <Box sx={{ mt: 2 }}><StatusChip status={selectedTest.status} /></Box>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button onClick={() => setSelectedTest(null)}>Close</Button>
              <Button variant="contained">Print Report</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
