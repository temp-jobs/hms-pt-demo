'use client';

import { useMemo } from 'react';
import { Grid, Card, CardContent, Typography, Box, Button, IconButton } from '@mui/material';
import {
  Users, Calendar, Stethoscope, Bed, IndianRupee, Receipt,
  AlertTriangle, Pill, UserPlus, CalendarPlus, FileText, UserCheck,
  Eye,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/cards/StatCard';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import { RevenueLineChart, PatientGrowthChart, DepartmentDonutChart } from '@/components/charts/Charts';
import { useHMSStore } from '@/store';
import { revenueData, patientGrowthData, departmentData, beds, medicines } from '@/data';
import { formatCurrency, formatDate, getTodayAppointments, getPendingBills } from '@/utils/helpers';
import { COLORS } from '@/constants';
import type { Patient, Appointment } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const { patients, appointments, doctors, bills } = useHMSStore();

  const todayAppointments = getTodayAppointments(appointments);
  const availableDoctors = doctors.filter((d) => d.status === 'Available').length;
  const occupiedBeds = beds.filter((b) => b.status === 'Occupied').length;
  const pendingBills = getPendingBills(bills);
  const emergencyCases = patients.filter((p) => p.status === 'Critical').length;
  const stockAlerts = medicines.filter((m) => m.status === 'Low Stock' || m.status === 'Out of Stock').length;
  const monthlyRevenue = revenueData[revenueData.length - 1].revenue;

  const recentPatients = useMemo(() => [...patients].sort((a, b) => b.registeredDate.localeCompare(a.registeredDate)).slice(0, 8), [patients]);
  const upcomingAppointments = useMemo(() =>
    appointments.filter((a) => a.status === 'Scheduled' || a.status === 'Confirmed').slice(0, 8),
    [appointments]
  );

  const patientColumns = useMemo<MRT_ColumnDef<Patient>[]>(() => [
    { accessorKey: 'id', header: 'Patient ID', size: 100 },
    { accessorFn: (r) => `${r.firstName} ${r.lastName}`, header: 'Name', size: 160 },
    { accessorKey: 'age', header: 'Age', size: 60 },
    { accessorKey: 'gender', header: 'Gender', size: 80 },
    { accessorKey: 'bloodGroup', header: 'Blood Group', size: 100 },
    { accessorKey: 'phone', header: 'Phone', size: 120 },
    { accessorKey: 'status', header: 'Status', size: 100, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  const appointmentColumns = useMemo<MRT_ColumnDef<Appointment>[]>(() => [
    { accessorKey: 'id', header: 'ID', size: 90 },
    { accessorKey: 'patientName', header: 'Patient', size: 150 },
    { accessorKey: 'doctorName', header: 'Doctor', size: 150 },
    { accessorKey: 'date', header: 'Date', size: 110, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'time', header: 'Time', size: 90 },
    { accessorKey: 'department', header: 'Department', size: 130 },
    { accessorKey: 'status', header: 'Status', size: 100, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  const quickActions = [
    { label: 'Register Patient', icon: UserPlus, href: '/patients/add', color: COLORS.primary },
    { label: 'Book Appointment', icon: CalendarPlus, href: '/appointments/book', color: COLORS.secondary },
    { label: 'Generate Bill', icon: FileText, href: '/billing', color: '#8B5CF6' },
    { label: 'Admit Patient', icon: UserCheck, href: '/ipd', color: COLORS.warning },
  ];

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening at your hospital today."
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Total Patients" value={patients.length} icon={Users} color={COLORS.primary} trend={{ value: 12, label: 'vs last month' }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Today's Appointments" value={todayAppointments.length} icon={Calendar} color={COLORS.secondary} subtitle={`${todayAppointments.filter(a => a.status === 'Confirmed').length} confirmed`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Available Doctors" value={availableDoctors} icon={Stethoscope} color="#8B5CF6" subtitle={`of ${doctors.length} total`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Occupied Beds" value={`${occupiedBeds}/${beds.length}`} icon={Bed} color={COLORS.warning} subtitle={`${Math.round((occupiedBeds / beds.length) * 100)}% occupancy`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Monthly Revenue" value={formatCurrency(monthlyRevenue)} icon={IndianRupee} color={COLORS.success} trend={{ value: 8, label: 'vs last month' }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Pending Bills" value={pendingBills.length} icon={Receipt} color={COLORS.error} subtitle={formatCurrency(pendingBills.reduce((s, b) => s + b.totalAmount, 0))} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Emergency Cases" value={emergencyCases} icon={AlertTriangle} color={COLORS.error} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StatCard title="Stock Alerts" value={stockAlerts} icon={Pill} color={COLORS.warning} subtitle="Medicines below minimum" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {quickActions.map((action) => (
          <Grid size={{ xs: 6, sm: 3 }} key={action.label}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<action.icon size={18} />}
              onClick={() => router.push(action.href)}
              sx={{
                py: 1.5, borderColor: COLORS.border, color: action.color,
                '&:hover': { borderColor: action.color, bgcolor: `${action.color}08` },
              }}
            >
              {action.label}
            </Button>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <RevenueLineChart data={revenueData} />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <DepartmentDonutChart data={departmentData} />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <PatientGrowthChart data={patientGrowthData} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Recent Patients</Typography>
                <Button size="small" onClick={() => router.push('/patients')}>View All</Button>
              </Box>
              <DataTable
                columns={patientColumns}
                data={recentPatients}
                enableRowActions
                renderRowActions={({ row }) => (
                  <IconButton size="small" onClick={() => router.push(`/patients/${row.original.id}`)}>
                    <Eye size={16} />
                  </IconButton>
                )}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Upcoming Appointments</Typography>
                <Button size="small" onClick={() => router.push('/appointments')}>View All</Button>
              </Box>
              <DataTable columns={appointmentColumns} data={upcomingAppointments} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
