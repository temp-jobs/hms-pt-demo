'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box, Card, CardContent, Grid, Typography, Avatar, Tabs, Tab, Button, Divider,
} from '@mui/material';
import { ArrowLeft, Phone, Mail, MapPin, Droplets, Calendar } from 'lucide-react';
import { useState } from 'react';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import EmptyState from '@/components/common/EmptyState';
import { useHMSStore } from '@/store';
import {
  medicalHistories, prescriptions, patientLabReports, visitHistories, bills,
} from '@/data';
import { formatDate, formatCurrency, getInitials } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { MedicalHistory, Prescription, LabReport, VisitHistory, Bill } from '@/types';

export default function PatientProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { patients } = useHMSStore();
  const [tab, setTab] = useState(0);

  const patient = patients.find((p) => p.id === params.id);

  const history = useMemo(() => medicalHistories.filter((h) => h.patientId === params.id), [params.id]);
  const rx = useMemo(() => prescriptions.filter((p) => p.patientId === params.id), [params.id]);
  const labs = useMemo(() => patientLabReports.filter((l) => l.patientId === params.id), [params.id]);
  const visits = useMemo(() => visitHistories.filter((v) => v.patientId === params.id), [params.id]);
  const patientBills = useMemo(() => bills.filter((b) => b.patientId === params.id), [params.id]);

  if (!patient) {
    return (
      <EmptyState
        icon={ArrowLeft}
        title="Patient Not Found"
        description="The patient record you're looking for doesn't exist."
        actionLabel="Back to Patients"
        onAction={() => router.push('/patients')}
      />
    );
  }

  const historyCols = useMemo<MRT_ColumnDef<MedicalHistory>[]>(() => [
    { accessorKey: 'date', header: 'Date', Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'diagnosis', header: 'Diagnosis' },
    { accessorKey: 'treatment', header: 'Treatment' },
    { accessorKey: 'doctorName', header: 'Doctor' },
  ], []);

  const rxCols = useMemo<MRT_ColumnDef<Prescription>[]>(() => [
    { accessorKey: 'date', header: 'Date', Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'doctorName', header: 'Doctor' },
    { accessorFn: (r) => r.medicines.map((m) => m.name).join(', '), header: 'Medicines' },
    { accessorKey: 'notes', header: 'Notes' },
  ], []);

  const labCols = useMemo<MRT_ColumnDef<LabReport>[]>(() => [
    { accessorKey: 'testName', header: 'Test' },
    { accessorKey: 'testDate', header: 'Date', Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'status', header: 'Status', Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
    { accessorKey: 'doctorName', header: 'Ordered By' },
  ], []);

  const visitCols = useMemo<MRT_ColumnDef<VisitHistory>[]>(() => [
    { accessorKey: 'date', header: 'Date', Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'type', header: 'Type' },
    { accessorKey: 'department', header: 'Department' },
    { accessorKey: 'doctorName', header: 'Doctor' },
    { accessorKey: 'purpose', header: 'Purpose' },
  ], []);

  const billCols = useMemo<MRT_ColumnDef<Bill>[]>(() => [
    { accessorKey: 'invoiceNumber', header: 'Invoice #' },
    { accessorKey: 'date', header: 'Date', Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'totalAmount', header: 'Amount', Cell: ({ cell }) => formatCurrency(cell.getValue<number>()) },
    { accessorKey: 'status', header: 'Status', Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  const tabs = ['Overview', 'Medical History', 'Prescriptions', 'Lab Reports', 'Billing', 'Visit History'];

  return (
    <Box>
      <PageHeader
        title={`${patient.firstName} ${patient.lastName}`}
        subtitle={`Patient ID: ${patient.id}`}
        breadcrumbs={[{ label: 'Patients', href: '/patients' }, { label: `${patient.firstName} ${patient.lastName}` }]}
        actions={
          <Button variant="outlined" startIcon={<ArrowLeft size={16} />} onClick={() => router.push('/patients')}>
            Back
          </Button>
        }
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: COLORS.primary, fontSize: '1.5rem' }}>
                {getInitials(patient.firstName, patient.lastName)}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>{patient.firstName} {patient.lastName}</Typography>
              <StatusChip status={patient.status} />
              <Divider sx={{ my: 2 }} />
              <Box sx={{ textAlign: 'left' }}>
                {[
                  { icon: Calendar, label: 'Age', value: `${patient.age} years` },
                  { icon: Droplets, label: 'Blood Group', value: patient.bloodGroup },
                  { icon: Phone, label: 'Phone', value: patient.phone },
                  { icon: Mail, label: 'Email', value: patient.email },
                  { icon: MapPin, label: 'Address', value: patient.address },
                ].map((item) => (
                  <Box key={item.label} sx={{ display: 'flex', gap: 1.5, mb: 1.5, alignItems: 'flex-start' }}>
                    <item.icon size={16} color={COLORS.textSecondary} style={{ marginTop: 2 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                      <Typography variant="body2">{item.value}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}>
              {tabs.map((t) => <Tab key={t} label={t} sx={{ textTransform: 'none', fontWeight: 500 }} />)}
            </Tabs>
            <CardContent sx={{ p: 2.5 }}>
              {tab === 0 && (
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="subtitle2" color="text.secondary">Emergency Contact</Typography>
                    <Typography variant="body1">{patient.emergencyContact}</Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="subtitle2" color="text.secondary">Registered Date</Typography>
                    <Typography variant="body1">{formatDate(patient.registeredDate)}</Typography>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="subtitle2" color="text.secondary">Medical Notes</Typography>
                    <Typography variant="body1">{patient.medicalNotes || 'No notes recorded.'}</Typography>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Quick Stats</Typography>
                    <Grid container spacing={2}>
                      {[
                        { label: 'Medical Records', value: history.length },
                        { label: 'Prescriptions', value: rx.length },
                        { label: 'Lab Reports', value: labs.length },
                        { label: 'Total Visits', value: visits.length },
                      ].map((s) => (
                        <Grid size={{ xs: 6, sm: 3 }} key={s.label}>
                          <Box sx={{ p: 2, bgcolor: COLORS.background, borderRadius: 2, textAlign: 'center' }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.primary }}>{s.value}</Typography>
                            <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                </Grid>
              )}
              {tab === 1 && <DataTable columns={historyCols} data={history} />}
              {tab === 2 && <DataTable columns={rxCols} data={rx} />}
              {tab === 3 && <DataTable columns={labCols} data={labs} />}
              {tab === 4 && <DataTable columns={billCols} data={patientBills} />}
              {tab === 5 && <DataTable columns={visitCols} data={visits} />}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
