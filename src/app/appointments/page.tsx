'use client';

import { useMemo, useState } from 'react';
import { Box, Button, Card, CardContent, Grid, Typography, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { Plus, Calendar, List } from 'lucide-react';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { useHMSStore } from '@/store';
import { formatDate } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { Appointment } from '@/types';

export default function AppointmentsPage() {
  const { appointments } = useHMSStore();
  const [view, setView] = useState<'table' | 'calendar'>('table');

  const columns = useMemo<MRT_ColumnDef<Appointment>[]>(() => [
    { accessorKey: 'id', header: 'ID', size: 90 },
    { accessorKey: 'patientName', header: 'Patient', size: 160 },
    { accessorKey: 'doctorName', header: 'Doctor', size: 160 },
    { accessorKey: 'date', header: 'Date', size: 110, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'time', header: 'Time', size: 90 },
    { accessorKey: 'department', header: 'Department', size: 140 },
    { accessorKey: 'status', header: 'Status', size: 110, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
    { accessorKey: 'remarks', header: 'Remarks', size: 150 },
  ], []);

  const calendarData = useMemo(() => {
    const grouped: Record<string, Appointment[]> = {};
    appointments.forEach((a) => {
      if (!grouped[a.date]) grouped[a.date] = [];
      grouped[a.date].push(a);
    });
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(0, 14);
  }, [appointments]);

  return (
    <Box>
      <PageHeader
        title="Appointments"
        subtitle="Manage patient appointments and scheduling"
        breadcrumbs={[{ label: 'Appointments' }]}
        actions={
          <>
            <ToggleButtonGroup value={view} exclusive onChange={(_, v) => v && setView(v)} size="small">
              <ToggleButton value="table"><List size={16} /></ToggleButton>
              <ToggleButton value="calendar"><Calendar size={16} /></ToggleButton>
            </ToggleButtonGroup>
            <Button variant="contained" startIcon={<Plus size={16} />} href="/appointments/book" component="a">
              Book Appointment
            </Button>
          </>
        }
      />

      {view === 'table' ? (
        <DataTable columns={columns} data={appointments} />
      ) : (
        <Grid container spacing={2}>
          {calendarData.map(([date, appts]) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={date}>
              <Card>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5, color: COLORS.primary }}>
                    {formatDate(date)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1.5, display: 'block' }}>
                    {appts.length} appointment{appts.length !== 1 ? 's' : ''}
                  </Typography>
                  {appts.slice(0, 4).map((a) => (
                    <Box key={a.id} sx={{ p: 1.5, mb: 1, bgcolor: COLORS.background, borderRadius: 1.5 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>{a.patientName}</Typography>
                      <Typography variant="caption" color="text.secondary">{a.time} - {a.doctorName}</Typography>
                      <Box sx={{ mt: 0.5 }}><StatusChip status={a.status} /></Box>
                    </Box>
                  ))}
                  {appts.length > 4 && (
                    <Typography variant="caption" color="text.secondary">+{appts.length - 4} more</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
